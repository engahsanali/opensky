const { test } = require("node:test");
const assert = require("node:assert/strict");
const { WorkScreen } = require("../app/share");
const { View, desktopTool } = require("../app/zoom");
const {
  workspaceCommand,
  navigate,
  desktops,
  dragPoints,
} = require("../app/workspace");
const { windowsWorkspace } = require("../app/controls/windows-workspace");
const { windowsDrag } = require("../app/input-guard");
const coords = require("../app/coordinates");
const { Guard } = require("../app/controls/guard");
const { bindScreen } = require("../app/controls/detail");
const { fingerprint, cropMetadata } = require("../app/capture-optimizer");

function setup() {
  const displays = [
    {
      id: 25,
      label: "Wide",
      scaleFactor: 1,
      bounds: { x: 0, y: 0, width: 2560, height: 1440 },
    },
    {
      id: 80,
      label: "Studio",
      scaleFactor: 1.5,
      bounds: { x: -1707, y: -200, width: 1707, height: 960 },
    },
    {
      id: 37,
      label: "Wide",
      scaleFactor: 1.25,
      bounds: { x: 2560, y: 100, width: 1600, height: 960 },
    },
  ];
  const work = new WorkScreen({
    getAllDisplays: () => displays,
    getPrimaryDisplay: () => displays[0],
  });
  return { displays, work };
}

test("screen selection uses spatial order and stable IDs, not source order", () => {
  const { work, displays } = setup();
  for (const [name, id] of [
    ["left", 80],
    ["1", 80],
    ["Studio", 80],
    ["primary", 25],
    ["center", 25],
    ["right", 37],
    ["id:37", 37],
  ]) {
    work.target(name);
    assert.equal(work.display().id, id);
    const sources = displays
      .map((d) => ({ display_id: String(d.id) }))
      .reverse();
    assert.equal(work.source(sources).display_id, String(id));
  }
  for (const name of ["Wide", "4", "", "missing"])
    assert.throws(() => work.target(name));
  work.removed(37);
  assert.throws(() => work.display());
  work.choose(25);
  assert.throws(() => work.target("left"));
  assert.throws(() => work.allowAll());
  assert.equal(work.display().id, 25);
  assert.deepEqual(
    work.inventory().map((d) => d.id),
    [25],
  );
});

test("Settings can replace a disconnected lock before the removal event arrives", () => {
  const { work, displays } = setup();
  work.choose(80);
  displays.splice(1);
  assert.deepEqual(
    work.options().map((d) => d.selected),
    [false],
  );
  assert.throws(() => work.display());
  work.choose(25);
  assert.deepEqual(work.options(), []);
  assert.throws(() => work.allowAll());
});
test("explicit lock also prevents a model hop and cross-screen drag", () => {
  const { work } = setup();
  work.allowAll();
  work.choose(80);
  assert.equal(work.roaming, false);
  assert.throws(() => work.target("primary"));
  assert.throws(() =>
    dragPoints(
      work,
      workspaceCommand("drag 100,200 to screen primary 300,400"),
      (d) => d.bounds,
    ),
  );
});

test("view changes require one fresh, full, single-use observation", async () => {
  const seen = [];
  const client = {
    zoom: assert.fail,
    frame: async () => "data:image/jpeg;base64,AAAA",
    bind: () =>
      Object.assign(assert.fail.bind(assert), { screen: (t) => seen.push(t) }),
    screens: () => "Screen 1 of 3",
  };
  const view = new View(client);
  const step = { action: "screen", text: "right", effect: "none" };
  assert.ok(
    desktopTool(
      client,
    ).parameters.properties.steps.items.properties.action.enum.includes(
      "screen",
    ),
  );
  assert.throws(() => view.resolve([step]));
  assert.match((await view.read(() => true)).hint, /Screen 1/);
  for (const batch of [
    [step, step],
    [step, { action: "click" }],
    [{ ...step, x: 1 }],
    [{ ...step, effect: "send" }],
  ])
    assert.throws(() => view.resolve(batch));
  const { box } = view.resolve([step]);
  const shot = await view.read(() => true, box);
  assert.deepEqual(seen, ["right"]);
  assert.ok(shot.prompt);
  assert.equal(shot.region, undefined);
  assert.throws(() =>
    new View({ ...client, screens: undefined }).resolve([step]),
  );
});

