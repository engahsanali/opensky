const test = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
const { windowsClick, agentTag, agentInput } = require("../app/input-guard");
const {
  createAdapter,
  getDaemonClient,
  shutdownDaemon,
} = require("../app/controls/windows");
const button = {
  id: "b".repeat(64),
  name: "Search",
  role: "button",
  x: 400,
  y: 400,
  width: 200,
  height: 200,
};
const window = "a".repeat(64);
const click = { action: "click", x: 500, y: 500 };
const check = async () => {};
async function desk({ front = [1], name = "Search", moved = false } = {}) {
  let presses = [],
    clicks = 0,
    reads = 0;
  const guard = new Guard({
    bounds: () => ({ x: 0, y: 0, width: 1000, height: 1000 }),
    delay: check,
    clicks: () => clicks,
    inFront: () => (front.length > 1 ? front.shift() : front[0]),
    approve: async () => true,
    patchMatches: (a, b) => a === b,
    read: async () => "highlight",
    access: {
      close() {},
      async run(method, target) {
        if (method === "snapshot")
          return {
            window,
            controls: [{ ...button, name, x: reads++ && moved ? 600 : 400 }],
          };
        if (method === "matches")
          return (
            target.window === window && target.control.x === (moved ? 600 : 400)
          );
        if (method === "press") {
          presses.push(target.control.x);
          return true;
        }
      },
    },
  });
  await guard.observe("original", true);
  return {
    guard,
    presses,
    touch() {
      clicks++;
    },
  };
}
test("hover redraw permits an unchanged semantic button", async () => {
  const { guard, presses } = await desk();
  await guard.before(click, check);
  assert.deepEqual(presses, [400]);
});
test("same-window moved button requires a fresh exact probe", async () => {
  const { guard, presses } = await desk({ moved: true });
  await guard.before(click, check);
  assert.deepEqual(presses, [600]);
});
test("empty foreground recovers but a switch or sustained loss stops", async () => {
  for (const last of [1, 2, null]) {
    const { guard, presses } = await desk({ front: [1, null, null, last] });
    guard.patchMatches = () => true;
    if (last === 1) await guard.before(click, check);
    else await assert.rejects(guard.before(click, check), /changed/);
    assert.equal(presses.length, Number(last === 1));
  }
});
test("confirmed physical input wins even on identical pixels", async () => {
  const { guard, presses, touch } = await desk();
  guard.patchMatches = () => true;
  touch();
  await assert.rejects(guard.before(click, check), /took control/);
  assert.deepEqual(presses, []);
});
test("sensitive button with changed pixels remains blocked", async () => {
  const { guard, presses } = await desk({ name: "Delete" });
  await assert.rejects(guard.before(click, check), /changed/);
  assert.deepEqual(presses, []);
});
test("agent tags require injected input and physical events win during an action", () => {
  const events = windowsClick({ x: 1, y: 2 }, [0, 0, 500, 500], 2, 1);
  const input = agentInput();
  for (let i = 32; i < events.length; i += 40) {
    const extraInfo = events.readUInt32LE(i);
    assert.equal(extraInfo, agentTag);
    assert.equal(input.owns({ extraInfo, injected: true }), true);
  }
  input.during(13, () => {
    assert.equal(input.owns({ key: 13, injected: true }), true);
    assert.equal(
      input.owns({ key: 13, injected: false, extraInfo: agentTag }),
      false,
    );
    assert.equal(input.owns({ key: 14, injected: true }), false);
  });
  assert.equal(input.owns({ key: 13, injected: true }), false);
});
test("daemon press is never replayed on ambiguous failure or takeover", async () => {
  for (const allow of [false, true]) {
    const calls = [];
    const adapter = createAdapter(() => assert.fail("fallback"), {
      daemon: () => ({
        connected: true,
        async request(method) {
          calls.push(method);
          return method === "checkTarget" ? true : null;
        },
      }),
    });
    assert.equal(
      await adapter.press({ window, control: button, check: () => allow }),
      false,
    );
    assert.deepEqual(calls, allow ? ["checkTarget", "press"] : ["checkTarget"]);
  }
});
test(
  "local pipe multiplexes ping and restarts on the next request after exit",
  {
    skip:
      process.platform !== "win32" ||
      !require("node:fs").existsSync(
        require("node:path").join(
          __dirname,
          "../app/controls/bin/opensky-win-daemon.exe",
        ),
      ),
  },
  async (t) => {
    t.after(shutdownDaemon);
    const first = getDaemonClient();
    assert.deepEqual(
      await Promise.all([first.request("ping"), first.request("ping")]),
      ["pong", "pong"],
    );
    process.kill(first.pid);
    for (let i = 0; i < 100 && getDaemonClient() === first; i++)
      await new Promise((resolve) => setTimeout(resolve, 10));
    const next = getDaemonClient();
    assert.notEqual(next, first);
    assert.equal(await next.request("ping"), "pong");
    const stop = new AbortController();
    const pending = next.request("ping", {}, { signal: stop.signal });
    await Promise.resolve();
    stop.abort();
    assert.equal(await pending, null);
    assert.equal(await getDaemonClient().request("ping"), "pong");
  },
);

