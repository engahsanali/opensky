const test = require("node:test");
const assert = require("node:assert/strict");
const {
  executeBatch,
  validateSteps,
  desktopTool,
  references,
} = require("../app/batch-executor");
const { controlMap } = require("../app/controls/map");
const { metadata, remember, captureMetadata } = require("../app/coordinates");
const {
  createOptimizer,
  fingerprint,
  cropMetadata,
  activeWindowMetadata,
} = require("../app/capture-optimizer");
const { executionProfile } = require("../app/profiles");
const { createTelemetry } = require("../app/telemetry");
const plan = [
  { action: "focus", target: "c1" },
  { action: "setValue", target: "c1", value: "Calculator" },
  { action: "press", key: "Enter", effect: "none" },
];
function fixture() {
  const controller = new AbortController();
  const field = {
    id: "opaque",
    role: "edit",
    name: "Search",
    x: 2,
    y: 3,
    width: 30,
    height: 15,
    enabled: true,
    focusable: true,
    writable: true,
    focused: false,
  };
  const rows = () =>
    controlMap(
      { window: "window", controls: [{ ...field }] },
      { x: 0, y: 0, width: 80, height: 80 },
    );
  const sent = [];
  const guard = {
    signal: controller.signal,
    observation: {
      foreground: 1,
      hands: { clicks: 0, strokes: 0 },
      map: Promise.resolve(rows()),
    },
    inFront: () => 1,
    untouched() {},
    front: () => ({ id: "calculator.exe" }),
    asks: () => false,
    map: rows,
    wrote() {},
    access: {
      async run(method, options) {
        if (method === "matches") return true;
        if (!(await options.check())) return false;
        sent.push(method);
        if (method === "focus") field.focused = true;
        guard.afterSend?.(method);
        return true;
      },
    },
  };
  return { guard, controller, sent, field, check: async () => {} };
}
test("semantic tool validates the entire plan and keeps native IDs local", async () => {
  const f = fixture();
  assert.ok(references(await f.guard.observation.map).includes("c1"));
  assert.ok(!references(await f.guard.observation.map).includes("opaque"));
  assert.ok(
    desktopTool.parameters.properties.steps.items.properties.action.enum.includes(
      "focus",
    ),
  );
  assert.throws(() => validateSteps([...plan, { action: "wait" }]));
  for (const bad of [
    [],
    Array(6).fill(plan[0]),
    [...plan.slice(0, 2), { action: "press", key: "ctrl+v" }],
    [plan[0], { ...plan[1], value: "a\nb" }],
    [plan[0], { action: "click" }],
    new Array(2),
  ]) {
    assert.equal((await executeBatch(bad, f)).reason, "invalid");
  }
  assert.deepEqual(f.sent, []);
  assert.deepEqual(await executeBatch(plan, f), {
    completed: 3,
    haltedStep: null,
    reason: null,
    replan: false,
    approval: false,
  });
  assert.deepEqual(f.sent, ["focus", "setValue", "pressFocused"]);
});
for (const [reason, mutate] of [
  ["window", (f) => (f.guard.inFront = () => 2)],
  ["target", (f) => (f.field.id = "replacement")],
  ["focus", (f) => (f.field.focused = false)],
  [
    "takeover",
    (f) =>
      (f.guard.untouched = () => {
        throw Error();
      }),
  ],
  ["dialog", (f) => (f.guard.map = () => [{ role: "dialog" }])],
  ["approval", (f) => (f.field.sensitive = true)],
  ["cancelled", (f) => f.controller.abort()],
]) {
  test("no remaining input after " + reason, async () => {
    const f = fixture();
    f.guard.afterSend = mutate.bind(null, f);
    const result = await executeBatch(plan, f);
    assert.equal(result.reason, reason);
    assert.deepEqual(f.sent, ["focus"]);
    assert.equal(result.approval, reason === "approval");
  });
}
test("policy, local limits and unknown outcomes fail closed", async () => {
  for (const change of [
    (f) => (f.guard.asks = () => true),
    (f) => (f.guard.front = () => ({ id: "powershell.exe" })),
    (f) => (f.guard.front = () => null),
  ]) {
    const f = fixture();
    change(f);
    assert.equal((await executeBatch(plan, f)).approval, true);
    assert.deepEqual(f.sent, []);
  }
  const f = fixture();
  assert.equal(
    (await executeBatch(plan, { ...f, profile: "local" })).reason,
    "invalid",
  );
  const run = f.guard.access.run;
  f.guard.access.run = async (m, o) =>
    m === "matches" ? true : (await run(m, o), null);
  assert.equal((await executeBatch(plan, f)).reason, "unverified");
  assert.deepEqual(f.sent, ["focus"]);
});
test("a takeover during native preparation prevents dispatch", async () => {
  const f = fixture(),
    run = f.guard.access.run;
  f.guard.access.run = (m, o) => {
    if (m === "focus") f.guard.inFront = () => null;
    return run(m, o);
  };
  assert.equal((await executeBatch(plan, f)).reason, "window");
  assert.deepEqual(f.sent, []);
});
test("new capture identity retains valid geometry and only identical pixels reuse encoding", () => {
  const opt = createOptimizer(),
    bytes = Buffer.from([1, 2, 3]);
  const bounds = {
    x: -200,
    y: 10,
    width: 200,
    height: 100,
    imageWidth: 100,
    imageHeight: 50,
    dpiScale: 1.5,
  };
  const a = metadata(bounds),
    b = metadata(bounds);
  assert.notEqual(a.captureId, b.captureId);
  assert.equal(fingerprint(bytes, a), fingerprint(bytes, b));
  assert.notEqual(fingerprint(bytes, a, "x"), fingerprint(bytes, a, "y"));
  let calls = 0;
  const encode = () => "frame" + ++calls;
  remember(opt.encode(bytes, a, encode), a);
  const next = remember(opt.encode(bytes, b, encode), b);
  assert.equal(captureMetadata(next), b);
  assert.equal(calls, 1);
  bytes[2]++;
  opt.encode(bytes, b, encode);
  opt.encode(bytes, metadata({ ...bounds, monitorId: 2 }), encode);
  opt.clear();
  opt.encode(bytes, b, encode);
  assert.equal(calls, 4);
  const crop = activeWindowMetadata(a, {
    id: "id",
    bounds: { x: -220, y: 20, width: 80, height: 40 },
  });
  assert.equal(crop.physicalOriginX, -200);
  assert.equal(crop.imageWidth, 30);
  assert.equal(crop.imageHeight, 20);
  assert.equal(crop.windowId, "id");
  assert.throws(() => cropMetadata(a, { x: 0, y: 0, width: 1, height: 1 }));
});
test("realtime observes each frame and omits only repeated images with hints in the same turn", async () => {
  const Live = require("../app/realtime");
  const sent = [];
  let hint = "controls",
    reads = 0;
  const client = {
    generation: 1,
    rounds: 0,
    status() {},
    frame: async () => "image",
    observe: async () => {
      reads++;
      return hint;
    },
    send: (_, p) => sent.push(p.item.content),
    requestResponse() {},
  };
  const respond = () => Live.prototype.respond.call(client, client.generation);
  await respond();
  client.rounds++;
  await respond();
  hint = "";
  await respond();
  client.generation++;
  hint = "controls";
  await respond();
  assert.equal(reads, 4);
  assert.deepEqual(
    sent.map((c) => c.some((p) => p.type === "input_image")),
    [true, false, true, true],
  );
});
test("profile normalization, Astra catalogs, provider effort and priority", () => {
  const { setOption } = require("../app/options");
  const { serviceFor, chatModels } = require("../app/ai");
  const { OpenAI } = require("../app/openai");
  const { OpenRouter } = require("../app/openrouter");
  const astra = "gpt-6.3-astra";
  assert.ok(chatModels.some((m) => m.id === astra));
  for (const provider of ["openai", "openrouter"])
    assert.ok(
      serviceFor(provider).models.some(
        (m) => m.id === (provider === "openai" ? "" : "openai/") + astra,
      ),
    );
  assert.throws(() => setOption({}, "profile", "unknown"));
  assert.equal(executionProfile("unknown").profile, "balanced");
  assert.equal(executionProfile("balanced", { text: null }).effort, "low");
  assert.equal(
    executionProfile("balanced", { text: "Open then compare" }).effort,
    "medium",
  );
  for (const [profile, expected] of [
    ["fast", "low"],
    ["balanced", "medium"],
    ["accurate", "high"],
    ["local", "low"],
  ]) {
    const ctx = { model: astra, profile, reasoningContext: { recovery: true } };
    assert.equal(setOption({}, "profile", profile).profile, profile);
    const body = OpenAI.prototype.payload.call(ctx, []);
    assert.equal(body.reasoning.effort, expected);
    assert.equal(
      body.service_tier,
      profile === "fast" ? "priority" : undefined,
    );
    assert.equal(
      OpenRouter.prototype.options.call({ ...ctx, model: "openai/" + astra })
        .reasoning.effort,
      expected,
    );
  }
});
test("bounded metrics use nearest ranks and never serialize arbitrary fields", async () => {
  const m = createTelemetry(20);
  for (let i = 21; i >= 1; i--) m.record("capture_ms", i);
  assert.deepEqual(m.summary().capture_ms, {
    count: 20,
    min: 1,
    p50: 10,
    p95: 19,
    max: 20,
  });
  assert.equal(Object.keys(m.summary()).length, 10);
  assert.equal(m.summary().encode_ms.p95, null);
  for (const value of ["private", NaN, Infinity, -1, { prompt: "private" }])
    assert.equal(m.record("guard_ms", value), false);
  assert.equal(m.record("private", 4), false);
  m.record("false_pause_count");
  await assert.rejects(
    m.measure("guard_ms", async () => {
      throw Error("private");
    }),
  );
  assert.equal(m.summary().guard_ms.count, 1);
  assert.equal(m.summary().false_pause_count.count, 1);
  assert.doesNotMatch(m.jsonl(), /private/);
  for (const line of m.jsonl().trim().split("\n"))
    assert.deepEqual(Object.keys(JSON.parse(line)), ["stage", "value"]);
});

