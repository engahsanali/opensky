const { test } = require("node:test");
const assert = require("node:assert/strict");
const c = require("../app/coordinates");
const { Pointer } = require("../app/pointer");
for (const dpiScale of [1, 1.25, 1.5, 1.75, 2]) {
  test(`physical coordinates round trip at ${dpiScale * 100}% DPI`, () => {
    for (const [x, y] of [
      [0, 0],
      [-2560, -1440],
      [-1920, 300],
    ]) {
      const m = c.metadata({
        x,
        y,
        width: 2560,
        height: 1440,
        imageWidth: 1440,
        imageHeight: 810,
        dpiScale,
      });
      for (const space of ["normalized", "image"]) {
        for (const p of [
          { x: x + 1, y: y + 1 },
          { x: x + 1279, y: y + 719 },
          { x: x + 2559, y: y + 1439 },
        ]) {
          const actual = c.toPhysical(m, c.fromPhysical(m, p, space), space);
          assert.ok(Math.abs(actual.x - p.x) <= 2);
          assert.ok(Math.abs(actual.y - p.y) <= 2);
        }
      }
      assert.deepEqual(c.toPhysical(m, { x: 500, y: 500 }), {
        x: x + 1280,
        y: y + 720,
      });
    }
  });
}
test("display changes reject stale captures and clear metadata", () => {
  const m = c.metadata({ width: 100, height: 100 });
  c.remember("synthetic", m);
  assert.equal(c.captureMetadata("synthetic"), m);
  c.invalidateDisplays();
  assert.equal(c.captureMetadata("synthetic"), undefined);
  assert.throws(() => c.toPhysical(m, { x: 1, y: 1 }), /Display changed/);
});
test("invalid geometry and coordinates are rejected", () => {
  assert.throws(() => c.metadata({ width: 0, height: 1 }));
  const m = c.metadata({ width: 100, height: 100 });
  for (const x of [NaN, Infinity, -1, 1001])
    assert.throws(() => c.toPhysical(m, { x, y: 0 }));
});
test("captured physical destination survives the DIP pointer presentation", async () => {
  const m = c.metadata({
    x: -2560,
    y: -1440,
    width: 2560,
    height: 1440,
    dpiScale: 1.75,
  });
  const physical = c.toPhysical(m, { x: 333, y: 777 });
  const shown = {
    x: Math.round(physical.x / 1.75),
    y: Math.round(physical.y / 1.75),
    physical,
  };
  let sent;
  const pointer = new Pointer({
    driver: { move() {}, pressing: () => false },
    cursor: () => shown,
    toScreen: (p) =>
      p.physical || { x: Math.round(p.x * 1.75), y: Math.round(p.y * 1.75) },
    delay: async () => {},
  });
  await pointer.borrow(
    shown,
    async () => {},
    (p) => {
      sent = p;
    },
  );
  assert.deepEqual(sent, physical);
});