const ids = ["a", "b", "c"].map((c) => c.repeat(32));
test("overview tiles use display IDs, reject duplicates and respect lock changes during capture", async () => {
  const { work, displays } = setup();
  const sources = displays
    .map(({ id }) => ({
      display_id: String(id),
      thumbnail: {
        isEmpty: () => false,
        getSize: () => ({ width: 1, height: 1 }),
        toBitmap: () => Buffer.alloc(4, id),
      },
    }))
    .reverse();
  let captures = 0;
  const read = (during = () => {}) =>
    work.overview(
      {
        getSources: async ({ types }) => {
          captures++;
          assert.deepEqual(types, ["screen"]);
          during();
          return sources;
        },
      },
      {
        createFromBitmap: (pixels, size) => {
          assert.deepEqual(size, { width: 2, height: 2 });
          return [...pixels.filter((_, i) => i % 4 === 0)];
        },
      },
      () => {},
    );
  await assert.rejects(read());
  assert.equal(captures, 0);
  work.allowAll();
  assert.deepEqual(await read(), [80, 25, 37, 0]);
  const item = sources.pop();
  await assert.rejects(read());
  sources.push(sources[0]);
  await assert.rejects(read());
  sources[2] = item;
  await assert.rejects(read(() => work.choose(25)));
  await assert.rejects(read());
  assert.equal(captures, 4);
});

test("an overview can only select a single fresh screen, never authorize input", async () => {
  const { work } = setup();
  work.allowAll();
  const seen = [];
  const frame = "data:image/jpeg;base64,AAAA";
  const client = {
    screens: () => work.hint(),
    zoom: assert.fail,
    frame: async () => {
      seen.push(work.display().id);
      return frame;
    },
    bind: () =>
      Object.assign(() => seen.push("acted"), {
        screen: () => ({ image: frame, select: (t) => work.target(t) }),
      }),
  };
  const view = new View(client);
  const select = (text) =>
    view.read(
      () => true,
      view.resolve([{ action: "screen", effect: "none", text }]).box,
    );
  await view.read(() => true);
  assert.match((await select("all")).prompt, /Read-only/);
  for (const action of ["click", "zoom", "type"])
    assert.throws(() => view.resolve([{ action }]));
  assert.throws(() => select("all"), /Invalid screen/);
  await select("1");
  view.act([{ action: "click" }]);
  assert.deepEqual(seen, [25, 80, "acted"]);
  await view.read(() => true);
  await select("all");
  assert.throws(() => view.act([{ action: "type" }]));
});

test("identical pixels on another virtual desktop cannot authorize an action, zoom or screen hop", async () => {
  const { work } = setup();
  const frame = "data:image/jpeg;base64,AAAA";
  const guard = new Guard({
    access: { close() {}, run: async () => null },
    bounds: () => work.display().bounds,
  });
  let desktop = ids[0];
  const bind = () =>
    bindScreen(frame, {
      guard,
      shared: () => work.display(),
      desktop: () => desktop,
      reviewCount: () => 0,
      reviewing: () => false,
      selectScreen: assert.fail,
      act: assert.fail,
      media: assert.fail,
    });
  for (const use of [
    (b) => b([{ action: "type" }]),
    (b) => b.zoom({ x: 100, y: 100, w: 100, h: 100 }),
    (b) => b.screen("all"),
  ]) {
    desktop = ids[0];
    coords.remember(
      frame,
      coords.metadata({
        ...work.display().bounds,
        monitorId: 25,
        desktopId: desktop,
      }),
    );
    await guard.observe(frame);
    const bound = bind();
    desktop = ids[1];
    assert.throws(bind, /target changed/);
    await assert.rejects(use(bound), /target changed/);
  }
  guard.typedBefore = guard.unverified = true;
  guard.backgroundWindow = "old";
  guard.sights.set(frame, "old");
  const old = guard.signal;
  guard.changeView();
  assert.ok(old.aborted && guard.typedBefore && guard.unverified);
  assert.equal(guard.backgroundWindow, null);
  assert.equal(guard.capture, null);
  assert.equal(guard.sights.size, 0);
});

test("a scaled negative display preserves physical zoom edges and separates desktop caches", () => {
  const { work } = setup();
  const display = work.target("left");
  const bounds = { x: -2560, y: -300, width: 2560, height: 1440 };
  const pixel = { x: -1, y: 1139 };
  assert.deepEqual(coords.pointerPoint(display.bounds, bounds, pixel), {
    x: -1,
    y: 759,
    physical: pixel,
  });
  assert.throws(() =>
    coords.pointerPoint(display.bounds, bounds, { x: 0, y: 1139 }),
  );
  const meta = coords.metadata({
    ...bounds,
    monitorId: display.id,
    dpiScale: 1.5,
    desktopId: ids[0],
  });
  const crop = cropMetadata(meta, { x: -640, y: 780, width: 640, height: 360 });
  assert.deepEqual(coords.toPhysical(crop, { x: 1000, y: 1000 }), pixel);
  assert.equal(crop.desktopId, ids[0]);
  assert.notEqual(
    fingerprint("same", crop),
    fingerprint("same", { ...crop, desktopId: ids[1] }),
  );
});