test("a second-step failure reports progress without replay", async () => {
  const f = fixture(),
    run = f.guard.access.run;
  f.guard.access.run = (m, o) => (m === "setValue" ? false : run(m, o));
  assert.deepEqual(await executeBatch(plan, f), {
    completed: 1,
    haltedStep: 1,
    reason: "unverified",
    replan: false,
    approval: false,
  });
  assert.deepEqual(f.sent, ["focus"]);
});
test("review settings changing during observation prevent dispatch", async () => {
  const f = fixture(),
    map = f.guard.map;
  f.guard.map = () => {
    f.guard.asks = () => true;
    return map();
  };
  assert.equal((await executeBatch(plan, f)).approval, true);
  assert.deepEqual(f.sent, []);
});
test("focused native key requests are limited and checked after connection", async () => {
  const { createAdapter } = require("../app/controls/windows");
  const sent = [];
  const adapter = createAdapter(null, {
    daemon: () => ({
      connected: Promise.resolve(true),
      request: (method, params) => {
        sent.push([method, params.value]);
        return true;
      },
    }),
  });
  const target = {
    window: "a".repeat(64),
    control: { id: "b".repeat(64) },
    value: "Tab",
  };
  assert.equal(
    await adapter.pressFocused({ ...target, value: "Escape" }),
    false,
  );
  assert.equal(
    await adapter.pressFocused({ ...target, check: () => false }),
    false,
  );
  assert.equal(await adapter.pressFocused(target), true);
  assert.deepEqual(sent, [["pressFocused", "Tab"]]);
});
test("headless unchanged detection always captures and renews geometry", async () => {
  let runs = 0,
    monitorId = "one";
  const screen = require("../app/headless/capture").createScreen({
    platform: "win32",
    native: {},
    capture: async () => ({
      captureId: String(++runs),
      data: "YQ==",
      format: "jpeg",
      monitorId,
      physicalOriginX: 0,
      physicalOriginY: 0,
      physicalWidth: 100,
      physicalHeight: 100,
      imageWidth: 100,
      imageHeight: 100,
      dpiScale: 1,
    }),
  });
  const a = await screen.frame();
  assert.equal(screen.unchanged, false);
  const first = captureMetadata(a).captureId;
  assert.equal(await screen.frame(), a);
  assert.equal(screen.unchanged, true);
  assert.notEqual(captureMetadata(a).captureId, first);
  monitorId = "two";
  await screen.frame();
  assert.equal(screen.unchanged, false);
  assert.equal(runs, 3);
});
test("Astra model IDs survive settings normalization for each connection", () => {
  const { saveConfig, modelSettings } = require("../app/providers");
  for (const provider of ["chatgpt", "openai", "openrouter"]) {
    const model =
      (provider === "openrouter" ? "openai/" : "") + "gpt-6.3-astra";
    const saved = saveConfig(
      {},
      { provider, model, profile: "bogus", preferences: "" },
      {},
      { OPENAI_API_KEY: "synthetic", OPENROUTER_API_KEY: "synthetic" },
    );
    assert.equal(saved.profile, "balanced");
    assert.equal(modelSettings(saved, {})[provider], model);
  }
});
