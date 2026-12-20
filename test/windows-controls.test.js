const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { PassThrough } = require("node:stream");
const { spawnSync } = require("node:child_process");
const { createAdapter, createKeys } = require("../app/controls/windows");

const window = "a".repeat(64);
const control = {
  id: "b".repeat(64),
  role: "button",
  name: "Save '日本語' $(example)",
  x: -279.5,
  y: 50,
  width: 101,
  height: 37,
};
const target = { window, control };
const snapshot = { window, controls: [control] };

// No UI Automation calls. The test drives both sides of the helper handshake.
function bridge(limits) {
  const child = new EventEmitter();
  child.exitCode = null;
  child.stdin = new PassThrough();
  child.stdout = new PassThrough();
  child.lines = [];
  child.stdin.on("data", (chunk) => child.lines.push(chunk.toString().trim()));
  child.kill = () => {
    child.killed = true;
  };
  child.close = (code = 0) => {
    child.exitCode = code;
    child.emit("close", code);
  };
  child.send = (value) => {
    const bytes = Buffer.from(JSON.stringify(value) + "\r\n");
    const split = Math.max(1, bytes.indexOf("日") + 1);
    child.stdout.write(bytes.subarray(0, split));
    child.stdout.write(bytes.subarray(split));
  };
  child.adapter = createAdapter((file, args, options) => {
    child.command = { file, args, options };
    return child;
  }, limits);
  return child;
}

test("Windows returns only visible control metadata and filters sensitive labels", async () => {
  const child = bridge();
  const result = child.adapter.snapshot();
  const { file, args, options } = child.command;
  assert.match(file, /\\System32\\WindowsPowerShell\\v1\.0\\powershell\.exe$/i);
  assert.equal(options.windowsHide, true);
  assert.equal(options.shell, false);
  assert.ok(args.includes("-NoProfile"));
  assert.ok(args.includes("-NonInteractive"));
  assert.ok(!args.at(-1).includes("Add-Type -AssemblyName"));
  assert.match(options.env.PSModulePath, /WindowsPowerShell\\v1\.0\\Modules$/i);
  assert.equal(options.env.OPENAI_API_KEY, undefined);
  assert.equal(options.env.OPENSKY_CUSTOM_API_KEY, undefined);
  assert.ok(!args.join(" ").includes(control.name));
  assert.deepEqual(child.lines, [JSON.stringify({ self: process.pid })]);
  child.send({
    window,
    title: "Window title",
    controls: [
      { ...control, value: "private", help: "unneeded" },
      { ...control, role: "edit" },
      { ...control, name: "Password" },
      { ...control, name: "token: 123456" },
      { ...control, name: "person@example.com" },
      { ...control, name: "A".repeat(80) },
      { ...control, width: 0 },
      { ...control, x: "0" },
      { ...control, id: "" },
    ],
  });
  child.close();
  assert.deepEqual(await result, snapshot);
});

test("Windows compares the entire control before acknowledging a press", async () => {
  for (const method of ["matches", "press"]) {
    const child = bridge();
    const result = child.adapter[method]({
      ...target,
      check: async () => true,
    });
    assert.deepEqual(child.lines.map(JSON.parse), [
      {
        self: process.pid,
        window,
        x: -229,
        y: 68,
        press: method === "press",
      },
    ]);
    assert.ok(!child.command.args.join(" ").includes(control.name));
    child.send(snapshot);
    if (method === "press") {
      assert.equal(child.lines.length, 1);
      await new Promise(setImmediate);
      assert.deepEqual(child.lines.slice(1), ["invoke"]);
      child.send(true);
    } else assert.equal(child.lines.length, 1);
    child.close();
    assert.equal(await result, true);
  }
});