test("last instant takeover and window switch cancel pointer dispatch", async () => {
  const { guard, touch } = await desk();
  guard.patchMatches = () => true;
  const before = await guard.before({ ...click, x: 520 }, check);
  await guard.recheck(before, click);
  guard.inFront = () => 2;
  assert.throws(() => guard.assertCurrent(before), /changed/);
  guard.inFront = () => 1;
  touch();
  assert.throws(() => guard.assertCurrent(before), /took control/);
});
test("tagged keyboard event is ignored, identical physical event pauses", () => {
  const { windowsKeyboard, windowsTyping } = require("../app/input-guard");
  for (const injected of [true, false]) {
    const held = windowsKeyboard((key) =>
      key === 65 ? { state: -32768, injected, extraInfo: agentTag } : 0,
    );
    assert.equal(windowsTyping(held), !injected);
  }
});
test("native headless frame and crop keep monitor geometry without a shell", async () => {
  const { createScreen } = require("../app/headless/capture");
  const screen = createScreen({
    platform: "win32",
    native: { bounds: () => ({ x: -1600, y: 0, width: 1600, height: 900 }) },
    exec: () => assert.fail("unexpected PowerShell"),
    capture: async ({ region, format, maxSide }) => {
      if (region)
        assert.deepEqual(region, { x: -800, y: 0, width: 400, height: 450 });
      else assert.equal(maxSide, 1440);
      return {
        data: "QQ==",
        monitorId: "left",
        dpiScale: 1.5,
        physicalOriginX: region?.x ?? -1600,
        physicalOriginY: 0,
        physicalWidth: region?.width ?? 1600,
        physicalHeight: region?.height ?? 900,
        imageWidth: region?.width ?? 1440,
        imageHeight: region?.height ?? 810,
      };
    },
  });
  const frame = screen.captureMetadata(await screen.frame());
  const crop = screen.captureMetadata(
    await screen.crop({ x: 500, y: 0, w: 250, h: 500 }),
  );
  assert.equal(frame.monitorId, "left");
  assert.equal(frame.imageWidth, 1440);
  assert.equal(crop.physicalOriginX, -800);
  assert.equal(crop.dpiScale, 1.5);
});

test("failed daemon startup falls back before any action is dispatched", async () => {
  const { EventEmitter } = require("node:events");
  const { PassThrough } = require("node:stream");
  let launches = 0;
  const adapter = createAdapter(
    (file, args, options) => {
      launches++;
      assert.match(file, /powershell\.exe$/i);
      assert.equal(options.windowsHide, true);
      const child = Object.assign(new EventEmitter(), {
        stdin: new PassThrough(),
        stdout: new PassThrough(),
      });
      child.stdin.once("data", () => {
        child.stdout.write(
          JSON.stringify({ window, controls: [button] }) + "\n",
        );
        child.emit("close", 0);
      });
      return child;
    },
    {
      daemon: () => ({
        connected: Promise.resolve(false),
        request: () => assert.fail("no RPC"),
      }),
    },
  );
  assert.deepEqual(await adapter.snapshot(), { window, controls: [button] });
  assert.equal(launches, 1);
});
test("a replacement window may not supply a matching name and id", async () => {
  const { guard, presses } = await desk({ moved: true });
  const run = guard.access.run;
  guard.access.run = (method, target) =>
    method === "snapshot"
      ? Promise.resolve({ window: "c".repeat(64), controls: [button] })
      : run(method, target);
  await assert.rejects(guard.before(click, check), /changed/);
  assert.deepEqual(presses, []);
});

test("Windows snapshots use the full map unless only window identity is requested", async () => {
  const calls = [];
  const adapter = createAdapter(() => assert.fail("fallback"), {
    daemon: () => ({
      connected: true,
      async request(method, options) {
        calls.push([method, options.full]);
        return null;
      },
    }),
  });
  await adapter.snapshot();
  await adapter.snapshot({ full: false });
  assert.deepEqual(calls, [
    ["snapshot", true],
    ["snapshot", false],
  ]);
});
