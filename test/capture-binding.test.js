const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");

const click = { action: "click", x: 200, y: 600 };
const noop = async () => {};
function setup() {
  let destination = "original";
  const sent = [];
  const guard = new Guard({
    bounds: () => ({ x: 0, y: 0, width: 1000, height: 1000 }),
    read: async () => "same pixels",
    front: () => null,
    approve: async () => true,
    delay: noop,
    patchMatches: (a, b) => a === b,
    access: {
      close() {},
      focus: async () => ({
        window: destination,
        frame: { x: 0, y: 0, width: 1000, height: 1000 },
      }),
      run: async () => ({ window: destination, controls: [] }),
    },
  });
  function bind(frame = "same pixels") {
    return guard.bind(frame, async (steps, check) => {
      check();
      sent.push(steps);
    });
  }
  return {
    guard,
    sent,
    bind,
    change: () => {
      destination = "other";
    },
  };
}
test("a model cannot spend the same observation twice, even concurrently", async () => {
  const { guard, bind, sent } = setup();
  await guard.observe("same pixels");
  const first = bind(),
    second = bind();
  const attempts = await Promise.allSettled([first([click]), second([click])]);
  assert.deepEqual(
    attempts.map((a) => a.status),
    ["fulfilled", "rejected"],
  );
  assert.equal(sent.length, 1);
  await assert.rejects(first([click]), /target changed/);
});
test("a new capture with identical pixels, a mismatched frame and Stop invalidate a delayed click", async () => {
  const { guard, bind, sent } = setup();
  await guard.observe("same pixels");
  const old = bind();
  await guard.observe("same pixels");
  await assert.rejects(old([click]), /target changed/);
  assert.throws(() => bind("wrong"), /target changed/);
  const pending = bind();
  guard.reset();
  await assert.rejects(pending([click]));
  assert.equal(sent.length, 0);
});
test("a second coordinate click needs another image before any part of a batch can run", async () => {
  for (const prior of [
    click,
    { action: "open", text: "browser" },
    { action: "scroll", dy: 2 },
    { action: "press", text: "tab" },
  ]) {
    const { guard, bind, sent } = setup();
    await guard.observe("same pixels");
    await assert.rejects(bind()([prior, click]), /new screen/);
    assert.deepEqual(sent, []);
  }
  const { guard, bind, sent } = setup();
  await guard.observe("same pixels");
  await bind()([click, { action: "type", text: "hello" }]);
  assert.equal(sent.length, 1);
});
test("a stored check runs again at delivery and never transfers to a newer observation", async () => {
  const { guard } = setup();
  await guard.observe("same pixels");
  let release;
  const waiting = new Promise((resolve) => {
    release = resolve;
  });
  const act = guard.bind("same pixels", async (_, check) => {
    await waiting;
    check();
  });
  const pending = act([click]);
  await guard.observe("same pixels");
  release();
  await assert.rejects(pending, /target changed/);
});
test("even an unlabelled click cannot change windows while the picture stays identical", async () => {
  const { guard, change } = setup();
  guard.saw("same pixels", {});
  await guard.observe("same pixels");
  await guard.observation.focus;
  const before = await guard.before(click, noop);
  change();
  await assert.rejects(guard.recheck(before, click), /target changed/);
});

test("a desktop reporting only a stable window ID can still verify native clicks", async () => {
  const { guard } = setup();
  guard.access.focus = async () => ({ window: "stable" });
  guard.saw("same pixels", {});
  await guard.observe("same pixels");
  const before = await guard.before(click, noop);
  await guard.recheck(before, click);
  guard.access.focus = async () => null;
  await assert.rejects(guard.recheck(before, click), /target changed/);
});