test("Windows can search past 96 controls and reports when the walk stopped early", async () => {
  const more = Array.from({ length: 97 }, (_, i) => ({
    ...control,
    id: i.toString(16).padStart(64, "0"),
    name: "Item " + i,
  }));
  for (const truncated of [false, true]) {
    const child = bridge();
    const result = child.adapter.snapshot({ named: true });
    assert.deepEqual(JSON.parse(child.lines[0]), {
      self: process.pid,
      named: true,
    });
    child.send({ window, controls: more, truncated });
    child.close();
    const view = await result;
    assert.equal(view.controls.length, 97);
    assert.equal(!!view.truncated, truncated);
  }
});

test("a background Windows button is looked up on the same display for each operation", async () => {
  const at = { x: -800, y: 400 };
  for (const method of ["snapshot", "matches", "press"]) {
    const child = bridge();
    const result = child.adapter[method]({ ...target, at });
    assert.deepEqual(JSON.parse(child.lines[0]).at, at);
    child.send(
      method === "snapshot"
        ? snapshot
        : { ...snapshot, window: "f".repeat(64) },
    );
    child.close();
    assert.deepEqual(await result, method === "snapshot" ? snapshot : false);
    assert.equal(child.lines.length, 1);
  }
});

test("Windows rejects stale, missing and ambiguous hits before invoking", async () => {
  for (const response of [
    { ...snapshot, window: "f".repeat(64) },
    { window, controls: [] },
    { window, controls: [control, control] },
    ...[
      { id: "c".repeat(64) },
      { role: "link" },
      { name: "Save" },
      { x: 0 },
      { y: 0 },
      { width: 2 },
      { height: 2 },
    ].map((change) => ({ window, controls: [{ ...control, ...change }] })),
  ]) {
    const child = bridge();
    const result = child.adapter.press(target);
    child.send(response);
    child.close();
    assert.equal(await result, false);
    assert.equal(child.lines.length, 1);
  }
});

test("Windows reads control state locally and rejects a missing or different answer", async () => {
  const box = { ...control, role: "checkbox", state: false };
  const child = bridge();
  const snapshot = child.adapter.snapshot();
  child.send({ window, controls: [{ ...box, value: "private" }] });
  child.close();
  assert.deepEqual((await snapshot).controls, [box]);
  for (const state of [false, true, null, "true"]) {
    const probe = bridge();
    const same = probe.adapter.matches({
      window,
      control: { ...box, state: true },
    });
    probe.send({ window, controls: [{ ...box, state }] });
    probe.close();
    assert.equal(await same, state === true);
    assert.equal(probe.lines.length, 1);
    assert(!probe.lines[0].includes(box.name));
    assert(!probe.lines[0].includes("state"));
  }
});

test("Windows never presses non-buttons or retries an uncertain invocation", async () => {
  for (const role of [
    "link",
    "tab",
    "menuitem",
    "radio",
    "switch",
    "checkbox",
    "edit",
  ]) {
    const child = bridge();
    assert.equal(
      await child.adapter.press({ window, control: { ...control, role } }),
      false,
    );
    assert.equal(child.command, undefined);
  }
  for (const [reply, code] of [
    [false, 0],
    ["true", 0],
    [true, 1],
    [undefined, 0],
  ]) {
    const child = bridge();
    const result = child.adapter.press(target);
    child.send(snapshot);
    if (reply !== undefined) child.send(reply);
    child.close(code);
    assert.equal(await result, false);
    assert.deepEqual(child.lines.slice(1), ["invoke"]);
  }
});

test("Windows suppresses malformed, oversized and duplicate snapshots", async () => {
  for (const payload of [
    "no JSON",
    "x".repeat(98_305),
    JSON.stringify({ window, controls: [control, control] }),
    JSON.stringify({ window, controls: Array(97).fill(null) }),
  ]) {
    const child = bridge();
    const result = child.adapter.snapshot();
    child.stdout.write(payload + "\n");
    child.close();
    assert.equal(await result, null);
  }
});

test("Windows kills a cancelled probe and ignores late data", async () => {
  const child = bridge();
  const controller = new AbortController();
  const result = child.adapter.press({ ...target, signal: controller.signal });
  controller.abort();
  child.send(snapshot);
  assert.equal(await result, false);
  assert.equal(child.killed, true);
  assert.equal(child.lines.length, 1);
  const fresh = bridge();
  assert.equal(
    await fresh.adapter.snapshot({ signal: controller.signal }),
    null,
  );
  assert.equal(fresh.command, undefined);
});

