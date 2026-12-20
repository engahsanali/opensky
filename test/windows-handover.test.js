const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { createRequire } = require("node:module");
const { compileFunction } = require("node:vm");
const { EventEmitter } = require("node:events");
const guard = require("../app/input-guard");
const visibility = require("../app/visibility");
const { Subscription } = require("../app/codex");
const { windowsApps, openWindowsApp } = require("../app/windows-apps");

// Run the real request, review and input code on a simulated Windows desktop.
// Time only passes while Opensky waits, so every race here happens every time.
const [ENTER, SHIFT, CTRL, A, N] = [13, 16, 17, 65, 78];
function desktop(t, { locale = "en", gap = 8 } = {}) {
  const state = {
    now: 0,
    gap, // How long Windows names no window while another one takes over.
    front: "bar",
    barFocused: true,
    down: new Set(),
    strokes: 0,
    clicks: 0, // How often the person pressed a mouse button.
    frame: 1,
    sent: [],
    opened: [],
    ended: [],
    marks: [],
  };
  const events = [];
  // Something that happens on the desktop, `ms` from now.
  state.later = (ms, run) => {
    events.push({ at: state.now + ms, run });
    events.sort((a, b) => a.at - b.at);
  };
  const pass = async (ms = 0) => {
    const until = state.now + ms;
    while (events[0]?.at <= until) {
      const { at, run } = events.shift();
      state.now = Math.max(state.now, at);
      run();
    }
    state.now = Math.max(state.now, until);
  };
  t.mock.method(performance, "now", () => state.now);
  // Windows names no window until the new one has taken the keyboard, except
  // for the taskbar, which has it for a moment in between.
  state.switchTo = (window) => {
    state.front = null;
    state.barFocused = false;
    const turn = (state.turn = {});
    const passes = (window, ms) =>
      state.later(ms, () => {
        if (state.turn === turn) state.front = window;
      });
    if (state.gap < Infinity) {
      passes("taskbar", state.gap / 3);
      passes(null, (state.gap * 2) / 3);
    }
    state.later(state.gap, () => {
      if (state.turn === turn) state.front = window;
    });
    return 1;
  };
  const held = guard.windowsKeyboard((key) =>
    state.down.has(key) ? -32768 : 0,
  );
  const time = { delay: pass, now: () => state.now };
  const driver = {
    active: () => state.front,
    passing: (window) => window === "taskbar",
    // A press that brought another window to the front shows only while it's down.
    clicks: () => {
      if (state.down.has(1) && !state.counted) state.clicks++;
      state.counted = state.down.has(1);
      return state.clicks;
    },
    strokes: () => state.strokes,
    focus: (window) => state.switchTo(state.lands ?? window),
    typing: () => guard.windowsTyping(held),
    beginInput: held.begin,
    pressing: () => [1, 2, 4].some((button) => held(button) < 0),
    enterHeld: () => held(ENTER) < 0,
    heldKeys: () => [...guard.windowsKeys(held)],
    waitForEnterRelease: (options) =>
      guard.waitForEnterRelease(held, { ...time, ...options }),
    waitForApprovalRelease: (options) =>
      guard.waitForApprovalRelease(held, { ...time, ...options }),
    press: (key) => state.sent.push([state.front, key]),
    type: (text) => {
      state.sent.push([state.front, text]);
      state.onType?.(text);
    },
    move() {},
    click: () => {
      state.sent.push(["click"]);
      state.clicks++; // Windows counts Opensky's own presses too.
      state.onClick?.();
    },
  };
  const bar = {
    isDestroyed: () => false,
    isFocused: () => state.barFocused,
    isVisible: () => true,
    blur() {
      // Windows can leave the bar focused after this.
      if (!state.stubborn) state.switchTo("next");
    },
    hide: () => state.switchTo("next"),
    showInactive() {},
    webContents: {
      send(_, name, data) {
        if (name === "end") state.ended.push({ ...data.notice, ...data });
      },
    },
  };
  const ipcMain = new EventEmitter();
  ipcMain.handle = (name, handler) => {
    if (name === "voice")
      state.startVoice = () => handler({ sender: bar.webContents });
  };
  const bounds = { x: 0, y: 0, width: 1000, height: 1000 };
  const mocks = {
    electron: {
      app: { requestSingleInstanceLock: () => false, quit() {}, on() {} },
      shell: { openExternal: async (url) => state.opened.push(url) },
      ipcMain,
      globalShortcut: {
        register() {},
        unregister() {},
        isRegistered: () => false,
      },
      screen: {
        getPrimaryDisplay: () => ({ id: 1, bounds }),
        getAllDisplays: () => state.displays ?? [{ id: 1, bounds }],
        getCursorScreenPoint: () => ({ x: 500, y: 500 }),
        dipToScreenPoint: (point) => point,
        dipToScreenRect: (_, rect) => rect,
      },
    },
    // Nothing really opens.
    "node:child_process": {
      ...require("node:child_process"),
      spawn() {
        const child = new EventEmitter();
        child.unref = () => {};
        queueMicrotask(() => child.emit("spawn"));
        return child;
      },
    },
    "./local-vision": class {
      constructor(_, callbacks) {
        if (!state.clients) return new (load("./local-vision"))(_, callbacks);
        Object.assign(this, callbacks);
        state.clients.push(this);
        this.blocks = 0;
      }
      audio() {
        this.blocks++;
      }
      voiceReady() {
        return state.ready;
      }
      close() {
        this.closed = true;
      }
    },
    "./native": driver,
    "./windows-apps": {
      windowsApps,
      // Exercise the installed-app launcher without touching the real disk.
      openWindowsApp: (name) =>
        openWindowsApp(name, {
          env: { LOCALAPPDATA: "D:\\Profile" },
          exists: (file) =>
            file === "D:\\Profile\\Google\\Chrome\\Application\\chrome.exe",
          installed: () => false,
          run: mocks["node:child_process"].spawn,
        }),
    },
    "./visibility": {
      ...visibility,
      letGo: (...args) => visibility.letGo(...args, "win32"),
    },
    "./updates": { Updates: class {} },
    "./codex": {
      Subscription: class {
        async ask(text) {
          state.question = text;
        }
      },
    },
    "./controls/platform": {
      platformAccess: () => ({
        close() {},
        run: async (op, args) => state[op]?.(args) ?? null,
      }),
    },
    "./controls/front": {
      ...require("../app/controls/front"),
      frontApp: () =>
        state.front && {
          id: state.app ?? state.front,
          name: state.front,
        },
    },
    "./controls/review": {
      reviewing: () => !!state.review,
      patchMatches: (a, b) => a === b,
      async approve(proposal, __, { onShortcut }) {
        state.proposal = proposal;
        state.asked = true;
        if (state.answer === "keys") onShortcut();
        state.onAnswer?.();
        return true;
      },
    },
    "node:timers/promises": { setTimeout: pass },
  };
  const filename = require.resolve("../app/main");
  const load = createRequire(filename);
  const boot = compileFunction(
    readFileSync(filename, "utf8") +
      `\nconfig = { provider: "google", reviewMode: "all" };
      bar = state.bar;
      locale = state.locale;
      previous = "editor";
      visibility = { park: () => false, restore() {} };
      overlay = { isDestroyed: () => false, isVisible: () => true, hide() {},
        setBounds() {}, showInactive() {}, setContentProtection() {},
        webContents: { send: (_, mark) => mark && state.marks.push(mark.text) } };
      guard.read = async () => String(state.frame);
      guard.delay = delay;
      live = { rate: 16000, interrupt: cancel, close() {},
        async ask(text) { state.question = text; arm(); } };
      return {
        run, act, stop, arm, finish, rested, choose,
        workOn(id) {
          workScreen.choose(id);
          guard.access.focus = async () => state.focused?.();
        },
        runDisconnected(text) {
          live = null;
          config.provider = "chatgpt";
          return run(text);
        },
        // The AI gets a picture first.
        async look() {
          const frame = await guard.read();
          guard.saw(frame, guard.hands());
          await guard.observe(frame);
        },
        continuous() {
          state.clients = [];
          config.provider = "ollama";
          live = null;
          answer = { audio: () => state.answered = true };
          return startListening(epoch, false);
        },
        audio: bytes => ipcMain.emit("audio", {}, bytes),
        listen: (automatic = false) => startListening(epoch, automatic),
        chatVoice(client) {
          config.provider = "chatgpt";
          Object.assign(live, client);
          return state.startVoice();
        },
        localVoice() {
          live = null;
          config.provider = "here";
          visibility = new Visibility(bar);
          return connect();
        },
        barFocused: () => barFocused(),
        barTyped: (input) => barTyped(input),
        set busy(value) { busy = value; },
        get voice() { return voice; },
      };`,
    [
      "require",
      "process",
      "state",
      "setTimeout",
      "setInterval",
      "clearInterval",
    ],
    { filename },
  );
  const api = boot(
    (name) => mocks[name] ?? load(name),
    { platform: "win32", env: {}, argv: [] },
    Object.assign(state, { bar, locale }),
    () => {},
    (tick, ms) => {
      const timer = {};
      // The slow ones only run when a test says so.
      if (ms > 10) state.tick = tick;
      else
        (function next() {
          state.later(ms, () => timer.over || (tick(), next()));
        })();
      return timer;
    },
    (timer) => timer && (timer.over = true),
  );
  return Object.assign(state, { driver, api, pass });
}
// Press Enter in the bar and hold it as long as people do.
function submit(desk, text, { hold = 90, keys = [ENTER] } = {}) {
  for (const key of keys) desk.down.add(key);
  desk.later(hold, () => desk.down.delete(ENTER));
  return desk.api.run(text);
}
const ends = (desk) => desk.ended.map(({ kind }) => kind);

