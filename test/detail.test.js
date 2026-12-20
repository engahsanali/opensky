const test = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
const { bindScreen, compositorDetail } = require("../app/controls/detail");
const { CustomGateway } = require("../app/vercel");

const box = { x: 601, y: 251, w: 200, h: 150 };
const click = { action: "click", x: 500, y: 500, effect: "none" };
const frame = "data:image/jpeg;base64,YWJj";

// A fake 4K compositor image. Derive each output from the pixels selected
// and quality so the tests can distinguish a crop from a resized overview.
function picture(log, width = 3840, height = 2160) {
  return {
    getSize: () => ({ width, height }),
    resize(size) {
      log.push({ resize: size });
      const scale = size.width ? size.width / width : size.height / height;
      return picture(
        log,
        Math.round(scale * width),
        Math.round(scale * height),
      );
    },
    crop(rect) {
      log.push({ crop: rect });
      return picture(log, rect.width, rect.height);
    },
    toJPEG(quality) {
      log.push({ width, height, quality });
      return Buffer.from([width, height, quality].join("/"));
    },
  };
}

test("the Linux compositor crops the native pixels inwards before resizing", () => {
  const log = [];
  const shot = compositorDetail(picture(log), box);
  assert.deepEqual(log, [
    { resize: { width: 1440 } },
    { width: 1440, height: 810, quality: 78 },
    { crop: { x: 2308, y: 543, width: 767, height: 323 } },
    { width: 767, height: 323, quality: 92 },
  ]);
  assert.notEqual(shot.image, shot.frame);
  assert.deepEqual(shot.region, {
    x: (2308 * 1000) / 3840,
    y: (543 * 1000) / 2160,
    w: (767 * 1000) / 3840,
    h: (323 * 1000) / 2160,
  });
  assert.throws(
    () => compositorDetail(picture([]), { ...box, x: 950 }),
    /Invalid region/,
  );
});

function setup() {
  const screen = {
    id: 7,
    scaleFactor: 2,
    rotation: 0,
    bounds: { x: -1920, y: 0, width: 1920, height: 1080 },
  };
  const guard = new Guard({
    access: {
      close() {},
      run: async () => ({ window: "sample", controls: [] }),
    },
    bounds: () => screen.bounds,
  });
  const shot = compositorDetail(picture([]), box);
  const state = {
    screen,
    guard,
    shot,
    active: false,
    reviews: 0,
    same: true,
    captures: 0,
    actions: [],
  };
  const options = {
    guard,
    shared: () => screen,
    reviewing: () => state.active,
    reviewCount: () => state.reviews,
    media: async (kind, region) => {
      state.captures++;
      assert.equal(kind, "zoom");
      for (const field of Object.keys(box))
        assert.equal(region[field], box[field]);
      await state.during?.();
      return shot;
    },
    patchMatches: (before, after, _, region) => {
      assert.equal(before, frame);
      assert.equal(after, shot.frame);
      assert.equal(region.x, box.x);
      return state.same;
    },
    act: (steps, local, check) => {
      assert.equal(local, false);
      check();
      state.actions.push(steps);
    },
  };
  state.bind = (image) => bindScreen(image, options);
  return state;
}

test("a zoom shares one use with the original action binding", async () => {
  const state = setup();
  await state.guard.observe(frame);
  const bound = state.bind(frame);
  const shot = await bound.zoom(box);
  assert.deepEqual(shot.bounds, { width: 1920, height: 1080 });
  assert.equal(state.guard.newest, shot.frame);
  await assert.rejects(bound([click]), /target changed/);
  await assert.rejects(bound.zoom(box), /target changed/);
  assert.equal(state.captures, 1);
  assert.deepEqual(state.actions, []);
});

test("invalid or stale zoom requests cannot start screen capture", async () => {
  for (const change of [
    (s) => s.screen.id++,
    (s) => (s.screen.rotation = 90),
    (s) => (s.screen.scaleFactor = 1),
    (s) => s.screen.bounds.x++,
    (s) => s.reviews++,
    (s) => (s.active = true),
    (s) => s.guard.observe(frame),
    (s) => s.guard.reset(),
    (s) => (s.invalid = true),
  ]) {
    const state = setup();
    await state.guard.observe(frame);
    const bound = state.bind(frame);
    await change(state);
    await assert.rejects(bound.zoom(state.invalid ? { ...box, w: 501 } : box));
    assert.equal(state.captures, 0);
    assert.deepEqual(state.actions, []);
  }
});

test("Stop, review, a replacement observation or a changed target during capture discards both images", async () => {
  for (const change of [
    (s) => s.guard.reset(),
    (s) => s.guard.observe(frame),
    (s) => s.screen.bounds.width++,
    (s) => s.reviews++,
    (s) => (s.active = true),
    (s) => (s.same = false),
    (s) => (s.shot.image = ""),
  ]) {
    const state = setup();
    await state.guard.observe(frame);
    state.during = () => change(state);
    await assert.rejects(state.bind(frame).zoom(box));
    assert.equal(state.captures, 1);
    assert.notEqual(state.guard.newest, state.shot.frame);
    assert.deepEqual(state.actions, []);
  }
});

test("the gateway and the guard agree on the pixel selected on a scaled secondary display", async () => {
  const state = setup();
  const { guard, shot } = state;
  const requests = [];
  const replies = [{ action: "zoom", effect: "none", ...box }, click];
  const results = [];
  const bot = new CustomGateway(
    "",
    {
      baseUrl: "https://example.org/v1",
      model: "vision",
      arm() {},
      status() {},
      cancel() {},
      frame: async () => frame,
      observe: (image) => guard.observe(image),
      bind: state.bind,
      zoom: (region, _, bound) => bound.zoom(region),
      act: assert.fail,
      done: (text) => results.push(text),
      error: assert.fail,
    },
    async (_, options) => {
      requests.push(options.body);
      const step = replies.shift();
      const message = step
        ? {
            role: "assistant",
            tool_calls: [
              {
                id: String(requests.length),
                type: "function",
                function: {
                  name: "desktop",
                  arguments: JSON.stringify({ steps: [step] }),
                },
              },
            ],
          }
        : { role: "assistant", content: "Finished" };
      return Response.json({ choices: [{ message }] });
    },
  );
  await bot.ask("Find and click the small icon");
  assert.deepEqual(results, ["Finished"]);
  assert.equal(requests.length, 3);
  assert(requests[1].includes(shot.image));
  assert(!requests[1].includes(shot.frame));
  assert.equal(state.actions.length, 1);
  const [[acted]] = state.actions;
  assert.equal(acted.action, "click");
  assert.equal(
    Math.round((acted.x * 1920) / 1000),
    Math.round((2308 + 767 / 2) / 2),
  );
  assert.equal(
    Math.round((acted.y * 1080) / 1000),
    Math.round((543 + 323 / 2) / 2),
  );
  bot.close();
});