test("Windows bounds unresponsive helpers and doesn't take silence for a no", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  for (const [method, answer] of [
    ["snapshot", null],
    ["matches", "late"],
    ["press", "unsent"],
  ]) {
    const child = bridge();
    const result = child.adapter[method](target);
    t.mock.timers.tick(1999);
    assert.equal(child.killed, true);
    assert.equal(await result, answer);
    assert.equal(child.lines.length, 1);
    // PowerShell that can't be started says nothing about the button either.
    const broken = bridge();
    const failed = broken.adapter[method](target);
    broken.emit("error", Error("spawn"));
    assert.equal(await failed, answer);
    // It started in time and the app hasn't answered since. That isn't a slow
    // computer, and the button may be gone.
    const stuck = bridge();
    const silent = stuck.adapter[method](target);
    stuck.stdout.write('"ready"\r\n');
    await new Promise(setImmediate);
    t.mock.timers.tick(1999);
    assert.equal(await silent, method === "snapshot" ? null : false);
    // It started with too little time left to tell.
    const slow = bridge();
    const tardy = slow.adapter[method](target);
    t.mock.timers.tick(1500);
    slow.stdout.write('"rea');
    slow.stdout.write('dy"\r\n');
    await new Promise(setImmediate);
    t.mock.timers.tick(499);
    assert.equal(await tardy, answer);
    // The answer still counts after it said that it's ready.
    if (method === "press") continue;
    const fine = bridge();
    const good = fine.adapter[method](target);
    fine.stdout.write('"ready"\r\n');
    fine.send(snapshot);
    fine.close();
    assert.deepEqual(await good, method === "snapshot" ? snapshot : true);
  }
  // An answer with too little time left to hear how the press went: don't
  // press, and say so.
  const tight = bridge({ timeout: 300 });
  const pressed = tight.adapter.press(target);
  tight.send(snapshot);
  await new Promise(setImmediate);
  assert.equal(await pressed, "unsent");
  assert.equal(tight.lines.length, 1);
  // Once the press may have gone out, or while somebody is taking over, silence
  // is never an invitation to click again.
  for (const check of [async () => true, () => new Promise(() => {})]) {
    const child = bridge();
    const result = child.adapter.press({ ...target, check });
    child.send(snapshot);
    await new Promise(setImmediate);
    t.mock.timers.tick(1999);
    assert.equal(await result, false);
  }
});

// Send a real newline-delimited request. Stop just before the first desktop
// call so the test exercises the compiler and both directions of the pipe
// even on a runner with no active foreground window.
test(
  "Windows compiles the fixed UIA script offline",
  { skip: process.platform !== "win32" },
  async () => {
    const child = bridge();
    const pending = child.adapter.snapshot();
    child.close(1);
    await pending;
    const { file, args, options } = child.command;
    const line = child.lines[0];
    const source = args.at(-1);
    const foreground = "$view = [ActiveWindow]::new($request.self)";
    assert.ok(source.includes(foreground));
    const probe = source
      .replace(
        "$wpf =",
        "[Console]::Error.WriteLine('loading assemblies')\n$wpf =",
      )
      .replace(
        "Import-Module -Name",
        "[Console]::Error.WriteLine('loading utility module')\nImport-Module -Name",
      )
      .replace(
        "Add-Type -ReferencedAssemblies",
        "[Console]::Error.WriteLine('compiling')\nAdd-Type -ReferencedAssemblies",
      )
      .replace(
        "$line = [Console]::ReadLine()",
        "[Console]::Error.WriteLine('reading input')\n$line = [Console]::ReadLine()",
      )
      // Both the persistent reader and the one-shot request use this call.
      .replaceAll(
        foreground,
        `$writer.WriteLine([ActiveWindow].Name + ':' + $request.self)
exit 0`,
      );
    assert.ok(!probe.includes(foreground));
    const result = spawnSync(file, [...args.slice(0, -1), probe], {
      ...options,
      stdio: "pipe",
      input: line + "\n",
      encoding: "utf8",
      timeout: 15_000,
    });
    assert.equal(
      result.status,
      0,
      [result.error?.code, result.stderr, result.stdout]
        .filter(Boolean)
        .join("\n"),
    );
    assert.deepEqual(result.stdout.trim().split(/\r?\n/), [
      '"ready"',
      "ActiveWindow:" + process.pid,
    ]);
  },
);

