const test = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
const coordinates = require("../app/coordinates");
const { windowsClick } = require("../app/input-guard");
const { StepLedger } = require("../app/step-ledger");

const area = { x: -1920, y: -300, width: 1920, height: 1080 };
const display = { id: 7, scaleFactor: 1.5 };
const geometry = coordinates.metadata({
  ...area,
  monitorId: 7,
  dpiScale: 1.5,
  imageWidth: 960,
  imageHeight: 540,
  windowId: "1",
});
const control = {
  id: "private-id",
  name: "Private label",
  role: "button",
  enabled: true,
  x: -970,
  y: 230,
  width: 20,
  height: 20,
};
const click = { action: "click", x: 494, y: 500 };
const noop = () => {};
async function desk(controls = [control], partial = false) {
  const calls = [];
  const guard = new Guard({
    access: {
      close: noop,
      run(method) {
        calls.push(method);
        return method === "snapshot"
          ? { window: "w", controls, partial }
          : true;
      },
    },
    bounds: () => area,
    inFront: () => 1,
    read: () => "frame",
    delay: noop,
    patchMatches: (a, b) => a === b,
    approve: ({ step }) => {
      calls.push(step);
      return true;
    },
  });
  await guard.observe(coordinates.remember("frame", geometry));
  return { guard, calls };
}
test("near miss uses one physical UIA center before review, never a press or late fallback", async () => {
  const { guard, calls } = await desk();
  const step = await guard.ground(click, "click the button");
  assert.deepEqual(step, { ...click, x: 500 });
  const before = await guard.before(step, noop, { grounded: click });
  assert.equal(calls.includes(step), true);
  assert.equal(calls.includes("press"), false);
  assert.deepEqual(coordinates.toPhysical(geometry, step), { x: -960, y: 240 });
  guard.access.run = () => "late";
  await assert.rejects(guard.recheck(before, step), /changed/);
});
test("an unknown point keeps manual review in matters mode and honors never mode", async () => {
  for (const mode of ["matters", "never"]) {
    const { guard, calls } = await desk();
    guard.reviewMode = () => mode;
    let reviews = 0;
    guard.approve = ({ hand }) => {
      assert.equal(hand, true);
      reviews++;
      return true;
    };
    const step = await guard.ground(click, "click");
    const before = await guard.before(step, noop, { grounded: click });
    assert.equal(reviews, mode === "never" ? 0 : 1);
    guard.access.run = () => false;
    await assert.rejects(guard.recheck(before, step), /changed/);
    assert.equal(calls.includes("press"), false);
  }
});
test("menu and focusable field misses can be centered without moving an existing caret", async () => {
  for (const role of ["menuitem", "edit"]) {
    const { guard } = await desk([{ ...control, role, focusable: true }]);
    assert.equal((await guard.ground(click, "click")).x, 500);
    if (role === "edit") {
      const inside = { ...click, x: 497 };
      assert.equal(await guard.ground(inside, "click"), inside);
    }
  }
});
test("no correction for ambiguous, incomplete, disabled, distant or drawing targets", async () => {
  for (const [controls, partial, request, step = click] of [
    [[control, { ...control, id: "other", x: -992 }]],
    [[control], true],
    [[{ ...control, enabled: false }]],
    [[{ ...control, sensitive: true }]],
    [[{ ...control, role: "slider" }]],
    [[control], false, "draw on canvas"],
    [[control], false, "drag"],
    [[control], false, "", { ...click, x: 490 }],
    [[control], false, "", { ...click, action: "right_click" }],
  ]) {
    const { guard } = await desk(controls, partial);
    assert.equal(await guard.ground(step, request), step);
  }
});
test("mixed DPI rejects changed monitors, scale, origin and invalid SendInput pixels", () => {
  coordinates.checkDisplay(geometry, display, area);
  for (const d of [
    { ...display, id: 8 },
    { ...display, scaleFactor: 2 },
  ])
    assert.throws(() => coordinates.checkDisplay(geometry, d, area), /Display/);
  assert.throws(
    () => coordinates.checkDisplay(geometry, display, { ...area, x: -1921 }),
    /Display/,
  );
  for (const x of [-1921, 0, -0.5])
    assert.throws(() =>
      windowsClick({ x, y: 0 }, [-1920, -300, 1920, 1080], 2, 1),
    );
});
test("Windows click checks overlap the first fresh read with focus, then resample both", async () => {
  const { guard } = await desk();
  let reads = 0,
    focuses = 0;
  guard.read = async () => {
    reads++;
    await Promise.resolve();
    assert.equal(focuses, reads);
    return "changed";
  };
  guard.focused = () => {
    focuses++;
    return { window: "w" };
  };
  await guard.after(
    click,
    { action: "type", text: "test" },
    {
      arrived: true,
      settle: true,
      hand: { windows: true, window: 1, own: {} },
    },
  );
  assert.ok(reads >= 2);
  assert.equal(guard.unverified, false);
});

test("only the window under the click can take focus for the next keys", async () => {
  for (const active of [1, 2, 3, null]) {
    const { guard } = await desk();
    guard.read = async () => "changed";
    guard.inFront = () => active;
    const hand = { windows: true, window: 1, destination: 2, own: {} };
    await guard.after(
      click,
      { action: "type" },
      { hand, arrived: true, settle: true },
    );
    assert.equal(guard.unverified, active !== 2);
  }
});

test("arrival alone cannot confirm a Windows button; field focus can confirm an unchanged edit", async () => {
  for (const role of ["button", "edit"])
    for (const focused of [false, true]) {
      const { guard } = await desk();
      guard.focused = () => ({
        window: "w",
        field: {
          x: focused ? 494.7916667 : 600,
          y: 490.740741,
          w: 10.416667,
          h: 18.518519,
        },
      });
      const hand = { window: 1, keys: true };
      const target = { window: "w", control: { ...control, role } };
      await guard.after(
        click,
        { action: "type" },
        { hand, arrived: true, settle: true, target },
      );
      assert.equal(guard.unverified, role !== "edit" || !focused);
    }
});
test("a no-op blocks the original miss even if the control disappears", async () => {
  const { guard } = await desk();
  guard.reviewMode = () => "never";
  const step = await guard.ground(click, "click");
  const before = await guard.before(step, noop, { grounded: click });
  await guard.after(step, null, {
    hand: { window: 1 },
    target: before.target,
    grounded: before.grounded,
    arrived: true,
  });
  assert.equal(guard.evidence, "no-change");
  guard.access.run = () => null;
  await guard.observe("fresh");
  await assert.rejects(guard.before(click, noop), /changed/);
});
test("ledger resumes with corrected point and fixed evidence, never labels or native IDs", () => {
  const ledger = new StepLedger();
  const entry = ledger.record(click, "frame", "uncertain", {
    ...click,
    x: 500,
    ...{ name: control.name, id: control.id },
  });
  ledger.verify(entry, "no-change");
  const prompt = ledger.resume("continue");
  assert.match(prompt, /500.*no-change/);
  assert.doesNotMatch(prompt, /Private|private-id|frame/);
  assert.deepEqual(ledger.remaining([click]), []);
});
