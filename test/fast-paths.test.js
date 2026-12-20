const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createFrameEncoder, drawScreen } = require("../app/screen-sample");
const { local, validate, navigation } = require("../app/commands");
const { browserCommand } = require("../app/browser-commands");
const { createAppResolver } = require("../app/windows-apps");

function fixture() {
  const pending = [];
  let pixel = 1;
  const canvas = {
    width: 2,
    height: 1,
    getContext: () => ({
      drawImage() {},
      getImageData: () => ({ data: new Uint32Array([0, pixel]) }),
    }),
    toBlob(done, type, quality) {
      assert.equal(type, "image/jpeg");
      assert.equal(quality, 0.78);
      // Node 24 lacks Chromium's Uint8Array.toBase64().
      pending.push((value) => {
        const toBase64 = () => Buffer.from(value).toString("base64");
        done(value && { bytes: async () => ({ toBase64 }) });
      });
    },
  };
  const encoder = createFrameEncoder();
  return {
    canvas,
    pending,
    encoder,
    read(value, arg) {
      pixel = value;
      return encoder.encode(canvas, arg);
    },
  };
}

const url = (text) =>
  "data:image/jpeg;base64," + Buffer.from(text).toString("base64");

test("full reads share only identical snapshots, even when JPEGs finish out of order", async () => {
  const { read, pending, canvas } = fixture();
  const first = read(1);
  const duplicate = read(1);
  const changed = read(2);
  assert.equal(pending.length, 2);
  pending[1]("new");
  assert.equal((await changed).image, url("new"));
  pending[0]("old");
  assert.equal((await first).image, url("old"));
  assert.equal((await duplicate).image, url("old"));
  assert.equal((await read(2)).image, url("new"));
  canvas.width = 1;
  canvas.height = 2;
  const rotated = read(2);
  assert.equal(pending.length, 3);
  pending[2]("rotated");
  assert.equal((await rotated).image, url("rotated"));
});

test("cancellation discards pending encodes, failures retry, prefetch survives unrelated reads", async () => {
  const { read, pending, encoder } = fixture();
  const stopped = read(1);
  encoder.clear();
  pending[0]("discard");
  await assert.rejects(stopped, /Cancelled/);
  const failed = read(1);
  pending[1](null);
  await assert.rejects(failed);
  const sample = read(1, { prefetch: 7 });
  pending[2]("sample");
  await sample;
  const other = read(3);
  pending[3]("other");
  await other;
  assert.equal((await read(1, { validate: 7 })).image, url("sample"));
  assert.equal(pending.length, 4);
});

test("successive speech prefetches rebind identical pixels to the latest request", async () => {
  const { read, pending } = fixture();
  const first = read(2, { prefetch: 1 });
  const second = read(2, { prefetch: 2 });
  assert.equal(pending.length, 1);
  pending[0]("shared");
  await Promise.all([first, second]);
  assert.equal((await read(2, { validate: 2 })).image, url("shared"));
  assert.equal(pending.length, 1);
  const changed = read(3, { prefetch: 3 });
  pending[1]("different");
  assert.equal((await changed).image, url("different"));
});

test("only an explicit 1024 cap reduces full frames; never upscale", () => {
  const canvas = { getContext: () => ({ drawImage() {} }) };
  for (const [width, height, cap, expected] of [
    [1920, 1080, 1024, [1024, 576]],
    [1080, 1920, 1024, [576, 1024]],
    [800, 600, 1024, [800, 600]],
    [1920, 1080, undefined, [1440, 810]],
    [1920, 1080, 4096, [1440, 810]],
  ]) {
    drawScreen(canvas, {}, { x: 0, y: 0, width, height }, false, () => {}, cap);
    assert.deepEqual([canvas.width, canvas.height], expected);
  }
});

test("exact Windows phrases produce one validated shortcut or a fixed app", async () => {
  for (const [phrase, text] of [
    ["show the desktop", "meta+d"],
    ["open task view", "meta+tab"],
    ["maximize this window", "meta+up"],
    ["snap window left", "meta+left"],
    ["snap window right", "meta+right"],
    ["show browser downloads", "primary+j"],
    ["show browser history", "primary+h"],
    ["switch to the first tab", "primary+1"],
  ]) {
    const step = local(`Please ${phrase}.`, "en", "win32");
    assert.deepEqual(step, { action: "press", text });
    validate([step]);
    assert.equal(browserCommand(phrase), undefined);
    if (process.platform === "win32") assert.ok(navigation(step), phrase);
    assert.equal(local(phrase + " and send", "en", "win32"), undefined);
    assert.equal(local(phrase, "en", "darwin"), undefined);
  }
  const resolver = createAppResolver({
    env: { ProgramFiles: "C:\\Programs", SystemRoot: "C:\\Windows" },
    exists: () => true,
    scan: assert.fail,
  });
  for (const [label, text, file] of [
    [
      "Mozilla Firefox",
      "firefox",
      "C:\\Programs\\Mozilla Firefox\\firefox.exe",
    ],
    ["Task Manager", "task manager", "C:\\Windows\\System32\\Taskmgr.exe"],
    [
      "Microsoft PowerPoint",
      "powerpoint",
      "C:\\Programs\\Microsoft Office\\root\\Office16\\POWERPNT.EXE",
    ],
  ]) {
    assert.deepEqual(local("open " + label, "en", "win32"), {
      action: "open",
      text,
    });
    assert.deepEqual(await resolver.resolve(text), { file, args: [] });
    assert.equal(local("open " + label, "en", "linux"), undefined);
  }
  for (const phrase of [
    "don't show desktop",
    "close window",
    "open browser history",
    "open browser downloads",
    "open firefox --private",
    "open task manager & calc",
    "next desktop",
    "switch to desktop 2",
  ])
    assert.equal(local(phrase, "en", "win32"), undefined);
});