test("Windows checks for takeover after startup and before invocation", async () => {
  const child = bridge();
  let checks = 0;
  const result = child.adapter.press({
    ...target,
    async check() {
      checks++;
      throw Error("User moved the pointer");
    },
  });
  assert.equal(checks, 0);
  child.send(snapshot);
  assert.equal(await result, false);
  assert.equal(checks, 1);
  assert.equal(child.lines.length, 1);
});

test("Windows cannot proceed after cancellation during an async check", async () => {
  const child = bridge();
  const controller = new AbortController();
  const { promise, resolve } = Promise.withResolvers();
  const result = child.adapter.press({
    ...target,
    signal: controller.signal,
    check: () => promise,
  });
  child.send(snapshot);
  assert.equal(child.lines.length, 1);
  controller.abort();
  resolve(true);
  assert.equal(await result, false);
  assert.equal(child.lines.length, 1);
});

// The helper that says where keys go. It stays ready between questions.
function keys(idle) {
  const children = [];
  const adapter = createKeys((file, args, options) => {
    const child = new EventEmitter();
    Object.assign(child, { exitCode: null, file, args, options, asked: [] });
    child.stdin = new PassThrough();
    child.stdout = new PassThrough();
    child.stdin.on("data", (chunk) =>
      child.asked.push(...chunk.toString().trim().split("\n").map(JSON.parse)),
    );
    child.kill = () => {
      child.killed = true;
    };
    child.answer = (focus, id = child.asked.at(-1).id) =>
      child.stdout.write(JSON.stringify({ id, focus }) + "\r\n");
    children.push(child);
    return child;
  }, idle);
  return { adapter, children };
}
const turn = () => new Promise(setImmediate);
const focus = {
  window,
  frame: { x: 0, y: 0, width: 900, height: 700 },
  field: { id: "c".repeat(64), x: 10, y: 20, width: 300, height: 30 },
};

test("Windows says which control gets the keys from one helper", async () => {
  const { adapter, children } = keys();
  adapter.warm();
  await turn();
  const [child] = children;
  assert.equal(child.options.env.OPENAI_API_KEY, undefined);
  // Getting ready reads nothing about any window.
  assert.deepEqual(child.asked, [{ follow: true, id: 1 }]);
  // Until then the answer is unknown, and nobody waits for it.
  assert.equal(await adapter.focus(), null);
  assert.equal(child.asked.length, 1);
  child.answer(null);
  await turn();
  const first = adapter.focus();
  await turn();
  assert.deepEqual(child.asked[1], { self: process.pid, follow: true, id: 2 });
  child.answer({
    ...focus,
    title: "private",
    field: { ...focus.field, name: "private" },
  });
  assert.deepEqual(await first, focus);
  const second = adapter.focus();
  await turn();
  child.answer({ ...focus, field: null });
  assert.deepEqual(await second, { ...focus, field: null });
  assert.equal(children.length, 1);
  adapter.dispose();
  assert.equal(child.killed, true);
});

async function ready(desk) {
  desk.adapter.warm();
  await turn();
  desk.children.at(-1).answer(null);
  await turn();
  return desk;
}

