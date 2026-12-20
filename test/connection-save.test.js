const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { createRequire } = require("node:module");
const { compileFunction, runInNewContext } = require("node:vm");
const { EventEmitter } = require("node:events");
const { credentials, modelSettings } = require("../app/providers");

// Run the real connection and settings handlers with a fake key store, disk
// and provider. Each key check completes when the test chooses.
function session(initial = {}, env = {}) {
  const handlers = {};
  const checks = [];
  const writes = [];
  const ipcMain = new EventEmitter();
  ipcMain.handle = (name, fn) => (handlers[name] = fn);
  const mocks = {
    electron: {
      app: { requestSingleInstanceLock: () => false, quit() {}, on() {} },
      ipcMain,
      globalShortcut: { unregister() {}, isRegistered: () => false },
      safeStorage: {
        isEncryptionAvailable: () => true,
        encryptString: (text) => Buffer.from(text),
        decryptString: (data) => data.toString(),
      },
    },
    "./native": {},
    "./updates": { Updates: class {} },
    "./controls/platform": { platformAccess: () => ({ close() {} }) },
    "./connections": {
      checkKey(...args) {
        const check = Promise.withResolvers();
        check.args = args;
        checks.push(check);
        return check.promise;
      },
    },
    "node:fs": { writeFileSync: (_, data) => writes.push(JSON.parse(data)) },
  };
  const filename = require.resolve("../app/main");
  const load = createRequire(filename);
  const boot = compileFunction(
    readFileSync(filename, "utf8") +
      `\nconfig = { provider: "chatgpt", ...initial };
      setup = { owns: () => true, send() {}, ended() {}, stopTrial() {} };
      settings = () => ({ provider: provider(), model: config.models?.[provider()] });`,
    ["require", "process", "initial"],
    { filename },
  );
  boot(
    (name) => mocks[name] ?? load(name),
    { platform: "win32", env: { ...env }, argv: [] },
    initial,
  );
  const invoke = (name, ...args) => handlers[name]({}, ...args);
  const connect = (model) =>
    invoke("connect", {
      connection: "openai",
      model,
      key: "synthetic-" + model,
    });
  return { checks, writes, invoke, connect };
}

test("Switch AI can check an inactive OpenRouter environment key without exposing it", async () => {
  const env = { OPENROUTER_API_KEY: "sk-or-synthetic" };
  const initial = {
    provider: "chatgpt",
    models: { openrouter: "test/vision" },
  };
  const { checks, writes, invoke } = session(initial, env);
  const payloads = [];
  const panel = { addEventListener() {}, querySelector() {}, append() {} };
  const ui = {
    panel,
    window: panel,
    $: () => panel,
    fail: assert.fail,
    h() {},
    tip() {},
    reason: (e) => e.message,
    tr: (s, args) => s.replace("{variable}", args?.variable),
    opens: (title, detail, onclick) => ({ title, detail, onclick }),
    prefs: {
      ...initial,
      models: modelSettings(initial, env),
      credentials: credentials(initial, {}),
    },
    sky: {
      invoke(name, payload) {
        if (name === "settings") return new Promise(() => {});
        payloads.push(JSON.parse(JSON.stringify(payload)));
        return invoke(name, payload);
      },
    },
  };
  const row = runInNewContext(
    readFileSync(require.resolve("../app/settings"), "utf8") +
      `\npage = "switch";
      applyPrefs = (saved) => Object.assign(prefs, saved);
      go = (next) => page = next;
      () => pages.switch().find((entry) => entry?.title === "OpenRouter");`,
    ui,
  );
  assert.equal(row(), undefined);
  ui.prefs.credentials = credentials(initial, env);
  const router = row();
  assert.equal(router?.detail, "Key from OPENROUTER_API_KEY");
  assert.equal(checks.length, 0);
  const failed = router.onclick();
  assert.ok(router.disabled);
  assert.deepEqual(payloads, [
    { connection: "openrouter", model: "test/vision" },
  ]);
  assert.deepEqual(checks[0].args, [
    "openrouter",
    "test/vision",
    env.OPENROUTER_API_KEY,
  ]);
  checks[0].reject(Error("Refused"));
  await failed;
  assert.equal(router.disabled, false);
  assert.deepEqual(writes, []);
  assert.equal(ui.prefs.provider, "chatgpt");
  const accepted = router.onclick();
  checks[1].resolve();
  await accepted;
  assert.equal(writes[0].provider, "openrouter");
  assert.equal(writes[0].routerSecret, undefined);
  assert.equal(
    JSON.stringify(ui.prefs).includes(env.OPENROUTER_API_KEY),
    false,
  );
  assert.equal(row(), undefined);
  ui.prefs.provider = "routerlive";
  assert.equal(row(), undefined);
});