test("a paused local lookup cannot start a new AI request", async (t) => {
  const text = "point to Save";
  for (const pause of [false, true]) {
    const desk = desktop(t);
    desk.snapshot = async () => {
      if (pause) desk.barFocused = true;
      await desk.tick();
      return null;
    };
    await desk.api.runDisconnected(text);
    assert.deepEqual(ends(desk), pause ? ["paused"] : []);
    assert.equal(desk.question, pause ? undefined : text);
  }
});

for (const [name, key] of [
  ["Hangul", 0x15],
  ["Play/Pause", 0xb3],
]) {
  test(`a latched ${name} key allows a typed request, a fresh press pauses it`, async (t) => {
    const desk = desktop(t);
    desk.down.add(key);
    const question = "Describe this window. Do not click or type.";
    await submit(desk, question);
    assert.deepEqual(desk.ended, []);
    assert.equal(desk.question, question);
    await desk.tick();
    desk.down.delete(key);
    await desk.tick();
    assert.deepEqual(desk.ended, []);
    desk.down.add(key);
    await desk.tick();
    assert.deepEqual(ends(desk), ["paused"]);
    assert.deepEqual(desk.sent, []);
  });

  test(`a latched ${name} key does not hide typing during voice requests`, async (t) => {
    for (const pressed of [A, SHIFT, 27]) {
      const desk = desktop(t);
      desk.down.add(key);
      await desk.api.listen();
      await desk.pass(50);
      desk.api.arm();
      await desk.tick();
      assert.deepEqual(desk.ended, []);
      desk.down.add(pressed);
      await desk.tick();
      assert.deepEqual(ends(desk), ["paused"]);
      assert.deepEqual(desk.sent, []);
    }
  });
}

