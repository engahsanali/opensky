const test = require("node:test");
const assert = require("node:assert/strict");
const { createAdapter } = require("../app/controls/windows");

test("daemon handles named and point-bound reads before fallback helpers and preserves control state", async () => {
  const window = "a".repeat(64);
  const control = {
    id: "b".repeat(64),
    role: "checkbox",
    name: "Search",
    x: 10,
    y: 10,
    width: 20,
    height: 20,
    state: false,
  };
  const at = { x: 20, y: 20 };
  const calls = [];
  const adapter = createAdapter(() => assert.fail("one-shot fallback"), {
    names: { snapshot: () => assert.fail("named fallback") },
    reader: { probe: () => assert.fail("reader fallback") },
    daemon: () => ({
      connected: true,
      async request(method, params) {
        calls.push([method, params]);
        return method === "snapshot"
          ? {
              window,
              controls: Array.from({ length: 97 }, (_, i) => ({
                ...control,
                id: i.toString(16).padStart(64, "0"),
              })),
              partial: false,
            }
          : true;
      },
    }),
  });
  const snapshot = await adapter.snapshot({ named: true, at });
  assert.equal(snapshot.controls.length, 97);
  assert.equal(snapshot.controls[0].state, false);
  assert.deepEqual(calls[0], ["snapshot", { full: true, named: true, at }]);
  assert.equal(await adapter.matches({ window, control, at }), true);
  assert.deepEqual(calls[1], ["checkTarget", { window, control, at }]);
});
