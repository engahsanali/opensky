const { test } = require("node:test");
const assert = require("node:assert/strict");
const { controlMap, hints } = require("../app/controls/map");
const { createAdapter } = require("../app/controls/windows");
const { createAppResolver } = require("../app/windows-apps");
const { createScreen } = require("../app/headless/capture");
const bounds = { x: 0, y: 0, width: 1000, height: 1000 };
const window = "a".repeat(64);
const row = {
  id: "b".repeat(64),
  name: "Search",
  role: "edit",
  enabled: true,
  focusable: true,
  writable: true,
  x: 10,
  y: 10,
  width: 60,
  height: 20,
};
test("semantic map ranks focused and task-relevant controls beyond the first 48", () => {
  const roles =
    "edit combobox list listitem document tree treeitem table datagrid slider scrollbar window dialog button link tab menuitem checkbox radio switch".split(
      " ",
    );
  const controls = roles.map((role, i) => ({ ...row, role, id: String(i) }));
  const items = controlMap({ window, controls }, bounds);
  assert.deepEqual(new Set(items.map((c) => c.role)), new Set(roles));
  assert.deepEqual(items[0].bounds, [10, 10, 70, 30]);
  assert.deepEqual(items[0].actions, ["focus", "setValue"]);
  const many = Array.from({ length: 80 }, (_, i) => ({
    ...row,
    role: "button",
    id: String(i),
    name: "Item " + i,
    focused: i === 79,
  }));
  many.push(row);
  const ranked = controlMap({ window, controls: many }, bounds, "setValue");
  assert.equal(ranked[0].id, "c80");
  assert.equal(ranked[1].name, "Search");
  assert.ok(hints(ranked).indexOf("Item 79") < hints(ranked).indexOf("Item 0"));
});
test("password values and names stay out of local and shared records", async () => {
  const secret = {
    ...row,
    name: "private",
    value: "private",
    isPassword: true,
  };
  const adapter = createAdapter(assert.fail, {
    daemon: () => ({
      connected: true,
      request: async () => ({ window, controls: [secret] }),
    }),
  });
  const snapshot = await adapter.snapshot();
  const items = controlMap(snapshot, bounds);
  assert.deepEqual(items[0].actions, ["focus"]);
  assert.equal(hints(items), "");
  assert.doesNotMatch(
    JSON.stringify([
      snapshot,
      items,
      controlMap({ window, controls: [secret] }, bounds),
    ]),
    /private/,
  );
  assert.equal(
    await adapter.setValue({ window, control: secret, value: "x" }),
    false,
  );
});
test("semantic daemon operations work locally with either sharing setting and stop on takeover", async () => {
  for (const shareControls of [true, false]) {
    const calls = [];
    const adapter = createAdapter(assert.fail, {
      daemon: () => ({
        connected: true,
        request: async (method) => {
          calls.push(method);
          return true;
        },
      }),
    });
    const target = { window, control: row, shareControls };
    assert.equal(await adapter.focus(target), true);
    assert.equal(await adapter.setValue({ ...target, value: "text" }), true);
    assert.equal(
      await adapter.invoke({ ...target, control: { ...row, role: "button" } }),
      true,
    );
    assert.equal(await adapter.focus({ ...target, check: () => false }), false);
    assert.deepEqual(calls, ["focus", "setValue", "invoke"]);
  }
});
const env = { SystemRoot: "C:\\Windows", PATH: "D:\\Tools" };
const file = "D:\\Apps\\chrome.exe";
test("resolution prefers explicit paths then HKCU, HKLM, exact shortcuts and PATH", async () => {
  const rows = [
    { tier: "shortcut", name: "Google Chrome", file },
    { tier: "HKLM", name: "chrome.exe", file: "C:\\Machine\\chrome.exe" },
    { tier: "HKCU", name: "chrome.exe", file: "C:\\User\\chrome.exe" },
  ];
  const resolver = createAppResolver({
    env,
    exists: () => true,
    scan: async () => rows,
  });
  assert.equal((await resolver.resolve(file)).file, file);
  while (rows.length) {
    assert.equal((await resolver.resolve("Chrome")).file, rows.at(-1).file);
    rows.pop();
    resolver.invalidate();
  }
  assert.equal(
    (await resolver.resolve("Google Chrome")).file,
    "D:\\Tools\\chrome.exe",
  );
});
test("AUMIDs require the registered package family and discovery expires or invalidates", async () => {
  let scans = 0,
    time = 0;
  const id = "Microsoft.WindowsCalculator_8wekyb3d8bbwe!Calculator";
  const resolver = createAppResolver({
    env,
    exists: () => true,
    installed: (family) => family === id.split("!")[0],
    now: () => time,
    ttl: 10,
    scan: async () => {
      scans++;
      return [{ tier: "package", name: "Calculator", id }];
    },
  });
  for (time of [0, 1, 11])
    assert.deepEqual((await resolver.resolve("calculator")).args, [
      "shell:AppsFolder\\" + id,
    ]);
  assert.equal(scans, 2);
  resolver.invalidate();
  await resolver.resolve("calculator");
  assert.equal(scans, 3);
});
test("ambiguous exact shortcuts fail closed, suffix lookalikes are ignored", async () => {
  const scan = async () =>
    ["A", "B"].map((dir) => ({
      tier: "shortcut",
      name: "Chrome",
      file: "D:\\" + dir + "\\chrome.exe",
    }));
  await assert.rejects(
    createAppResolver({ env, exists: () => true, scan }).resolve("chrome"),
    /Ambiguous/,
  );
  const resolver = createAppResolver({
    env,
    exists: () => true,
    scan: async () => [{ tier: "shortcut", name: "Chrome Beta", file }],
  });
  assert.equal(
    (await resolver.resolve("chrome")).file,
    "D:\\Tools\\chrome.exe",
  );
});
test("native capture preserves identity and metadata, failures give a sanitized diagnostic", async () => {
  const events = [];
  const image = {
    captureId: "native",
    timestamp: 123,
    physicalOriginX: 0,
    physicalOriginY: 0,
    physicalWidth: 1000,
    physicalHeight: 1000,
    imageWidth: 1000,
    imageHeight: 1000,
    dpiScale: 1.25,
    monitorId: "main",
    data: "QQ==",
  };
  const screen = createScreen({
    platform: "win32",
    native: { bounds: () => bounds },
    capture: async () => image,
    exec: assert.fail,
  });
  assert.equal(
    screen.captureMetadata(await screen.frame()).captureId,
    "native",
  );
  for (const capture of [
    async () => null,
    async () => {
      throw Error("private");
    },
    async () => ({}),
  ]) {
    const fallback = createScreen({
      platform: "win32",
      native: { bounds: () => bounds },
      capture,
      diagnostic: (m) => events.push(m),
      exec: async (file) => {
        assert.equal(file, "powershell.exe");
        return "QQ==";
      },
    });
    assert.equal(
      fallback.captureMetadata(
        await fallback.frame(events.length ? { aborted: false } : undefined),
      ).physicalWidth,
      1000,
    );
  }
  assert.equal(events.length, 3);
  for (const event of events) {
    assert.match(event, /PowerShell/);
    assert.doesNotMatch(event, /private/);
  }
});