for (const gap of [0, 8, 60, 250])
  test(`a typed command survives ${gap} ms without a foreground window`, async (t) => {
    const desk = desktop(t, { gap });
    await submit(desk, "label test");
    assert.deepEqual(ends(desk), ["done"]);
    assert.deepEqual(desk.marks, ["test"]);
    const keys = desktop(t, { gap });
    await submit(keys, "zoom in");
    assert.deepEqual(ends(keys), ["done"]);
    assert.deepEqual(keys.sent, [["editor", "primary+="]]);
  });

test("a key command sent with the arrow waits for its window too", async (t) => {
  const desk = desktop(t, { gap: 60 });
  await desk.api.run("zoom in");
  assert.deepEqual(ends(desk), ["done"]);
  assert.deepEqual(desk.sent, [["editor", "primary+="]]);
  // Any other window than the one people came from still stops it.
  const other = desktop(t, { gap: 60 });
  other.lands = "chat";
  await other.api.run("zoom in");
  assert.equal(other.ended.length, 1);
  assert.notEqual(other.ended[0].kind, "done");
  assert.deepEqual(other.sent, []);
});

test("a bar that Windows won’t let go of still hands over", async (t) => {
  const desk = desktop(t);
  desk.stubborn = true;
  desk.driver.focus = () => {
    if (!desk.barFocused) return desk.switchTo("editor");
    return 0;
  };
  await submit(desk, "zoom in");
  assert.deepEqual(desk.sent, [["editor", "primary+="]]);
});

// What really is a takeover, during the moment without a window and after it.
for (const [name, happen] of Object.entries({
  "another window": (desk) => desk.switchTo("chat"),
  "another key": (desk) => desk.down.add(A),
  "a mouse button": (desk) => desk.down.add(1),
  "opening the bar": (desk) => {
    desk.turn = null;
    desk.front = "bar";
    desk.barFocused = true;
  },
  Stop: (desk) => desk.api.stop(),
}))
  for (const [at, hold] of [
    [4, 90],
    [30, 90],
    [60, 20], // Enter is up already, but no window has arrived.
  ])
    test(`${name} after ${at} ms stops a typed command`, async (t) => {
      const desk = desktop(t, { gap: hold === 20 ? 200 : 20 });
      desk.later(at, () => happen(desk));
      await submit(desk, "zoom in", { hold });
      assert.deepEqual(desk.sent, []);
      assert(!ends(desk).includes("done"));
      assert.equal(desk.ended.length, name === "Stop" ? 0 : 1);
    });

test("the taskbar only gets keys that were meant for it", async (t) => {
  // It keeps the keyboard, such as after the last window closed.
  const stays = desktop(t);
  stays.lands = "taskbar";
  await submit(stays, "zoom in");
  assert.deepEqual(stays.sent, []);
  assert.equal(stays.ended.length, 1);
  // People really were there. Then nobody has to wait for another window.
  const meant = working(t);
  meant.front = "taskbar";
  await meant.api.act([type], true);
  assert.deepEqual(
    meant.sent.map(([window]) => window).join(),
    "taskbar,taskbar",
  );
  assert(meant.now < 900, "waited " + meant.now + " ms");
});

test("a window that never arrives stops a typed command in time", async (t) => {
  const desk = desktop(t, { gap: Infinity });
  await submit(desk, "zoom in");
  assert.deepEqual(desk.sent, []);
  assert.equal(desk.ended[0].title, "Paused");
  assert(desk.now <= 1000, "waited " + desk.now + " ms");
});

test("the last letter may still be lifting when Enter is pressed", async (t) => {
  const desk = desktop(t);
  desk.later(40, () => desk.down.delete(N));
  await submit(desk, "zoom in", { keys: [N, ENTER] });
  assert.deepEqual(desk.sent, [["editor", "primary+="]]);
  // Pressing it again, or never letting go, isn't.
  const again = desktop(t);
  again.later(40, () => again.down.delete(N));
  again.later(60, () => again.down.add(N));
  await submit(again, "zoom in", { keys: [N, ENTER] });
  const stuck = desktop(t);
  await submit(stuck, "zoom in", { keys: [N, ENTER] });
  assert.deepEqual([...again.sent, ...stuck.sent], []);
});

const type = { action: "type", text: "hi" };
const press = { action: "press", text: "enter" };
const click = { action: "click", x: 500, y: 500 };
// A request whose answer arrives long after the bar let go of the keyboard.
function working(t, options) {
  const desk = desktop(t, options);
  desk.front = "editor";
  desk.barFocused = false;
  return desk;
}

