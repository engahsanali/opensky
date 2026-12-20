// Setup, the shortcut, downloads and the private model, without a desktop.
const test = require("node:test");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { runInNewContext } = require("node:vm");
const { gzipSync } = require("node:zlib");
const { Hotkey, parse, labels, conflict } = require("../app/hotkey");
const { download } = require("../app/download");
const { extract } = require("../app/connector");
const { OnDevice, ModelServer, model, total } = require("../app/on-device");
const { trouble, unanswered } = require("../app/trouble");
const { setOption } = require("../app/options");

const folder = (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "opensky-setup-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};
const tr = (text, values = {}) =>
  text.replace(/\{(\w+)\}/g, (_, name) => values[name]);

function keyboard(taken = []) {
  const held = new Map();
  return {
    held,
    register: (key, fn) =>
      !taken.includes(key) && !held.has(key) && !!held.set(key, fn),
    unregister: (key) => held.delete(key),
    isRegistered: (key) => held.has(key),
  };
}
const apple = (hotkeys) => async () => ({
  stdout: JSON.stringify({ AppleSymbolicHotKeys: hotkeys }),
});

test("a shortcut needs a key that ordinary typing doesn't use", () => {
  for (const value of ["Control+Space", "Alt+F5", "Shift+F5", "Alt+Shift+K"])
    assert.ok(parse(value, "darwin"), value);
  for (const value of [
    "Space",
    "Shift+A",
    "Control",
    "Control+Control+A",
    "Control+Escape",
    "Super+A",
    "rm -rf",
    null,
  ])
    assert.equal(parse(value, "darwin"), null, String(value));
  assert.equal(parse("Super+A", "win32"), null);
  assert.deepEqual(labels("Control+Alt+Space", "darwin"), ["⌃", "⌥", "Space"]);
  assert.deepEqual(labels("Control+Space", "win32"), ["Ctrl", "Space"]);
});

test("keys that macOS keeps for itself are never offered", async () => {
  const used = (id, mask) => ({
    [id]: { enabled: true, value: { parameters: [32, 49, mask] } },
  });
  const control = 1 << 18;
  assert.equal(
    await conflict("Control+Space", "darwin", apple(used(60, control))),
    "input",
  );
  assert.equal(await conflict("Control+Space", "darwin", apple({})), null);
  assert.equal(
    await conflict("Command+Space", "darwin", apple({})),
    "Spotlight",
  );
  const run = apple(used(60, control));
  const hotkey = new Hotkey(keyboard(), () => {}, { platform: "darwin", run });
  assert.equal(await hotkey.start(), "Alt+Space");
});

test("changing the shortcut keeps the old one until the new one works", async () => {
  const keys = keyboard(["Control+K"]);
  const hotkey = new Hotkey(keys, () => {}, { platform: "win32" });
  assert.equal(await hotkey.start(), "Control+Space");
  hotkey.pause();
  assert.equal(keys.held.size, 0);
  assert.deepEqual(await hotkey.change("Control+K"), {
    error: "taken",
    owner: null,
  });
  assert.ok(keys.held.has("Control+Space"));
  assert.equal((await hotkey.change("Space")).error, "unsuitable");
  assert.deepEqual(await hotkey.change("Alt+J"), { value: "Alt+J" });
  assert.deepEqual([...keys.held.keys()], ["Alt+J"]);
  // A saved shortcut that another app took falls back, and says so.
  const other = new Hotkey(keyboard(["Alt+J"]), () => {}, {
    platform: "win32",
  });
  assert.equal(await other.start("Alt+J"), "Control+Space");
  assert.equal(other.lost, true);
});

// Exercise the real Settings buttons and key listener with a fake keyboard.
async function shortcutPage() {
  const keys = keyboard();
  const hotkey = new Hotkey(keys, () => {}, { platform: "win32" });
  await hotkey.start("Control+Space");
  const actions = [];
  const buttons = {};
  const listeners = new Map();
  const node = {
    append() {},
    addEventListener() {},
    replaceChildren() {},
    focus() {},
    querySelector: () => node,
    classList: { toggle() {}, remove() {} },
  };
  const page = {
    window: {
      addEventListener: (name, fn) => listeners.set(name, fn),
      removeEventListener: (name) => listeners.delete(name),
    },
    prefs: { platform: "win32", shortcutKeys: ["Ctrl", "Space"] },
    panel: node,
    input: node,
    $: () => node,
    h: () => node,
    tip: () => node,
    caps: () => node,
    two: () => node,
    btn: (_, label, fn) => (buttons[label] = fn),
    round: (_, label, icon, fn) => (buttons[label] = fn),
    tr,
    refresh() {},
    closeSheet() {},
    fail: assert.fail,
    sky: {
      async invoke(channel, action, value) {
        if (channel === "settings") return new Promise(() => {});
        assert.equal(channel, "shortcut");
        actions.push(action);
        if (action === "record") return hotkey.pause();
        if (action === "cancel") return hotkey.resume();
        if (action === "change") return hotkey.change(value);
        assert.fail(action);
      },
    },
  };
  runInNewContext(
    fs.readFileSync(require.resolve("../app/settings"), "utf8"),
    page,
  );
  page.openSettings("shortcut");
  const press = (code) =>
    listeners.get("keydown")({
      code,
      altKey: true,
      preventDefault() {},
      stopPropagation() {},
    });
  return { buttons, press, keys, actions, listeners };
}
test("leaving shortcut recording resumes the old keys without saving", async () => {
  for (const exit of ["Back", "Cancel", "Escape", "Close"]) {
    const { buttons, press, keys, actions, listeners } = await shortcutPage();
    await buttons.Change();
    assert.equal(keys.held.size, 0);
    if (exit === "Escape") await press(exit);
    else buttons[exit]();
    if (exit !== "Close") buttons.Close();
    assert.deepEqual([...keys.held.keys()], ["Control+Space"], exit);
    assert.deepEqual(actions, ["record", "cancel"], exit);
    assert(!listeners.has("keydown"));
  }
});
test("closing Settings while recording starts cannot leave the shortcut paused", async () => {
  const { buttons, keys, actions, listeners } = await shortcutPage();
  const opening = buttons.Change();
  buttons.Close();
  await opening;
  assert.deepEqual([...keys.held.keys()], ["Control+Space"]);
  assert.deepEqual(actions, ["record", "cancel"]);
  assert(!listeners.has("keydown"));
});
test("saving replacement keys ends shortcut recording without cancelling", async () => {
  const { buttons, press, keys, actions, listeners } = await shortcutPage();
  await buttons.Change();
  await press("KeyJ");
  buttons.Close();
  assert.deepEqual([...keys.held.keys()], ["Alt+J"]);
  assert.deepEqual(actions, ["record", "change"]);
  assert(!listeners.has("keydown"));
});

const body = Buffer.from("synthetic model ".repeat(64));
const item = {
  url: "https://example.com/model",
  size: body.length,
  digest: createHash("sha256").update(body).digest("hex"),
};
function reply(data, status = 200) {
  const response = new Response(data, { status });
  Object.defineProperty(response, "url", { value: item.url });
  return response;
}

test("a stopped download continues where it was and is checked before use", async (t) => {
  const file = path.join(folder(t), "model");
  await assert.rejects(
    download(item, file, { request: async () => reply(body.subarray(0, 100)) }),
    { kind: "stopped" },
  );
  assert.equal(fs.existsSync(file), false);
  let range;
  await download(item, file, {
    request: async (_, { headers }) => {
      range = headers.Range;
      return reply(body.subarray(100), 206);
    },
  });
  assert.equal(range, "bytes=100-");
  assert.deepEqual(fs.readFileSync(file), body);
});

test("a changed download is thrown away, and cancelling keeps what arrived", async (t) => {
  const file = path.join(folder(t), "model");
  const changed = Buffer.from(body);
  changed[5] ^= 1;
  await assert.rejects(
    download(item, file, { request: async () => reply(changed) }),
    { kind: "changed" },
  );
  assert.deepEqual(fs.readdirSync(path.dirname(file)), []);
  const controller = new AbortController();
  const slow = new ReadableStream({
    pull(stream) {
      stream.enqueue(body.subarray(0, 10));
      controller.abort();
    },
  });
  await assert.rejects(
    download(item, file, {
      signal: controller.signal,
      request: async () => reply(slow),
    }),
    { kind: "cancelled" },
  );
  assert.equal(fs.existsSync(file), false);
});

function tar(entries) {
  const blocks = entries.map(([name, data, type = "0"]) => {
    const header = Buffer.alloc(512);
    header.write(name);
    header.write(data.length.toString(8).padStart(11, "0"), 124);
    header.write(type, 156);
    return Buffer.concat([
      header,
      data,
      Buffer.alloc((512 - (data.length % 512)) % 512),
    ]);
  });
  return gzipSync(Buffer.concat([...blocks, Buffer.alloc(1024)]));
}

test("only the expected program leaves the ChatGPT connector's package", async (t) => {
  const dir = folder(t);
  const archive = path.join(dir, "connector.tgz");
  const output = path.join(dir, "codex");
  const wanted = "package/vendor/bin/codex";
  fs.writeFileSync(
    archive,
    tar([
      ["../outside", Buffer.from("no")],
      [wanted, Buffer.from("link"), "2"],
      [wanted, Buffer.from("program")],
    ]),
  );
  await extract(archive, wanted, output);
  assert.equal(fs.readFileSync(output, "utf8"), "program");
  assert.deepEqual(fs.readdirSync(dir).sort(), ["codex", "connector.tgz"]);
  assert.equal(fs.existsSync(path.join(dir, "../outside")), false);
  fs.writeFileSync(archive, tar([["package/other", Buffer.from("x")]]));
  await assert.rejects(extract(archive, wanted, output), { kind: "changed" });
});

// Only the network is replaced. Exercise the installer on both package layouts.
for (const [platform, arch, target, ext] of [
  ["win32", "x64", "x86_64-pc-windows-msvc", ".exe"],
  ["darwin", "arm64", "aarch64-apple-darwin", ""],
])
  test(
    platform + " connector installs and repairs the desktop host",
    async (t) => {
      const dir = folder(t);
      const cli = "codex" + ext,
        host = "codex-code-mode-host" + ext;
      const base = "package/vendor/" + target + "/bin/";
      const entries = [
        [base + host, Buffer.from("host")],
        [base + cli, Buffer.from("cli")],
        ["../other", Buffer.from("ignored")],
      ];
      let source = tar(entries),
        downloads = 0;
      const mod = {};
      const { compileFunction } = require("node:vm");
      const installer = compileFunction(
        fs.readFileSync(require.resolve("../app/connector"), "utf8"),
        ["module", "require", "process"],
      );
      installer(
        mod,
        (name) =>
          name === "./download"
            ? {
                DownloadError: require("../app/download").DownloadError,
                async download(info, archive) {
                  downloads++;
                  assert.equal(info.algorithm, "sha512");
                  fs.mkdirSync(path.dirname(archive), { recursive: true });
                  fs.writeFileSync(archive, source);
                },
              }
            : require(name),
        { platform, arch },
      );
      const { useConnectorFolder, installConnector, connectorPath } =
        mod.exports;
      useConnectorFolder(dir);
      const output = await installConnector();
      const bin = path.dirname(output);
      const helper = path.join(bin, host);
      assert.deepEqual(fs.readdirSync(bin).sort(), [cli, host].sort());
      assert.equal(fs.readFileSync(helper, "utf8"), "host");
      assert.equal(connectorPath(), output);
      await installConnector();
      assert.equal(downloads, 1);
      fs.unlinkSync(helper);
      assert.ok(!connectorPath());
      fs.writeFileSync(output, "running");
      source = tar([[base + host, Buffer.alloc(0)], ...entries.slice(1)]);
      await assert.rejects(installConnector(), { kind: "changed" });
      assert.deepEqual(fs.readdirSync(bin), [cli]);
      source = tar(entries);
      await Promise.all([installConnector(), installConnector()]);
      assert.equal(downloads, 3);
      assert.equal(fs.readFileSync(output, "utf8"), "running");
      assert.equal(fs.readFileSync(helper, "utf8"), "host");
      assert.equal(connectorPath(), output);
    },
  );

test("the private model only starts when all of it is here", async (t) => {
  const dir = folder(t);
  let started = 0;
  const server = {
    available: () => true,
    start: async () => "http://127.0.0.1:" + ++started,
    close() {},
  };
  const device = new OnDevice({ folder: dir, server, memory: 8 * 2 ** 30 });
  assert.equal(device.state().state, "idle");
  assert.equal(device.state().memory, 8);
  await assert.rejects(device.start(), /isn’t here yet/);
  // Sparse files stand in for 1.9 GB of weights.
  for (const { name, size } of model.files) {
    const file = fs.openSync(path.join(dir, name), "w");
    fs.ftruncateSync(file, size);
    fs.closeSync(file);
  }
  assert.equal(device.state().state, "ready");
  assert.equal(device.state().done, total);
  await device.start();
  assert.equal(started, 1);
  device.close();
});

test("a stopped model download says so and keeps its place", async (t) => {
  const states = [];
  const device = new OnDevice({
    folder: folder(t),
    server: { available: () => true, close() {} },
    changed: ({ state, done }) => states.push([state, done]),
    request: async (url) => {
      assert.match(url, /^https:\/\/huggingface\.co\/Qwen\//);
      const response = new Response(Buffer.alloc(50));
      Object.defineProperty(response, "url", { value: url });
      return response;
    },
  });
  await device.download();
  assert.deepEqual(states.at(-1), ["stopped", 50]);
  device.close();
});

test("cancelling the local model waits for cleanup and resumes the same file", async (t) => {
  const ranges = [];
  const received = Promise.withResolvers();
  const device = new OnDevice({
    folder: folder(t),
    server: { available: () => true },
    request: async (_, { headers, signal }) => {
      ranges.push(headers.Range);
      if (headers.Range) return reply(body.subarray(50, 80), 206);
      return {
        status: 200,
        body: (async function* () {
          yield body.subarray(0, 50);
          received.resolve();
          await new Promise((resolve) =>
            signal.addEventListener("abort", resolve),
          );
          signal.throwIfAborted();
        })(),
      };
    },
  });
  device.download();
  await received.promise;
  await device.cancel();
  assert.equal(device.state().state, "idle");
  assert.equal(device.state().done, 50);
  await device.download();
  assert.deepEqual(ranges, [undefined, "bytes=50-"]);
  assert.equal(device.state().done, 80);
});

test("a cancelled resume keeps its partial file if the server ignores the range", async (t) => {
  const file = path.join(folder(t), "model");
  const controller = new AbortController();
  const first = body.subarray(0, 100);
  fs.writeFileSync(file + ".part", first);
  await assert.rejects(
    download(item, file, {
      signal: controller.signal,
      request: async () => {
        controller.abort();
        return reply(body);
      },
    }),
    { kind: "cancelled" },
  );
  assert.deepEqual(fs.readFileSync(file + ".part"), first);
});

test("cancelling verification preserves unverified bytes only as a part file", async (t) => {
  const file = path.join(folder(t), "model");
  const controller = new AbortController();
  fs.writeFileSync(file + ".part", body);
  const read = fs.createReadStream;
  t.mock.method(fs, "createReadStream", (...args) => {
    const stream = read(...args);
    stream.once("data", () => controller.abort());
    return stream;
  });
  await assert.rejects(
    download(item, file, {
      signal: controller.signal,
      request: assert.fail,
    }),
    { kind: "cancelled" },
  );
  assert.equal(fs.existsSync(file), false);
  assert.equal(fs.statSync(file + ".part").size, body.length);
  await download(item, file, { request: assert.fail });
  assert.deepEqual(fs.readFileSync(file), body);
});

test("the model server is private to Opensky and never goes online", () => {
  const args = new ModelServer("programs", "models").args(9, "/secret");
  const after = (name) => args[args.indexOf(name) + 1];
  assert.equal(after("--host"), "127.0.0.1");
  assert.equal(after("--api-prefix"), "/secret");
  assert.ok(args.includes("--offline"));
});

test("every problem names a way forward", () => {
  const ask = (message, connection = "chatgpt") =>
    trouble(message, { connection, platform: "darwin", tr });
  for (const [message, connection, id, act] of [
    ["Check your microphone", "openai", "microphone", "mic"],
    ["Allow Accessibility in Settings", "openai", "access", "setup:access"],
    ["Sign in with ChatGPT", "chatgpt", "signedOut", "setup:chatgpt"],
    ["usage limit reached", "chatgpt", "limit", "setup:ai"],
    ["Check your OpenAI API key.", "openai", "key", "setup:key"],
    ["fetch failed", "openai", "offline", "retry"],
    ["fetch failed", "custom", "server", "retry"],
    ["The local model is still downloading.", "here", "missing", "setup:local"],
    ["Something else", "openai", "other", "retry"],
  ]) {
    const page = ask(message, connection);
    assert.equal(page.id, id, message);
    assert.equal(page.right.act, act, message);
    assert.ok(page.left.label && page.title && page.text);
    assert.doesNotMatch(page.title + page.text, /\{|undefined/);
  }
  // After “no”, trying again asks the question again. It never just acts.
  assert.equal(unanswered("no", "send", tr).title, "Not sent");
  assert.equal(unanswered("timeout", "pay", tr).right.act, "carry");
});

test("a window can only store the settings it is meant to change", () => {
  assert.equal(setOption({}, "reviewMode", "all").reviewMode, "all");
  assert.equal(setOption({ a: 1 }, "show", "dock").a, 1);
  for (const [name, value] of [
    ["reviewMode", "clicks"],
    ["onboarded", true],
    ["secret", "x"],
    ["__proto__", {}],
    ["voice", "yes"],
    ["preferences", "x".repeat(3001)],
    ["setupStep", "../x"],
  ])
    assert.throws(() => setOption({}, name, value), undefined, name);
});