test("a Windows state check uses the ready helper without starting PowerShell again", async () => {
  const { adapter: reader, children } = await ready(keys());
  const [child] = children;
  const cold = bridge({ reader });
  const box = { ...control, role: "checkbox", state: false };
  const probe = (signal) =>
    cold.adapter.matches({ window, control: box, signal });
  const answer = (view, id = child.asked.at(-1).id) =>
    child.stdout.write(JSON.stringify({ id, view }) + "\r\n");

  try {
    const check = probe();
    await turn();
    assert.equal(cold.command, undefined);
    assert.deepEqual(child.asked.at(-1), {
      self: process.pid,
      window,
      x: -229,
      y: 68,
      follow: true,
      id: 2,
    });
    const view = { window, controls: [box] };
    answer(view);
    assert.equal(await check, true);
    for (const changed of [
      { ...view, window: "d".repeat(64) },
      { ...view, controls: [{ ...box, state: true }] },
      { ...view, controls: [{ ...box, name: "Another" }] },
      { ...view, controls: [box, box] },
      null,
    ]) {
      const result = probe();
      answer(changed);
      assert.equal(await result, false);
    }

    const stop = new AbortController();
    const cancelled = probe(stop.signal);
    const old = child.asked.at(-1).id;
    stop.abort();
    assert.equal(await cancelled, false);
    const next = probe();
    const at = reader.focus();
    answer(view, old);
    child.answer(focus);
    answer(null, old + 1);
    assert.equal(await next, false);
    assert.deepEqual(await at, focus);
    assert.equal(children.length, 1);
    assert.equal(cold.command, undefined);
  } finally {
    reader.dispose();
  }
});

test("a Windows press and a background check stay off the read-only helper", async () => {
  const { adapter: reader, children } = await ready(keys());
  try {
    for (const method of ["press", "matches"]) {
      const one = bridge({ reader });
      const at = method === "matches" ? { x: 20, y: 40 } : undefined;
      const result = one.adapter[method]({ ...target, at });
      assert.equal(JSON.parse(one.lines[0]).press, method === "press");
      one.close(1);
      assert.equal(await result, false);
    }
    assert.equal(children[0].asked.length, 1);
  } finally {
    reader.dispose();
  }
});

test("Windows treats an odd answer about the keys as unknown", async () => {
  const { adapter, children } = await ready(keys());
  for (const [answer, expected] of [
    [null, null],
    [{ ...focus, window: "x" }, null],
    [
      { ...focus, field: { ...focus.field, id: "" } },
      { ...focus, field: null },
    ],
    [
      { ...focus, field: { ...focus.field, width: 0 } },
      { ...focus, field: null },
    ],
    [
      { ...focus, field: { ...focus.field, x: "1" } },
      { ...focus, field: null },
    ],
    [
      { ...focus, frame: null },
      { ...focus, frame: null },
    ],
  ]) {
    const asked = adapter.focus();
    await turn();
    children[0].answer(answer);
    assert.deepEqual(await asked, expected);
  }
  adapter.dispose();
});

test("Windows never mixes up a late answer, and replaces a broken helper", async (t) => {
  const desk = await ready(keys());
  const { adapter, children } = desk;
  const controller = new AbortController();
  const late = adapter.focus({ signal: controller.signal });
  await turn();
  controller.abort();
  assert.equal(await late, null);
  const next = adapter.focus();
  await turn();
  children[0].answer({ ...focus, window: "d".repeat(64) }, 2);
  children[0].answer(focus, 3);
  assert.deepEqual(await next, focus);
  assert.equal(children.length, 1);
  const broken = adapter.focus();
  await turn();
  children[0].stdout.write("no JSON\n");
  assert.equal(await broken, null);
  assert.equal(children[0].killed, true);
  // The next question starts another one.
  assert.equal(await adapter.focus({ signal: AbortSignal.abort() }), null);
  assert.equal(children.length, 1);
  assert.equal(await adapter.focus(), null);
  await turn();
  children[1].answer(null);
  await turn();
  const gone = adapter.focus();
  await turn();
  children[1].exitCode = 1;
  children[1].emit("close", 1);
  assert.equal(await gone, null);
  // One that never answers is stuck. Starting may take much longer.
  t.mock.timers.enable({ apis: ["setTimeout"] });
  await adapter.focus();
  t.mock.timers.tick(29_999);
  assert.equal(children[2].killed, undefined);
  children[2].answer(null, children[2].asked[0]?.id ?? 5);
  await turn();
  const never = adapter.focus();
  t.mock.timers.tick(5000);
  assert.equal(await never, null);
  assert.equal(children[2].killed, true);
});

