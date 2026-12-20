const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const Module = require("node:module");

// Only the window events matter here, so Electron itself isn't needed.
const load = Module._load;
Module._load = function (name, ...rest) {
  return name === "electron" ? {} : load.call(this, name, ...rest);
};
const { whenDrawn } = require("../app/setup-window");
Module._load = load;

function renderSetup(prefs, invoke) {
  const { readFileSync } = require("node:fs");
  const { runInNewContext } = require("node:vm");
  const page = {
    append() {},
    replaceChildren() {},
    querySelector() {},
    classList: { toggle() {} },
    style: {},
  };
  const context = {
    sent: [],
    document: { getElementById: () => page },
    window: { addEventListener() {} },
    Sky: class {
      climb() {}
    },
    draw() {},
    tr: (s) => s,
    reason: (error) => error.message,
    words() {},
    round() {},
    h(tag, props, value) {
      if (tag.startsWith("h1.")) context.heading = value;
      if (tag === "button.link")
        return (context.link = { ...props, textContent: value });
      return {
        getBoundingClientRect() {},
        querySelector: () => ({}),
        firstChild: {},
        lastChild: {},
        style: {},
      };
    },
    btn(kind, textContent, onclick, props) {
      return (context.button = { textContent, onclick, ...props });
    },
    sky: {
      on(fn) {
        context.emit = fn;
      },
      send(...args) {
        context.sent.push(args);
      },
      invoke,
    },
  };
  const source = readFileSync(require.resolve("../app/setup.js"), "utf8");
  runInNewContext(source, context);
  context.emit("prefs", prefs);
  return context;
}

test("an older key check cannot clear the new key or advance setup", async () => {
  const checks = [];
  const prefs = { platform: "win32", onboarded: true };
  const page = renderSetup(prefs, (name) => {
    if (name !== "connect") return new Promise(() => {});
    const pending = Promise.withResolvers();
    checks.push(pending);
    return pending.promise;
  });
  const element = page.h;
  Object.assign(page, require("../app/ai"), {
    safe() {},
    choices() {},
    h(tag, ...args) {
      const node = element(tag, ...args);
      node.replaceChildren = () => {};
      if (tag === "input.field")
        page.field = Object.assign(node, { value: "" });
      return node;
    },
  });
  page.emit("go", "key");
  const submit = (key) => {
    page.field.value = key;
    page.field.oninput();
    assert.equal(page.button.disabled, false);
    return page.button.onclick();
  };
  const first = submit("sk-proj-synthetic-first");
  const second = submit("sk-proj-synthetic-second");
  checks[0].resolve(null);
  await first;
  assert.deepEqual(page.sent, [["step", "key"]]);
  assert.equal(page.field.value, "sk-proj-synthetic-second");
  assert.equal(page.button.disabled, true);
  checks[1].resolve(prefs);
  await second;
  assert.deepEqual(page.sent, [["step", "key"], ["close"]]);
  assert.equal(page.field.value, "");
});

test("both GNOME access rows remember a successful test only on this visit", async () => {
  let fail = false;
  const requests = [];
  const permissions = { input: "test", screen: "test" };
  const context = renderSetup(
    { platform: "linux", gnome: true, permissions },
    async (name, action) => {
      if (name !== "permissions") return new Promise(() => {});
      requests.push(action);
      if (fail) throw Error("Cancelled");
      return permissions;
    },
  );
  for (const row of ["ctl", "scr"]) {
    context.go("access");
    assert.equal(context.button.textContent, "Choose a screen");
    fail = true;
    await context.openAccess(row);
    assert.equal(context.button.textContent, "Continue for now");
    fail = false;
    await context.openAccess(row);
    assert.equal(context.heading, "You’re in control");
    assert.equal(context.button.textContent, "Continue");
    context.go("access", "later");
    assert.equal(context.button.textContent, "Continue for now");
  }
  assert.deepEqual(requests, ["input", "input", "screen", "screen"]);
});

const model = {
  memory: 16,
  storage: 10,
  needs: { memory: 8, storage: 3 },
  supported: true,
  done: 123,
  total: 256,
};

test("setup credits only completed model files and checks the remaining space", async () => {
  const { OnDevice, model } = require("../app/on-device");
  const [first] = model.files;
  const sizes = new Map();
  const device = new OnDevice({
    folder: "synthetic",
    server: { available: () => true },
    memory: 8 * 2 ** 30,
  });
  device.size = (name) => sizes.get(name) || 0;
  device.free = () => 1.9;
  const actions = [];
  const page = renderSetup({ platform: "win32" }, async (name, action) => {
    if (name !== "onDevice") return new Promise(() => {});
    actions.push(action);
    return device.state();
  });
  page.emit("go", "local");
  await new Promise(setImmediate);
  assert.equal(device.state().needs.storage, 3);
  assert.equal(page.button.textContent, "Check again");
  sizes.set(first.name + ".part", first.size);
  sizes.set(first.name, first.size - 1);
  await page.button.onclick();
  assert.equal(device.state().needs.storage, 3);
  assert.equal(page.button.textContent, "Check again");
  sizes.clear();
  sizes.set(first.name, first.size);
  device.free = () => 1.8;
  await page.button.onclick();
  assert.equal(device.state().needs.storage, 1.9);
  assert.equal(page.button.textContent, "Check again");
  device.free = () => 1.9;
  await page.button.onclick();
  assert.equal(page.button.textContent, "Resume");
  await page.button.onclick();
  assert.deepEqual(actions, ["check", "check", "check", "check", "download"]);
});