// A video editor fills the display to the left. Someone is typing in the
// foreground app on the right. No real pointer, keyboard or display is used.
function twoScreens(t) {
  const desk = working(t);
  const bounds = { x: 0, y: 0, width: 1000, height: 1000 };
  desk.displays = [
    { id: 1, bounds },
    { id: 2, bounds: { ...bounds, x: -1000 } },
  ];
  desk.focused = () => ({
    window: "notes",
    frame: bounds,
    field: { ...bounds, id: "draft" },
  });
  desk.front = "notes";
  desk.api.workOn(2);
  desk.snapshot = ({ at } = {}) => {
    desk.anchor = at;
    return {
      window: "video",
      controls: [
        {
          role: "button",
          id: "play",
          name: "Play",
          x: -550,
          y: 450,
          width: 100,
          height: 100,
        },
      ],
    };
  };
  desk.pressed = [];
  desk.press = (target) => {
    desk.pressed.push(target);
    desk.frame++;
    return true;
  };
  desk.driver.move = () => assert.fail("must not borrow the mouse");
  return desk;
}

test("voice can press a verified button while I type on the other screen", async (t) => {
  const desk = twoScreens(t);
  await desk.api.listen();
  await desk.api.look();
  desk.down.add(A);
  desk.api.arm();
  await desk.tick();
  assert.deepEqual(ends(desk), []);
  await desk.api.act([click]);
  assert.deepEqual(desk.anchor, { x: -500, y: 500 });
  assert.equal(desk.proposal.item.name, "Play");
  assert.ok(!desk.proposal.app, "the app I am typing in is not the editor");
  assert.equal(desk.pressed.length, 1);
  assert.equal(desk.pressed[0].window, "video");
  assert.deepEqual(desk.pressed[0].at, desk.anchor);
  assert.equal(desk.front, "notes");
  assert.deepEqual(desk.sent, []);
});

test("voice can answer and press a button in another visible app on a single screen", async (t) => {
  const desk = twoScreens(t);
  desk.api.workOn(1);
  desk.displays.pop();
  desk.focused = () => ({
    window: "notes",
    frame: { x: 0, y: 0, width: 350, height: 800 },
  });
  desk.snapshot = ({ at } = {}) =>
    at
      ? {
          window: "video",
          controls: [
            {
              role: "button",
              id: "play",
              name: "Play",
              x: 450,
              y: 450,
              width: 100,
              height: 100,
            },
          ],
        }
      : { window: "notes", controls: [] };
  await desk.api.listen();
  await desk.api.look();
  desk.down.add(A);
  desk.api.arm();
  await desk.tick();
  assert.deepEqual(ends(desk), []);
  await desk.api.act([{ action: "wait" }, click]);
  assert.equal(desk.pressed.length, 1);
  assert.equal(desk.pressed[0].window, "video");
  assert.deepEqual(desk.pressed[0].at, { x: 500, y: 500 });
  // A later picture in this turn must keep looking at the editor.
  let stayed;
  desk.snapshot = ({ at }) => {
    stayed = at;
    return { window: "replacement", controls: [] };
  };
  await desk.api.look();
  await assert.rejects(desk.api.act([click]), /Paused/);
  assert.deepEqual(stayed, { x: 500, y: 500 });
  assert.equal(desk.pressed.length, 1);
  // Lifting a key momentarily does not free up the keyboard for the model.
  desk.down.delete(A);
  await assert.rejects(desk.api.act([type]), /Paused/);
  assert.deepEqual(desk.sent, []);
});

test("a voice request never clicks where I am typing or launches an app between keystrokes", async (t) => {
  const desk = twoScreens(t);
  desk.api.workOn(1);
  desk.displays.pop();
  desk.snapshot = () => ({ window: "notes", controls: [] });
  await desk.api.listen();
  await desk.api.look();
  desk.down.add(A);
  desk.api.arm();
  await desk.tick();
  desk.down.delete(A);
  await assert.rejects(desk.api.act([click]), /Paused/);
  await assert.rejects(
    desk.api.act([{ action: "open", text: "notes" }]),
    /Paused/,
  );
  assert.deepEqual([...desk.pressed, ...desk.sent, ...desk.opened], []);
});

test("off-screen keys, unknown buttons and pointer fallbacks never reach my app", async (t) => {
  for (const step of [
    type,
    press,
    click,
    { ...click, x: 900 },
    { action: "scroll", dy: 100 },
    { action: "open", text: "notes" },
  ]) {
    const desk = twoScreens(t);
    desk.press = () => "unsent";
    await desk.api.look();
    await assert.rejects(desk.api.act([step]), /Paused/);
    assert.deepEqual([...desk.sent, ...desk.opened], []);
  }
});

test("a brief keystroke between voice checks reserves the keyboard until the next request", async (t) => {
  const desk = twoScreens(t);
  desk.api.workOn(1);
  desk.displays.pop();
  await desk.api.listen();
  desk.api.arm();
  desk.strokes++;
  await assert.rejects(desk.api.act([press], true), /Paused/);
  assert.deepEqual(desk.sent, []);
  desk.api.finish("Done");
  desk.api.arm();
  await desk.api.act([press], true);
  assert.deepEqual(desk.sent, [["notes", "enter"]]);
});

test("a foreground click uses the chosen screen, even with a negative origin", async (t) => {
  const desk = twoScreens(t);
  desk.focused = () => ({ window: "video", frame: desk.displays[1].bounds });
  desk.driver.move = () => {};
  desk.driver.click = (point) => desk.sent.push(point);
  await desk.api.act([click], true);
  assert.deepEqual(desk.sent, [{ x: -500, y: 500 }]);
});

test("a window spanning both screens cannot receive a shortcut", async (t) => {
  const desk = twoScreens(t);
  desk.focused = () => ({
    window: "ambiguous",
    frame: { x: -300, y: 40, width: 800, height: 700 },
  });
  await assert.rejects(desk.api.act([press], true), /Paused/);
  assert.deepEqual(desk.sent, []);
});