test("Windows ends the helper after a while without work", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { adapter, children } = keys(1000);
  adapter.warm();
  t.mock.timers.tick(999);
  assert.equal(children[0].killed, undefined);
  t.mock.timers.tick(1);
  assert.equal(children[0].killed, true);
});

// The real helper, with no question about the desktop.
test(
  "Windows keeps the real helper ready until its input closes",
  { skip: process.platform !== "win32" },
  async () => {
    const { adapter, children } = keys();
    adapter.warm();
    const { file, args, options } = children[0];
    adapter.dispose();
    const ask = [
      { follow: true, id: 1 },
      { follow: true, id: 2 },
    ];
    const result = spawnSync(file, args, {
      ...options,
      stdio: "pipe",
      input: ask.map((line) => JSON.stringify(line) + "\n").join(""),
      encoding: "utf8",
      timeout: 15_000,
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(
      result.stdout.trim().split(/\r?\n/).map(JSON.parse),
      ask.map(({ id }) => ({ id, focus: null })),
    );
  },
);

test("Windows stops starting a helper that never answers", async () => {
  const { adapter, children } = keys();
  for (let i = 0; i < 20; i++) {
    assert.equal(await adapter.focus(), null);
    await turn();
    const child = children[i];
    child?.emit("error", Error("not allowed"));
    child?.emit("close");
    await turn();
  }
  assert.equal(children.length, 3);
  adapter.dispose();
});

test("Windows reuses its named search helper but reads a fresh window for every workflow check", async () => {
  const { adapter: names, children } = keys();
  const child = bridge({ names });
  const many = Array.from({ length: 110 }, (_, i) => ({
    ...control,
    id: i.toString(16).padStart(64, "0"),
    name: "Control " + i,
  }));
  const result = child.adapter.snapshot({ named: true });
  await turn();
  assert.equal(children.length, 1);
  const reader = children[0];
  assert.deepEqual(reader.asked, [
    { self: process.pid, named: true, follow: true, id: 1 },
  ]);
  const line =
    JSON.stringify({ id: 1, view: { window, controls: many } }) + "\n";
  reader.stdout.write(line.slice(0, 5000));
  reader.stdout.write(line.slice(5000));
  assert.equal((await result).controls.length, 110);
  const again = child.adapter.snapshot({ named: true });
  await turn();
  assert.equal(children.length, 1);
  assert.equal(reader.asked.length, 2);
  assert.equal(reader.asked[1].id, 2);
  assert.equal(child.lines.length, 0);
  reader.stdout.write(
    JSON.stringify({
      id: 2,
      view: { window, controls: [control], truncated: true },
    }) + "\n",
  );
  assert.equal((await again).truncated, true);
  child.adapter.close();
  assert(reader.killed);
});

test("Windows cancels a named walk without replaying it or accepting a late result", async () => {
  const { adapter: names, children } = keys();
  const child = bridge({ names });
  const stop = new AbortController();
  const pending = child.adapter.snapshot({ named: true, signal: stop.signal });
  await turn();
  stop.abort();
  assert.equal(await pending, null);
  assert.equal(children.length, 1);
  assert(children[0].killed);
  const next = child.adapter.snapshot({ named: true });
  await turn();
  children[0].stdout.write(JSON.stringify({ id: 1, view: snapshot }) + "\n");
  children[1].stdout.write(
    JSON.stringify({ id: 2, view: { window, controls: [] } }) + "\n",
  );
  assert.deepEqual(await next, { window, controls: [] });
  assert.equal(child.lines.length, 0);
  child.adapter.close();
});