for (const states of [["checking"], ["getting"], ["getting", "checking"]])
  test("local setup continues during " + states.join(" then "), async () => {
    const requests = [];
    const prefs = { platform: "win32", onboarded: true };
    const page = renderSetup(prefs, async (name, action) => {
      if (name === "settings" || name === "setup") return new Promise(() => {});
      if (name === "onDevice") {
        requests.push(action);
        return { ...model, state: states[0] };
      }
      if (name === "connect") {
        requests.push([action.connection, action.model]);
        return prefs;
      }
    });
    page.emit("go", "local");
    await new Promise(setImmediate);
    for (const state of states.slice(1))
      page.emit("onDevice", { ...model, state });
    assert.equal(page.button.textContent, "Continue while it downloads");
    assert.equal(page.button.disabled, false);
    const clicked = page.button.onclick();
    // Verification can finish while setup saves the choice.
    page.emit("onDevice", { ...model, state: "ready" });
    assert.equal(page.button.disabled, true);
    await clicked;
    assert.deepEqual(requests, ["check", ["here", "qwen3-vl-2b"]]);
    assert.deepEqual(page.sent, [["step", "local"], ["close"]]);
  });

for (const phase of ["getting", "checking"])
  test(
    "Cancel during " + phase + " keeps the model for Resume without connecting",
    async () => {
      const actions = [];
      const cancel = Promise.withResolvers();
      const page = renderSetup({ platform: "win32" }, async (name, action) => {
        if (name === "settings" || name === "setup")
          return new Promise(() => {});
        assert.equal(name, "onDevice");
        actions.push(action);
        if (action === "cancel") return cancel.promise;
        return { ...model, state: phase };
      });
      page.emit("go", "local");
      await new Promise(setImmediate);
      assert.equal(page.link?.textContent, "Cancel");
      assert.equal(page.link.hidden, false);
      const cancelling = page.link.onclick();
      page.emit("onDevice", { ...model, state: "checking" });
      assert.ok(page.button.disabled);
      assert.ok(page.link.disabled);
      cancel.resolve({ ...model, state: "idle" });
      await cancelling;
      assert.ok(page.link.hidden);
      assert.equal(page.button.textContent, "Resume");
      assert.equal(page.button.disabled, false);
      await page.button.onclick();
      assert.deepEqual(actions, ["check", "cancel", "download"]);
      assert.equal(page.link.hidden, false);
      page.emit("onDevice", { ...model, state: "ready" });
      assert.ok(page.link.hidden);
      assert.equal(page.button.textContent, "Continue");
    },
  );

test("a failed local setup choice leaves Continue available for a retry", async () => {
  const prefs = { platform: "darwin", onboarded: true };
  let retry = false;
  const page = renderSetup(prefs, async (name) => {
    if (name === "onDevice") return { ...model, state: "checking" };
    if (name !== "connect") return new Promise(() => {});
    if (!retry) throw Error("Unavailable");
    return prefs;
  });
  page.emit("go", "local");
  await new Promise(setImmediate);
  await page.button.onclick();
  assert.equal(page.document.getElementById("sub").textContent, "Unavailable");
  assert.equal(page.button.disabled, false);
  assert.deepEqual(page.sent, [["step", "local"]]);
  retry = true;
  page.emit("onDevice", { ...model, state: "ready" });
  assert.equal(page.document.getElementById("sub").textContent, "Unavailable");
  await page.button.onclick();
  assert.deepEqual(page.sent.at(-1), ["close"]);
});

function fixture(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const win = Object.assign(new EventEmitter(), {
    webContents: new EventEmitter(),
    isDestroyed: () => false,
  });
  const state = { win, shown: 0 };
  whenDrawn(win, () => state.shown++);
  state.drawn = () => win.emit("ready-to-show");
  state.loaded = () => win.webContents.emit("did-finish-load");
  state.later = () => t.mock.timers.tick(5000);
  return state;
}

for (const [name, order] of [
  ["drawn before it loads", ["drawn", "loaded", "later"]],
  ["loaded before it is drawn", ["loaded", "drawn", "later"]],
  ["never drawn", ["loaded", "later"]],
  ["drawn after the fallback", ["loaded", "later", "drawn"]],
])
  test("a setup window " + name + " shows exactly once", (t) => {
    const state = fixture(t);
    for (const step of order) state[step]();
    assert.equal(state.shown, 1);
    assert.equal(state.win.webContents.listenerCount("did-finish-load"), 0);
  });

test("a setup window closed before the fallback stays closed", (t) => {
  const state = fixture(t);
  state.loaded();
  state.win.emit("closed");
  state.later();
  assert.equal(state.shown, 0);
});