test("Stop, returning to the editor or losing the screen during review cancels background input", async (t) => {
  for (const change of ["stop", "focus", "remove"]) {
    const desk = twoScreens(t);
    await desk.api.look();
    desk.onAnswer = () => {
      if (change === "stop") desk.api.stop();
      if (change === "focus")
        desk.focused = () => ({
          window: "video",
          frame: desk.displays[1].bounds,
        });
      if (change === "remove") desk.displays.pop();
    };
    await assert.rejects(desk.api.act([click]));
    assert.ok(desk.asked);
    assert.deepEqual([...desk.pressed, ...desk.sent], []);
  }
});
const chord = (desk) => {
  for (const key of [CTRL, 0xa2, SHIFT, 0xa0, ENTER]) desk.down.add(key);
  desk.later(120, () => desk.down.delete(ENTER));
  desk.later(140, () => desk.down.clear());
};
for (const answer of ["click", "keys"]) {
  // The gap can open as the question closes, or right before Opensky looks.
  for (const at of [0, 80, 130, 220])
    test(`allowing with ${answer} isn’t a takeover when no window is named at ${at} ms`, async (t) => {
      for (const step of [type, press, click]) {
        const desk = working(t);
        desk.answer = answer;
        desk.onAnswer = () => {
          if (answer === "keys") chord(desk);
          if (at) desk.later(at, () => desk.switchTo("editor"));
          else desk.switchTo("editor");
        };
        await desk.api.act([step]);
        assert(desk.asked);
        if (step === click) assert.deepEqual(desk.sent, [["click"]]);
        else {
          assert(desk.sent.every(([window]) => window === "editor"));
          assert.equal(desk.sent.map(([, text]) => text).join(""), step.text);
        }
      }
    });
  test(`keys allowed with ${answer} only go to the window from before the question`, async (t) => {
    for (const step of [type, press])
      for (const change of [
        (desk) => (desk.front = "chat"),
        (desk) => desk.switchTo("chat"),
        (desk) => ((desk.gap = Infinity), desk.switchTo("editor")),
        (desk) =>
          desk.later(answer === "keys" ? 110 : 40, () => desk.switchTo("chat")),
        (desk) =>
          desk.later(answer === "keys" ? 180 : 40, () => desk.down.add(A)),
        (desk) => (
          desk.switchTo("editor"),
          desk.later(4, () => (desk.barFocused = true))
        ),
        (desk) => (desk.switchTo("editor"), desk.later(4, desk.api.stop)),
      ]) {
        const desk = working(t);
        desk.answer = answer;
        desk.onAnswer = () => {
          if (answer === "keys") chord(desk);
          change(desk);
        };
        await assert.rejects(desk.api.act([step]));
        assert.deepEqual(desk.sent, []);
        assert(desk.now < 1500, "waited " + desk.now + " ms");
      }
  });
}

test("typing carries on after a moment without a window, and never elsewhere", async (t) => {
  for (const [next, text] of [
    ["editor", "hi"],
    ["chat", "h"],
  ]) {
    const desk = working(t);
    // Longer than the pause between two letters.
    desk.gap = 30;
    desk.onType = (letter) => letter === "h" && desk.switchTo(next);
    const result = desk.api.act([type]);
    if (next === "editor") await result;
    else await assert.rejects(result, /target changed/);
    assert.deepEqual(
      desk.sent,
      [...text].map((letter) => ["editor", letter]),
    );
  }
});

test("a click while Windows names no window stops a key press too", async (t) => {
  for (const step of [press, type]) {
    const desk = working(t);
    // Right after the last picture, the window is away for a moment and comes
    // back. The person clicks meanwhile.
    let reads = 0;
    Object.defineProperty(desk, "frame", {
      get() {
        if (++reads === 2) {
          desk.switchTo("editor");
          desk.later(2, () => desk.clicks++);
        }
        return 1;
      },
    });
    await assert.rejects(desk.api.act([step]), /took control/);
    assert.deepEqual(desk.sent, []);
  }
});

test("opening Settings from the menu ends listening first", async (t) => {
  const desk = desktop(t);
  Object.assign(desk.bar, { show() {}, focus() {} });
  await desk.api.listen();
  assert.equal(desk.api.voice, true);
  // Or the first sound would give the keyboard to another app, while somebody
  // is about to type a key into Settings.
  desk.api.choose("settings");
  assert.equal(desk.api.voice, false);
});

test("a sentence never follows the person into another window or box", async (t) => {
  const go = async (change) => {
    const desk = working(t);
    change(desk);
    await desk.api.act([click, type, press]).catch(() => {});
    return desk.sent;
  };
  const chooses = (desk, window) => {
    desk.clicks++;
    desk.front = window;
    desk.frame++;
  };
  // Nobody touches anything. Opensky's own click doesn't count.
  const alone = await go((desk) => {
    desk.onClick = desk.onType = () => void desk.frame++;
  });
  assert.equal(alone.length, 4);
  // Another window, or another box in the same one, right after the click.
  for (const window of ["chat", "editor"])
    for (const ms of [5, 60, 150])
      assert.deepEqual(
        await go((desk) => {
          desk.onClick = () => desk.later(ms, () => chooses(desk, window));
        }),
        [["click"]],
      );
  // A shortcut, such as the one for the next chat.
  for (const ms of [5, 60, 150])
    assert.deepEqual(
      await go((desk) => {
        desk.onClick = () =>
          desk.later(ms, () => {
            desk.strokes++;
            desk.frame++;
          });
      }),
      [["click"]],
    );
  // A quick press, which Windows forgets as the other window comes forward.
  assert.deepEqual(
    await go((desk) => {
      desk.onClick = () => {
        desk.later(40, () => desk.down.add(1));
        desk.later(41, () => desk.switchTo("chat"));
        desk.later(70, () => desk.down.delete(1));
      };
    }),
    [["click"]],
  );
  // And in the middle of the sentence.
  assert.deepEqual(
    await go((desk) => {
      desk.onClick = () => desk.frame++;
      desk.onType = (letter) => letter === "h" && chooses(desk, "editor");
    }),
    [["click"], ["editor", "h"]],
  );
});

