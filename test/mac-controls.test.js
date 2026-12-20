const test = require("node:test");
const assert = require("node:assert/strict");
const { createAdapter } = require("../app/controls/mac");
const { Access } = require("../app/controls/platform");
const { Guard } = require("../app/controls/guard");

// Synthetic Core Foundation and AX objects only. Never query the desktop.
function fixture(t, { numbers = true } = {}) {
  const point = (x, y) => ({ kind: 1, pair: [x, y] });
  const size = (w, h) => ({ kind: 2, pair: [w, h] });
  const pid = process.pid + 1;
  const win = {
    pid,
    AXRole: "AXWindow",
    AXTitle: "private window",
    AXPosition: point(-800, 0),
    AXSize: size(800, 600),
    AXChildren: [],
  };
  const app = { pid, AXFrontmost: true, AXHidden: false, AXFocusedWindow: win };
  const desktop = { AXFocusedApplication: app };
  const state = {
    trusted: true,
    app,
    win,
    desktop,
    performed: [],
    reads: [],
    hits: [],
  };
  function add(overrides = {}) {
    const el = {
      pid,
      AXRole: "AXButton",
      AXTitle: "Save",
      AXWindow: win,
      AXEnabled: true,
      AXPosition: point(-750 + 100 * win.AXChildren.length, 75.5),
      AXSize: size(80, 30),
      actions: ["AXPress"],
      ...overrides,
    };
    win.AXChildren.push(el);
    return el;
  }
  const button = add();
  const refs = new Map();
  function retain(ref) {
    refs.set(ref, (refs.get(ref) || 0) + 1);
    return ref;
  }
  function put(out, value) {
    if (value == null) return -25205;
    out[0] = retain(value);
    return 0;
  }
  const api = {
    AXUIElementCreateApplication: (owner) =>
      owner === pid ? retain(app) : null,
    CFGetTypeID: (ref) =>
      Array.isArray(ref) ? "array" : ref.kind ? "value" : typeof ref,
    AXUIElementGetTypeID: () => "object",
    CFArrayGetTypeID: () => "array",
    CFBooleanGetTypeID: () => "boolean",
    CFNumberGetTypeID: () => "number",
    CFNumberGetValue(ref, _, out) {
      out[0] = ref;
      return true;
    },
    CFStringGetTypeID: () => "string",
    AXValueGetTypeID: () => "value",
    CFBooleanGetValue: (flag) => flag.valueOf(),
    CFStringCreateWithCString: (_, name) => retain(name),
    CFStringGetLength: (text) => text.length,
    CFStringGetCString: (text, buf) => buf.write(text) > 0,
    CFArrayCreate: (_, keys) => retain(keys),
    CFArrayGetCount: (list) => list.length,
    CFArrayGetValueAtIndex: (list, i) => list[i],
    CFEqual: (a, b) => a === b,
    CFRetain: retain,
    CFRelease(ref) {
      const n = refs.get(ref);
      if (n === 1) refs.delete(ref);
      else refs.set(ref, n - 1);
    },
    AXValueGetValue(ref, kind, out) {
      if (ref.kind !== kind) return false;
      out.set(ref.pair);
      return true;
    },
    AXIsProcessTrusted: () => state.trusted,
    AXUIElementCreateSystemWide: () => retain(desktop),
    AXUIElementSetMessagingTimeout: (el, seconds) =>
      +(el === desktop || seconds > 0.04),
    AXUIElementGetPid(el, out) {
      out[0] = el.pid;
      return 0;
    },
    AXUIElementCopyAttributeValue(el, key, out) {
      state.onFocus?.();
      return put(out, el[key]);
    },
    AXUIElementCopyMultipleAttributeValues(el, keys, _, out) {
      state.reads.push({ el, keys });
      if (el.readError) return el.readError;
      return put(
        out,
        keys.map((key) => el[key]),
      );
    },
    AXUIElementCopyAttributeValues(el, key, start, limit, out) {
      return put(out, el[key]?.slice(start, start + limit));
    },
    AXUIElementCopyElementAtPosition(_, x, y, out) {
      state.hits.push([x, y]);
      if (x === -400 && y === 300) return put(out, state.middle);
      return put(
        out,
        state.overlay ||
          win.AXChildren.find((el) => {
            const [left, top] = el.AXPosition.pair,
              [width, height] = el.AXSize.pair;
            return left + width / 2 === x && top + height / 2 === y;
          }),
      );
    },
    AXUIElementCopyActionNames: (el, out) => put(out, el.actions),
    AXUIElementPerformAction(el, name) {
      state.performed.push([el, name]);
      return state.result || 0;
    },
  };
  const adapter = createAdapter({
    func(proto) {
      if (!numbers && proto.includes("CFNumber"))
        assert.fail("Unexpected numeric lookup");
      return api[proto.match(/(\w+)\(/)[1]];
    },
  });
  t.after(() => {
    adapter.dispose();
    assert.equal(refs.size, 0, "all copied and retained references released");
  });
  return Object.assign(state, adapter, { button, add });
}

function target(ax) {
  const { window, controls } = ax.snapshot();
  return { window, control: controls[0] };
}

test("macOS returns stable opaque IDs and absolute logical coordinates", (t) => {
  const ax = fixture(t);
  const first = target(ax);
  assert.deepEqual(target(ax), first);
  assert.deepEqual(first.control, {
    id: first.control.id,
    role: "button",
    name: "Save",
    x: -750,
    y: 75.5,
    width: 80,
    height: 30,
  });
  assert.doesNotMatch(JSON.stringify(first), /private window/);
  assert.deepEqual(ax.hits[0], [-710, 90.5]);
  assert.equal(ax.matches(first), true);
  assert.deepEqual(ax.performed, []);
  assert.equal(ax.press(first), true);
  assert.deepEqual(ax.performed, [[ax.button, "AXPress"]]);
  assert.equal(ax.press(first), false);
  assert.deepEqual(target(ax), first);
  ax.dispose();
  assert.equal(ax.press(first), false);
});

test("a visible Mac button on another screen stays bound to its window without focus", (t) => {
  const ax = fixture(t);
  const at = { x: -400, y: 300 };
  ax.app.AXFrontmost = false;
  ax.desktop.AXFocusedApplication = { pid: process.pid + 2 };
  ax.middle = { pid: ax.app.pid, AXWindow: ax.win };
  assert.equal(ax.snapshot(), null);
  const found = ax.snapshot({ at });
  assert.ok(found);
  const request = { window: found.window, control: found.controls[0], at };
  assert.equal(ax.matches(request), true);
  assert.equal(ax.press({ ...request, at: undefined }), false);
  for (const [object, key, changed] of [
    [ax, "middle", { ...ax.middle, AXWindow: { ...ax.win } }],
    [ax.win, "AXMinimized", true],
    [ax.app, "AXHidden", true],
    [ax.app, "AXFrontmost", true],
    [ax, "overlay", { ...ax.button }],
    [ax.button, "AXTitle", "Send"],
  ]) {
    const old = object[key];
    object[key] = changed;
    assert.equal(ax.press(request), false);
    object[key] = old;
  }
  assert.equal(ax.press({ ...request, signal: { aborted: true } }), false);
  assert.equal(ax.press(request), true);
  assert.equal(ax.press(request), false);
  assert.deepEqual(ax.performed, [[ax.button, "AXPress"]]);
});

test("macOS names the window buttons, which have no title of their own", (t) => {
  const ax = fixture(t);
  for (const AXSubrole of [
    "AXCloseButton",
    "AXMinimizeButton",
    "AXZoomButton",
    "AXFullScreenButton",
    "AXSortButton",
  ])
    ax.add({ AXTitle: undefined, AXSubrole });
  assert.deepEqual(
    ax.snapshot().controls.map((c) => c.name),
    ["Save", "Close", "Minimize", "Zoom", "Full screen"],
  );
});

test("macOS omits sensitive labels, fields, hidden and off-window controls", (t) => {
  const ax = fixture(t);
  const field = ax.add({
    AXRole: "AXTextField",
    AXValue: "private",
    AXChildren: [ax.button],
  });
  ax.add({ AXHidden: true });
  ax.add({ AXEnabled: false });
  ax.add({ AXTitle: "sk-private" });
  ax.add({ AXTitle: "Bearer abc" });
  ax.add({ AXWindow: { ...ax.win } });
  ax.add({ AXTitle: "Off screen", AXPosition: { kind: 1, pair: [1000, 0] } });
  assert.deepEqual(
    ax.snapshot().controls.map((c) => c.name),
    ["Save"],
  );
  for (const { el, keys } of ax.reads) {
    assert.ok(!keys.includes("AXValue"));
    if (el === field || el === ax.win) assert.ok(!keys.includes("AXTitle"));
  }
});

test("macOS rejects stale data, other windows, overlays and unsupported actions", (t) => {
  const ax = fixture(t);
  const request = target(ax);
  for (const key of Object.keys(request.control)) {
    const control = { ...request.control, [key]: "changed" };
    assert.equal(ax.press({ ...request, control }), false);
  }
  for (const [obj, key, value] of [
    [ax, "trusted", false],
    [ax.app, "pid", process.pid],
    [ax.app, "AXFrontmost", false],
    [ax.app, "AXHidden", true],
    [ax.app, "AXFocusedWindow", { ...ax.win }],
    [ax.win, "AXMinimized", true],
    [ax.button, "AXTitle", "Send"],
    [ax.button, "AXHidden", true],
    [ax.button, "AXEnabled", false],
    [ax.button, "AXRole", "AXLink"],
    [ax.button, "actions", []],
    [ax.button.AXPosition.pair, 0, -749],
    [ax.button.AXSize.pair, 1, 31],
    [ax, "overlay", { ...ax.button }],
  ]) {
    const old = obj[key];
    obj[key] = value;
    assert.equal(ax.matches(request), false, key);
    assert.equal(ax.press(request), false, key);
    obj[key] = old;
  }
  assert.deepEqual(ax.performed, []);
});

test("Mac buttons and boolean checkboxes work without numeric lookups", (t) => {
  const ax = fixture(t, { numbers: false });
  ax.add({ AXRole: "AXCheckBox", AXValue: false });
  const { window, controls } = ax.snapshot();
  assert.equal(controls[0].role, "button");
  assert.equal(controls[1].state, false);
  assert.equal(ax.matches({ window, control: controls[1] }), true);
});

test("Mac state checks stay on the same control and read only boolean choices", (t) => {
  const ax = fixture(t);
  const box = ax.add({ AXRole: "AXCheckBox", AXValue: 0 });
  ax.add({ AXRole: "AXRadioButton", AXValue: 1 });
  ax.add({ AXRole: "AXTab", AXSelected: true });
  ax.add({ AXRole: "AXMenuItem", AXExpanded: false });
  ax.add({ AXRole: "AXCheckBox", AXValue: 2 });
  ax.add({ AXRole: "AXSwitch", AXValue: "private" });
  const { window, controls } = ax.snapshot();
  assert.deepEqual(
    controls.map((c) => c.state),
    [undefined, false, true, true, false, undefined, undefined],
  );
  assert.doesNotMatch(JSON.stringify(controls), /private/);
  const original = { window, control: controls[1] };
  const checked = { window, control: { ...controls[1], state: true } };
  assert.equal(ax.matches(original), true);
  assert.equal(ax.matches(checked), false);
  box.AXValue = 1;
  assert.equal(ax.matches(original), false);
  assert.equal(ax.matches(checked), true);
  ax.win.AXChildren[1] = { ...box };
  assert.equal(ax.matches(checked), false);
  assert.deepEqual(ax.performed, []);
});

test("macOS distinguishes replacement controls and invalidates failed observations", (t) => {
  const ax = fixture(t);
  const first = target(ax);
  ax.win.AXChildren[0] = { ...ax.button };
  const next = target(ax);
  assert.equal(next.window, first.window);
  assert.notEqual(next.control.id, first.control.id);
  assert.equal(ax.press(first), false);
  assert.equal(ax.matches(next), true);
  ax.trusted = false;
  assert.equal(ax.snapshot(), null);
  ax.trusted = true;
  assert.equal(ax.press(next), false);
  assert.deepEqual(ax.performed, []);
});

test("macOS accepts a caption only as a direct child of its control", (t) => {
  const ax = fixture(t);
  const request = target(ax);
  ax.overlay = { pid: ax.app.pid, AXRole: "AXStaticText", AXParent: ax.button };
  assert.equal(ax.matches(request), true);
  ax.overlay.AXRole = "AXLink";
  assert.equal(ax.matches(request), false);
  ax.overlay.AXRole = "AXImage";
  ax.overlay.AXParent = { ...ax.button };
  assert.equal(ax.matches(request), false);
  assert.deepEqual(ax.performed, []);
});

test("macOS stops after cancellation or lost focus at the last check, never retries a timeout", (t) => {
  const ax = fixture(t);
  const request = target(ax);
  const signal = { aborted: false };
  let n = 0;
  ax.onFocus = () => {
    if (++n === 2) signal.aborted = true;
  };
  assert.equal(ax.press({ ...request, signal }), false);
  n = 0;
  ax.onFocus = () => {
    if (++n === 2) ax.app.AXFrontmost = false;
  };
  assert.equal(ax.press(request), false);
  assert.deepEqual(ax.performed, []);
  ax.app.AXFrontmost = true;
  ax.result = -25204;
  assert.equal(ax.press(request), false);
  assert.equal(ax.press(request), false);
  assert.equal(ax.performed.length, 1);
});

test("macOS limits traversal and never presses non-buttons", (t) => {
  const ax = fixture(t);
  ax.button.AXRole = "AXLink";
  for (let i = 0; i < 400; i++) ax.add({ AXRole: "AXStaticText" });
  const request = target(ax);
  assert.equal(request.control.role, "link");
  assert.equal(
    ax.reads.filter(({ keys }) => keys.includes("AXSubrole")).length,
    256,
  );
  assert.equal(ax.matches(request), true);
  assert.equal(ax.press(request), false);
  assert.deepEqual(ax.performed, []);
});

test("pointing by name looks past the first 64 Mac controls and needs a complete search", async (t) => {
  const ax = fixture(t);
  const marks = [];
  const guard = new Guard({
    access: new Access(ax),
    bounds: () => ({ x: -800, y: 0, width: 800, height: 600 }),
    showLabel: (mark) => marks.push(mark),
  });
  // A grid of distinct, visible buttons. Save is first and last.
  ax.win.AXChildren.length = 0;
  for (let i = 0; i < 65; i++) {
    ax.add({
      AXTitle: i === 0 || i === 64 ? "Save" : "Item " + i,
      AXPosition: {
        kind: 1,
        pair: [-790 + (i % 8) * 98, 10 + Math.floor(i / 8) * 50],
      },
    });
  }
  assert.equal(ax.snapshot().controls.length, 64);
  assert.equal(await guard.point("point to Save"), false);
  assert.deepEqual(marks, []);
  ax.win.AXChildren[0].AXTitle = "Close";
  assert.equal(await guard.point("point to Save"), true);
  assert.equal(marks.length, 1);
  assert.equal(marks[0].y, 708);
  // Even if the only label we saw was Save, the last node was never visited.
  while (ax.win.AXChildren.length < 257) ax.add({ AXRole: "AXStaticText" });
  assert.equal(await guard.point("point to Save"), false);
  assert.equal(marks.length, 1);
  assert.deepEqual(ax.performed, []);
});

test("a missing or timed-out Mac element cannot make another result unique", (t) => {
  for (const readError of [-25202, -25204]) {
    const ax = fixture(t);
    ax.add({ readError });
    assert.equal(ax.snapshot().controls.length, 1);
    assert.equal(ax.snapshot({ named: true }), null);
  }
});

test("macOS says which control gets the keys, without its name or text", (t) => {
  const ax = fixture(t);
  const field = ax.add({
    AXRole: "AXTextField",
    AXTitle: "private label",
    AXValue: "private words",
  });
  ax.app.AXFocusedUIElement = field;
  const first = ax.focus();
  assert.deepEqual(first, {
    window: first.window,
    frame: { x: -800, y: 0, width: 800, height: 600 },
    field: { id: first.field.id, x: -650, y: 75.5, width: 80, height: 30 },
  });
  assert.doesNotMatch(JSON.stringify(first), /private/);
  for (const { keys } of ax.reads)
    for (const key of ["AXValue", "AXTitle", "AXDescription"])
      assert(!keys.includes(key));
  // Looking at the buttons in between changes nothing.
  ax.snapshot();
  assert.deepEqual(ax.focus(), first);
  field.AXPosition.pair[1] += 40;
  assert.equal(ax.focus().field.id, first.field.id);
  assert.equal(ax.focus().field.y, 115.5);
  // Another control, or the same place in another window, gets another ID.
  ax.app.AXFocusedUIElement = { ...field };
  const next = ax.focus();
  assert.equal(next.window, first.window);
  assert.notEqual(next.field.id, first.field.id);
  // Going back to the first one is noticed, also after one missing answer.
  ax.app.AXFocusedUIElement = field;
  assert.equal(ax.focus().field.id, first.field.id);
  const { AXSize } = field;
  delete field.AXSize;
  assert.equal(ax.focus().field, null);
  field.AXSize = AXSize;
  assert.equal(ax.focus().field.id, first.field.id);
  ax.app.AXFocusedWindow = { ...ax.win };
  assert.notEqual(ax.focus().window, first.window);
});

test("macOS never guesses which control gets the keys", (t) => {
  const ax = fixture(t);
  for (const el of [
    undefined,
    ax.win,
    ax.app,
    { ...ax.button, pid: process.pid },
    { ...ax.button, AXSize: undefined },
  ]) {
    ax.app.AXFocusedUIElement = el;
    const { window, frame, field } = ax.focus();
    assert(window && frame);
    assert.equal(field, null);
  }
  ax.app.AXFocusedUIElement = ax.button;
  // The focus moved to another app while it was being read.
  let n = 0;
  ax.onFocus = () => {
    if (++n === 3) ax.app.AXFrontmost = false;
  };
  assert.equal(ax.focus(), null);
  assert.equal(ax.focus(), null);
  ax.app.AXFrontmost = true;
  ax.onFocus = null;
  assert.equal(ax.focus({ signal: { aborted: true } }), null);
  ax.trusted = false;
  assert.equal(ax.focus(), null);
});