test("an earlier check cannot undo a newer model, key or setup progress", async () => {
  const { checks, writes, invoke, connect } = session();
  const first = connect("first");
  const second = connect("second");
  checks[1].resolve();
  await second;
  invoke("set", "setupStep", "practice");
  invoke("set", "preferences", "Current instructions");
  checks[0].resolve();
  const stale = await first;
  assert.equal(writes.length, 3);
  const saved = writes.at(-1);
  assert.equal(saved.models.openai, "second");
  assert.equal(
    Buffer.from(saved.secret, "base64").toString(),
    "synthetic-second",
  );
  assert.equal(saved.preferences, "Current instructions");
  assert.equal(saved.setupStep, "practice");
  assert.equal(stale, null);
});

test("the latest key check keeps settings changed while it ran", async () => {
  const { checks, writes, invoke, connect } = session();
  const pending = connect("vision");
  invoke("set", "preferences", "Updated while checking");
  invoke("set", "reviewMode", "all");
  invoke("set", "autoListen", true);
  invoke("set", "shareControls", true);
  checks[0].resolve();
  await pending;
  const saved = writes.at(-1);
  assert.equal(saved.models.openai, "vision");
  assert.equal(saved.preferences, "Updated while checking");
  assert.equal(saved.reviewMode, "all");
  // Consent for the old provider stays with that provider.
  assert.notEqual(saved.autoListen, true);
  assert.equal(saved.shareControls, false);
  assert.equal(checks.length, 1);
});

test("a key change keeps the current provider’s consent and a switch respects an opt-out", async () => {
  for (const same of [true, false]) {
    const { checks, writes, invoke, connect } = session({
      provider: same ? "openai" : "chatgpt",
    });
    const pending = connect("vision");
    invoke("set", "autoListen", same);
    invoke("set", "shareControls", true);
    invoke("set", "reviewMode", "never");
    checks[0].resolve();
    await pending;
    const saved = writes.at(-1);
    assert.equal(saved.autoListen, same);
    assert.equal(saved.shareControls, same);
    assert.equal(saved.reviewMode, "never");
  }
});

test("a superseded check cannot save or report an error while its replacement is pending", async () => {
  for (const outcome of ["resolve", "reject"]) {
    const { checks, writes, connect } = session();
    const first = connect("first");
    const second = connect("second");
    checks[0][outcome](Error("old error"));
    assert.equal(await first, null);
    checks[1].reject(Error("new error"));
    await assert.rejects(second, /new error/);
    assert.deepEqual(writes, []);
  }
});

test("forgetting a key or selecting a local model cancels an earlier check", async () => {
  for (const forget of [true, false]) {
    const { checks, writes, invoke, connect } = session({
      provider: "openai",
      secret: Buffer.from("synthetic").toString("base64"),
    });
    const pending = connect("replacement");
    if (forget) await invoke("forgetKey");
    else await invoke("connect", { connection: "here", model: "qwen3-vl-2b" });
    checks[0].resolve();
    await pending;
    assert.equal(writes.length, 1);
    if (forget) assert.equal(writes[0].secret, undefined);
    else assert.equal(writes[0].provider, "here");
  }
});