function fixture() {
  const { work } = setup();
  let active = 0;
  const changes = [];
  const windows = [
    {
      handle: 12n,
      pid: 34,
      title: "Editor",
      desktop: ids[2],
      bounds: { x: -800, y: 100, width: 300, height: 300 },
    },
  ];
  const api = {
    current: () => ids[active],
    list: () => desktops(ids, ids[active], ["Start", "Drafts", "Build"]),
    windows: () => windows,
    physical: (d) => d.bounds,
    switch: (direction) => {
      changes.push(direction);
      active += direction;
    },
    focus: (w) => {
      changes.push(w.title);
      return true;
    },
    follow: () => {},
    foreground: () => 1n,
  };
  const run = (text, check = () => {}) =>
    navigate(work, workspaceCommand(text), {
      api,
      check,
      delay: async () => {},
    });
  return { work, changes, windows, api, run };
}
test("only list windows on allowed screens and the requested desktops", async () => {
  const { run, work, api } = fixture();
  assert.match(await run("list desktops"), /Editor/);
  assert.doesNotMatch(await run("list screens"), /Editor/);
  await run(`use desktop ${ids[2]}`);
  assert.match(
    await run("list screens"),
    /Studio.*id:80.*-1707,-200.*1.5×\nEditor/,
  );
  await run("use all screens");
  assert.equal(work.roaming, true);
  await run("use screen primary");
  assert.equal(work.roaming, false);
  work.choose(25);
  assert.doesNotMatch(await run("list desktops"), /Editor/);
  api.windows = () => {
    throw Error("unavailable");
  };
  assert.match(await run("list screens"), /primary/);
});
test("missing COM, lost foreground and changed window stop before further shortcuts", async () => {
  for (const fail of [
    ({ api }) =>
      (api.prepare = () => {
        throw Error("unavailable");
      }),
    ({ api }) => (api.foreground = () => null),
  ]) {
    const state = fixture();
    fail(state);
    await assert.rejects(state.run("next desktop"));
    assert.deepEqual(state.changes, []);
  }
  const { run, changes, api, windows } = fixture();
  api.follow = () => windows[0].pid++;
  await assert.rejects(run("use window Editor"), /target changed/);
  assert.deepEqual(changes, [1]);
});
test("Windows desktop index, name, direction, current flag and window targeting", async () => {
  const { work, changes, run } = fixture();
  assert.match(await run("list desktops"), /1.*Start.*current/i);
  await run("switch to desktop Drafts");
  await run("previous desktop");
  await run("next desktop");
  await run("use desktop 1");
  await run("use window Editor");
  assert.deepEqual(changes, [1, -1, 1, -1, 1, 1, "Editor"]);
  assert.equal(work.display().id, 80);
  await assert.rejects(run("next desktop"));
});
test("ambiguous windows, unknown desktops, unsupported OS and missing APIs fail closed", async () => {
  const { work, windows, changes, run, api } = fixture();
  assert.equal(windowsWorkspace("linux"), null);
  assert.throws(() => desktops(ids, "unknown", []));
  assert.throws(() => desktops([ids[0], ids[0]], ids[0], []));
  windows.push({ ...windows[0], handle: 99n });
  await assert.rejects(run("use window Editor"));
  await assert.rejects(run("use desktop 0"));
  api.list = () => null;
  await assert.rejects(run("next desktop"));
  await assert.rejects(
    navigate(work, workspaceCommand("list desktops"), {
      api: null,
      check: () => {},
    }),
  );
  assert.deepEqual(changes, []);
});
test("cancellation, unexpected desktop, and lock prevent later input", async () => {
  const { api, changes, run, work } = fixture();
  work.choose(25);
  await assert.rejects(run("use window Editor"));
  assert.deepEqual(changes, []);
  await assert.rejects(
    run("use desktop 3", () => {
      if (changes.length) throw Error("Cancelled");
    }),
  );
  assert.deepEqual(changes, [1]);
  api.switch = () => changes.push("attempt");
  await assert.rejects(run("next desktop"));
  assert.deepEqual(changes, [1, "attempt"]);
});
test("drag endpoints use each physical origin and scale once, including last pixel", () => {
  const { work } = setup();
  work.target("left");
  const boxes = {
    80: { x: -2560, y: -300, width: 2560, height: 1440 },
    37: { x: 2560, y: 125, width: 2000, height: 1200 },
  };
  const [start, end] = dragPoints(
    work,
    workspaceCommand("drag 500,500 to screen right 1000,1000"),
    (d) => boxes[d.id],
  );
  assert.deepEqual(start, { x: -1280, y: 420 });
  assert.deepEqual(end, { x: 4559, y: 1324 });
  const events = windowsDrag(start, end, [-2560, -300, 7120, 1740]);
  assert.equal(events.readUInt32LE(60), 2);
  assert.equal(events.readUInt32LE(events.length - 20), 4);
  assert.throws(() =>
    windowsDrag(start, { x: 4560, y: 125 }, [-2560, -300, 7120, 1740]),
  );
  const frame = coords.metadata({
    ...boxes[80],
    monitorId: 80,
    imageWidth: 1280,
    imageHeight: 720,
    dpiScale: 1.5,
  });
  assert.deepEqual(
    coords.toPhysical(frame, { x: 640, y: 360 }, "image"),
    start,
  );
  coords.invalidateDisplays();
  assert.throws(() => coords.toPhysical(frame, { x: 0, y: 0 }));
});