test("the first picture waits until the window has drawn its ring again", async (t) => {
  const desk = desktop(t);
  // Nobody waits if the bar didn't have the keyboard.
  await desk.api.rested();
  assert.equal(desk.now, 0);
  await submit(desk, "label test");
  await desk.api.rested();
  assert(desk.now >= 250 && desk.now < 300, "waited " + desk.now + " ms");
  await desk.api.rested();
  assert(desk.now < 300);
});

test("opening the bar during a wait prevents the next app launch", async (t) => {
  for (const pause of [false, true]) {
    const desk = working(t);
    if (pause) desk.later(200, () => (desk.barFocused = true));
    const pending = desk.api.act([
      { action: "wait" },
      { action: "open", text: "spotify" },
    ]);
    if (pause) await assert.rejects(pending, /You took control/);
    else await pending;
    assert.deepEqual(desk.opened, pause ? [] : ["spotify:"]);
  }
});

test("text for an app waits for its new window, not the one that's open", async (t) => {
  // Another document is in front, and a clock moves. Windows opens a new one.
  const desk = working(t);
  desk.app = "notepad.exe";
  desk.later(300, () => desk.frame++);
  desk.later(1500, () => {
    desk.switchTo("new note");
    desk.frame++;
  });
  await desk.api.look();
  await desk.api.act([{ action: "open", text: "notes" }, type]);
  assert.deepEqual(desk.sent, [
    ["new note", "h"],
    ["new note", "i"],
  ]);
  // This one comes back with the window it had.
  const music = working(t);
  music.app = "Spotify.exe";
  music.later(300, () => music.frame++);
  await music.api.look();
  await music.api.act([{ action: "open", text: "spotify" }, type]);
  assert.equal(music.sent.length, 2);
  assert(music.now < 1500, "waited " + music.now + " ms");
});

for (const [name, exe] of [
  ["notes", "Notepad.exe"],
  ["chrome", "Chrome.exe"],
]) {
  test(
    "opening " +
      name +
      " holds text back from an unrelated window that appeared first",
    async (t) => {
      for (const arrives of [false, true]) {
        const desk = working(t);
        desk.later(300, () => {
          desk.switchTo("another window");
          desk.app = "other.exe";
          desk.frame++;
        });
        if (arrives)
          desk.later(1400, () => {
            desk.switchTo("destination");
            desk.app = exe;
            desk.frame++;
          });
        await desk.api.look();
        await desk.api.act([{ action: "open", text: name }, type]);
        assert.deepEqual(
          desk.sent,
          arrives
            ? [
                ["destination", "h"],
                ["destination", "i"],
              ]
            : [],
        );
      }
    },
  );
}

test("an app opened for typing must still be in front after a wait", async (t) => {
  const desk = working(t);
  desk.later(300, () => {
    desk.switchTo("note");
    desk.app = "notepad.exe";
    desk.frame++;
  });
  desk.later(750, () => {
    desk.switchTo("chat");
    desk.app = "chat.exe";
  });
  await desk.api.look();
  await assert.rejects(
    desk.api.act([{ action: "open", text: "notes" }, { action: "wait" }, type]),
    /target changed/,
  );
  assert.deepEqual(desk.sent, []);
});

test("held back text is explained as a pause, not as a click", async (t) => {
  const desk = working(t);
  desk.onClick = () => {
    desk.frame++;
    desk.later(60, () => desk.clicks++);
  };
  await desk.api.act([click, type]);
  desk.api.finish("All done");
  assert.equal(desk.ended[0].title, "Paused");
  assert.match(desk.ended[0].text, /target changed/);
  assert.equal(desk.ended[0].right.act, "carry");
});

async function spokenRequest(t) {
  const desk = desktop(t);
  let visible = true;
  desk.bar.isVisible = () => visible;
  desk.bar.hide = () => {
    visible = false;
  };
  desk.bar.showInactive = () => {
    visible = true;
  };
  const client = desk.api.localVoice();
  client.voiceReady = async () => {};
  await desk.startVoice();
  await desk.pass(50);
  const push = (blocks, loud = false) => {
    const pcm = Buffer.alloc(640, loud ? 20 : 0);
    for (let i = 0; i < blocks; i++) client.audio(pcm);
  };
  return { desk, client, push };
}

test("the bar leaves the picture before reviewing a spoken screenshot", async (t) => {
  const desk = desktop(t);
  const client = desk.api.localVoice();
  desk.front = "editor";
  desk.barFocused = false;
  let hidden = false;
  desk.bar.hide = () => {
    hidden = true;
  };
  desk.onAnswer = () => desk.api.stop();
  Object.defineProperty(desk, "frame", {
    get: () => (hidden ? "desktop" : "desktop with bar"),
  });
  const step = { action: "copy_region", x: 0, y: 0, w: 1000, h: 1000 };
  await assert.rejects(client.act([step], true), { name: "AbortError" });
  assert.ok(desk.asked);
  assert.equal(desk.proposal.frame, "desktop");
});

test("Stop while hiding the bar prevents screenshot capture", async (t) => {
  for (const spoken of [true, false]) {
    const desk = desktop(t);
    const client = desk.api.localVoice();
    desk.front = "editor";
    desk.barFocused = false;
    desk.bar.hide = () => desk.later(1, desk.api.stop);
    desk.bar.webContents.send = (_, name) => {
      if (name === "media") assert.fail("Unexpected capture");
    };
    const step = { action: "copy_region", x: 0, y: 0, w: 1000, h: 1000 };
    const source = spoken ? client : desk.api;
    await assert.rejects(source.act([step], true), /Cancelled/);
    assert.ok(!desk.asked);
  }
});

test("the bar and Stop stay visible while waiting for local speech recognition", async (t) => {
  const { desk, client, push } = await spokenRequest(t);
  const pending = Promise.withResolvers();
  client.speech.recognize = () => pending.promise;
  push(10, true);
  push(70);
  assert.equal(desk.api.voice, true);
  assert.ok(desk.bar.isVisible());
  desk.api.stop();
  pending.resolve("Scroll down");
  await new Promise(setImmediate);
  assert.equal(desk.api.voice, false);
  assert.deepEqual(desk.sent, []);
  assert.deepEqual(desk.ended, []);
});

test("new speech restores only a bar hidden by Opensky and leaves focus alone", async (t) => {
  for (const hiddenByUser of [false, true]) {
    const { desk, client, push } = await spokenRequest(t);
    if (hiddenByUser) desk.bar.hide();
    client.prepare();
    assert.equal(desk.bar.isVisible(), false);
    push(10, true);
    assert.equal(desk.bar.isVisible(), !hiddenByUser);
    assert.equal(desk.front, "editor");
    assert.equal(desk.bar.isFocused(), false);
    desk.api.stop();
  }
});

test("a ChatGPT model without audio offers Voice settings instead of silently resetting", async (t) => {
  for (const hasAudio of [false, true]) {
    const desk = desktop(t);
    const session = await desk.api.chatVoice({
      voiceReady: Subscription.prototype.voiceReady,
      ready: Promise.resolve(),
      hasAudio,
    });
    assert.equal(desk.api.voice, hasAudio);
    if (hasAudio) {
      assert.equal(session.capture, true);
      assert.deepEqual(desk.ended, []);
    } else {
      assert.equal(session, undefined);
      assert.deepEqual(ends(desk), ["notice"]);
      const [notice] = desk.ended;
      assert.match(notice.text, /turn speech into text/);
      assert.equal(notice.left.act, "dismiss");
      assert.equal(notice.right.act, "settings");
      assert.equal(notice.right.page, "voice");
    }
  }
});

test("a late ChatGPT voice startup error stays quiet after Stop", async (t) => {
  const desk = desktop(t);
  const pending = Promise.withResolvers();
  const session = desk.api.chatVoice({ voiceReady: () => pending.promise });
  desk.api.stop();
  pending.reject(Error("Sign in with ChatGPT in Opensky Settings."));
  assert.equal(await session, undefined);
  assert.equal(desk.api.voice, false);
  assert.deepEqual(desk.ended, []);
});

test("voice starts although Windows names no window right after the bar lets go", async (t) => {
  for (const [lands, starts] of [
    ["editor", true],
    ["chat", false],
    [null, false],
  ]) {
    const desk = desktop(t);
    desk.stubborn = true;
    desk.driver.focus = () => (desk.barFocused ? 0 : desk.switchTo(lands));
    // The shortcut that opened the bar may still be down. That's fine here.
    desk.down.add(CTRL);
    const session = await desk.api.listen();
    assert.equal(!!session, starts);
    assert.equal(desk.api.voice, starts);
    if (!starts) assert.match(desk.ended[0].text, /Click the window/);
  }
});

test("clicking the bar between two spoken requests isn’t a takeover", async (t) => {
  const desk = desktop(t);
  await desk.api.listen();
  await desk.pass(50);
  const focusBar = () => {
    desk.turn = null;
    desk.front = "bar";
    desk.barFocused = true;
    desk.api.barFocused();
  };
  focusBar();
  // They speak. The request starts, and the keyboard goes back first.
  desk.api.arm();
  await desk.pass(45);
  await desk.tick();
  assert.deepEqual(desk.ended, []);
  assert.equal(desk.front, "editor");
  // What they said may arrive before the window does.
  focusBar();
  desk.api.arm();
  await desk.api.act([{ action: "press", text: "primary+=" }], true);
  assert.deepEqual(desk.sent, [["editor", "primary+="]]);
  // Someone typing in the bar keeps the keyboard. Their letters must not go to
  // another app.
  focusBar();
  desk.api.barTyped({ type: "keyDown" });
  desk.api.arm();
  await desk.tick();
  assert.equal(desk.front, "bar");
  assert.deepEqual(ends(desk), ["paused"]);
  desk.ended.length = 0;
  // Opening the bar while Opensky works still pauses, also between steps.
  desk.api.busy = true;
  focusBar();
  desk.api.arm();
  await desk.tick();
  assert.deepEqual(ends(desk), ["paused"]);
});

test("refocusing the bar pauses this request only, unless the person types there", async (t) => {
  for (const editing of [false, true]) {
    const desk = desktop(t);
    await desk.api.listen();
    await desk.pass(50);
    desk.api.busy = true;
    desk.api.arm();
    desk.front = "bar";
    desk.barFocused = true;
    desk.api.barFocused();
    if (editing) desk.api.barTyped({ type: "keyDown" });
    await desk.tick();
    assert.deepEqual(ends(desk), ["paused"]);
    assert.equal(desk.front, "bar");
    desk.ended.length = 0;
    desk.api.arm();
    await desk.pass(50);
    await desk.tick();
    assert.deepEqual(ends(desk), editing ? ["paused"] : []);
    assert.equal(desk.front, editing ? "bar" : "editor");
    assert.deepEqual(desk.sent, []);
  }
});

test("a pause reads the same in every language", async (t) => {
  const { translate } = require("../app/i18n");
  for (const locale of ["zh-Hans", "zh-Hant", "ko"]) {
    const desk = working(t, { locale });
    desk.front = null;
    const error = await desk.api.act([press], true).catch((e) => e);
    desk.api.stop(error.message);
    const [notice] = desk.ended;
    // It's a pause with a way to carry on, not a failure.
    assert.equal(notice.title, translate(locale, "Paused"));
    assert.equal(notice.right.act, "carry");
    assert.doesNotMatch(notice.text, /target|Ask again/);
  }
});

test("continuous voice survives replies, misses and pauses and isolates review audio", async (t) => {
  const desk = desktop(t);
  await desk.api.continuous();
  const [client] = desk.clients;
  const block = Buffer.alloc(960, 12);
  client.status("Thinking…");
  desk.api.audio(block);
  assert.equal(client.blocks, 1);
  desk.review = true;
  desk.api.audio(block);
  assert.equal(desk.answered, true);
  assert.equal(client.blocks, 1);
  desk.review = false;
  client.done("First reply");
  client.missed();
  client.done("Paused · The target changed. Ask again.");
  assert.equal(desk.api.voice, true);
  assert.deepEqual(ends(desk), ["reply", "missed", "notice"]);
  desk.api.stop();
  desk.api.audio(block);
  assert.equal(desk.api.voice, false);
  assert.equal(client.blocks, 1);
});
test("fresh speech reconnects a failed client once and preserves onset until ready", async (t) => {
  const desk = desktop(t);
  await desk.api.continuous();
  const [first] = desk.clients;
  first.close();
  first.error("Disconnected. Try again.");
  assert.equal(desk.api.voice, true);
  const gate = Promise.withResolvers();
  desk.ready = gate.promise;
  for (let i = 0; i < 20; i++) desk.api.audio(Buffer.alloc(960));
  assert.equal(desk.clients.length, 1);
  for (let i = 0; i < 6; i++) desk.api.audio(Buffer.alloc(960, 12));
  const next = desk.clients[1];
  assert.equal(next.blocks, 0);
  gate.resolve();
  await new Promise(setImmediate);
  assert.ok(next.blocks >= 6);
  first.error("Check your API key.");
  first.done("Stale reply");
  assert.equal(desk.api.voice, true);
  assert.deepEqual(ends(desk), ["notice"]);
  next.done("Second reply");
  next.error("Needs more credits.");
  assert.equal(desk.api.voice, false);
});

test("Stop while reconnecting discards every pending block", async (t) => {
  const desk = desktop(t);
  await desk.api.continuous();
  desk.clients[0].error("Network timed out.");
  const gate = Promise.withResolvers();
  desk.ready = gate.promise;
  for (let i = 0; i < 5; i++) desk.api.audio(Buffer.alloc(960, 12));
  desk.api.stop();
  gate.resolve();
  await new Promise(setImmediate);
  assert.equal(desk.clients[1].blocks, 0);
  assert.equal(desk.api.voice, false);
});
test("a final local stop transcript ends listening before model submission", async (t) => {
  const desk = desktop(t);
  await desk.api.continuous();
  const client = desk.clients[0];
  assert.equal(client.workflow("Stop."), "Stopped");
  assert.equal(desk.api.voice, false);
});

test("a temporary provider outage during startup allows fresh speech", async (t) => {
  const desk = desktop(t);
  desk.ready = Promise.reject(Error("Connection timed out."));
  const session = await desk.api.continuous();
  assert.equal(session.rate, 24000);
  assert.equal(desk.api.voice, true);
  desk.ready = Promise.resolve();
  for (let i = 0; i < 5; i++) desk.api.audio(Buffer.alloc(960, 12));
  await new Promise(setImmediate);
  assert.equal(desk.clients[1].blocks, 5);
  desk.api.stop();
});
test("expired reconnect never submits a late or truncated command", async (t) => {
  const desk = desktop(t);
  await desk.api.continuous();
  desk.clients[0].error("Network timed out.");
  const gate = Promise.withResolvers();
  desk.ready = gate.promise;
  for (let i = 0; i < 120; i++) desk.api.audio(Buffer.alloc(960, 12));
  gate.resolve();
  await new Promise(setImmediate);
  assert.equal(desk.clients.length, 2);
  assert.equal(desk.clients[1].blocks, 0);
  assert.equal(desk.api.voice, true);
  desk.api.stop();
});

test("a transient rate limit keeps listening, invalid credentials end the session", async (t) => {
  const desk = desktop(t);
  await desk.api.continuous();
  desk.clients[0].error(
    "Rate limit or quota reached. Check your usage and try again.",
  );
  assert.equal(desk.api.voice, true);
  for (let i = 0; i < 5; i++) desk.api.audio(Buffer.alloc(960, 12));
  await new Promise(setImmediate);
  desk.clients[1].error("Check your API key.");
  assert.equal(desk.api.voice, false);
});
