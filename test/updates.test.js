const test = require("node:test");
const assert = require("node:assert/strict");
const {
  Updates,
  findUpdate,
  installsItself,
  verifyManifest,
} = require("../app/updates");
const { translate } = require("../app/i18n");
const release = (version, ...names) => ({
  tag_name: "v" + version,
  assets: names.map((name) => ({
    name: name.startsWith("latest") ? name : "Opensky-" + version + "-" + name,
    state: "uploaded",
  })),
});
const mac = release("0.10.1", "mac-arm64.zip", "latest-mac.yml");
const manifest = {
  version: "0.10.1",
  files: [
    {
      url: "Opensky-0.10.1-mac-arm64.zip",
      sha512: Buffer.alloc(64).toString("base64"),
    },
  ],
};
test("updates select the newest stable platform and architecture, even for split releases", () => {
  const list = [
    { ...mac, draft: true, tag_name: "v1.0.0" },
    { ...mac, prerelease: true, tag_name: "v2.0.0" },
    release("4.0.0-beta", "mac-arm64.zip"),
    release("0.9.9", "mac-arm64.zip"),
    mac,
    release(
      "0.9.1",
      "win-x64-Setup.exe",
      "latest.yml",
      "linux-x64.AppImage",
      "latest-linux.yml",
    ),
  ];
  const latest = (os, arch = "x64", version = "0.8.3") =>
    findUpdate(list, version, os, arch);
  assert.equal(latest("darwin", "arm64").version, "0.10.1");
  assert.equal(latest("darwin"), undefined);
  assert.equal(latest("darwin", "arm64", "0.10.1"), undefined);
  assert.equal(latest("win32").version, "0.9.1");
  assert.ok(latest("linux").automatic);
  assert.equal(latest("linux", "arm64"), undefined);
  assert.equal(latest("win32", "x64", "1.0.1"), undefined);
  assert.equal(
    findUpdate([release("0.8.8", "linux-x64.tar.gz")], "0.8.0", "linux", "x64")
      .automatic,
    false,
  );
});
test("manifest must match the selected version, filename and SHA-512 format", () => {
  const target = findUpdate([mac], "0.6.1", "darwin", "arm64");
  verifyManifest(manifest, target);
  for (const bad of [
    { version: "1.0.0" },
    { files: [] },
    { files: [{ ...manifest.files[0], sha512: "" }] },
    {
      files: [
        ...manifest.files,
        {
          url: "https://example.org/foo.zip",
          sha512: manifest.files[0].sha512,
        },
      ],
    },
  ])
    assert.throws(() => verifyManifest({ ...manifest, ...bad }, target));
});
function fixture(answers, overrides = {}) {
  const events = [];
  const engine = {
    on() {},
    setFeedURL(o) {
      events.push(o.url);
    },
    checkForUpdates: async () => ({
      isUpdateAvailable: true,
      updateInfo: manifest,
    }),
    downloadUpdate: async () => events.push("download"),
    quitAndInstall: () => events.push("install"),
  };
  const client = new Updates({
    app: { getVersion: () => "0.6.2", isPackaged: true },
    platform: "darwin",
    arch: "arm64",
    request: async (url) => {
      assert.match(
        url,
        /^https:\/\/api.github.com\/repos\/saadkamal\/opensky\/releases\?/,
      );
      return Response.json([mac]);
    },
    ask: async ({ action }) => {
      events.push(action || "OK");
      return answers.shift();
    },
    engine: () => engine,
    busy: () => false,
    installs: () => true,
    beforeRestart: () => events.push("stop"),
    ...overrides,
  });
  return { client, events, engine };
}
test("download and restart are separate user choices", async () => {
  const { client, events, engine } = fixture([false, true, false, true]);
  await client.check();
  assert.deepEqual(events, ["Download update"]);
  await client.check();
  assert.equal(engine.autoInstallOnAppQuit, false);
  assert.equal(engine.autoDownload, false);
  assert.ok(
    events.includes(
      "https://github.com/saadkamal/opensky/releases/download/v0.10.1/",
    ),
  );
  assert.ok(!events.includes("install"));
  await client.check();
  assert.equal(events.filter((e) => e === "download").length, 1);
  assert.deepEqual(events.slice(-2), ["stop", "install"]);
});
test("Chinese update prompts preserve version numbers and the choice to defer", async () => {
  for (const [locale, download] of [
    ["zh-Hans", "下载更新"],
    ["zh-Hant", "下載更新"],
  ]) {
    let prompt;
    const { client, events } = fixture([], {
      tr: (text, values) => translate(locale, text, values),
      ask: async (options) => {
        prompt = options;
        return false;
      },
    });
    await client.check();
    assert.equal(prompt.action, download);
    assert.match(prompt.title, /Opensky 0\.10\.1/);
    assert.match(prompt.text, /0\.6\.2/);
    assert.deepEqual(events, []);
  }
});
test("an active task blocks installation even if it starts inside the confirmation dialog", async () => {
  let n = 0;
  const { client, events } = fixture([true, true], { busy: () => ++n > 1 });
  await client.check();
  assert.ok(!events.includes("install"));
});
test("a source build only opens the official release page", async () => {
  let target;
  const { client, events } = fixture([true], {
    app: { getVersion: () => "0.6.2", isPackaged: false },
    shell: {
      openExternal: async (url) => {
        target = url;
      },
    },
  });
  client.schedule(true);
  assert.equal(client.enabled, false);
  await client.check();
  assert.equal(
    target,
    "https://github.com/saadkamal/opensky/releases/tag/v0.10.1",
  );
  assert.deepEqual(events, ["View release"]);
});
async function daily(answers = [], overrides = {}) {
  const offers = [];
  const all = fixture(answers, {
    offered: () => offers.push(all.client.offer?.version),
    ...overrides,
  });
  all.client.schedule(true);
  clearTimeout(all.client.launchTimer);
  clearInterval(all.client.timer);
  return { ...all, offers };
}
const address =
  "https://github.com/saadkamal/opensky/releases/download/v0.10.1/";
test("a daily check downloads quietly and then offers a restart", async () => {
  const shown = [];
  const { client, events, engine, offers } = await daily([], {
    progress: (text, percent) => percent !== undefined && shown.push(percent),
  });
  await client.check(false);
  // No question and no window. Quitting installs it, and nothing restarts.
  assert.deepEqual(events, [address, "download"]);
  assert.deepEqual(shown, []);
  assert.deepEqual(offers, ["0.10.1"]);
  assert.equal(engine.autoInstallOnAppQuit, true);
  // Later means until the next check, which doesn't download it again.
  client.later();
  assert.equal(client.offer, null);
  await client.check(false);
  assert.deepEqual(events, [address, "download"]);
  assert.equal(client.offer.version, "0.10.1");
  await client.restart();
  assert.deepEqual(events.slice(2), ["stop", "install"]);
});
test("quitting still installs the update after the timers stop", async () => {
  const { client, engine } = await daily();
  await client.check(false);
  client.close();
  assert.equal(engine.autoInstallOnAppQuit, true);
  client.schedule(false);
  assert.equal(engine.autoInstallOnAppQuit, false);
});
test("a restart waits until Opensky has nothing to do", async () => {
  let busy = true;
  const { client, events } = await daily([true], { busy: () => busy });
  await client.check(false);
  await client.restart();
  assert.deepEqual(events, [address, "download", "OK"]);
  busy = false;
  await client.restart();
  assert.deepEqual(events.slice(-2), ["stop", "install"]);
});
test("a copy that can’t replace itself gets a link and no download", async () => {
  let opened;
  const { client, events, offers } = await daily([], {
    installs: () => false,
    shell: { openExternal: async (url) => void (opened = url) },
  });
  await client.check(false);
  assert.deepEqual(events, []);
  assert.deepEqual(offers, ["0.10.1"]);
  assert.equal(client.ready, undefined);
  await client.restart();
  assert.deepEqual(events, []);
  await client.page();
  assert.equal(
    opened,
    "https://github.com/saadkamal/opensky/releases/tag/v0.10.1",
  );
});
test("Check now on a packaged copy that can’t install offers only the release page", async () => {
  const opened = [];
  const { client, events } = fixture([false, true], {
    installs: () => false,
    shell: { openExternal: async (url) => opened.push(url) },
  });
  await client.check();
  assert.deepEqual(events, ["View release"]);
  assert.deepEqual(opened, []);
  await client.check();
  assert.deepEqual(events, ["View release", "View release"]);
  assert.deepEqual(opened, [
    "https://github.com/saadkamal/opensky/releases/tag/v0.10.1",
  ]);
  assert.equal(client.ready, undefined);
});
test("a daily check that fails says nothing and tries again", async () => {
  const { client, events, engine, offers } = await daily();
  const { downloadUpdate } = engine;
  engine.downloadUpdate = async () => {
    throw Error("offline");
  };
  await client.check(false);
  assert.deepEqual(events, [address]);
  assert.deepEqual(offers, []);
  engine.downloadUpdate = downloadUpdate;
  await client.check(false);
  assert.deepEqual(offers, ["0.10.1"]);
});
test("Check now joins a download that already started", async () => {
  const shown = [];
  const file = Promise.withResolvers();
  const started = Promise.withResolvers();
  const { client, events, engine } = await daily([true], {
    progress: (text, percent) => shown.push([text, percent]),
  });
  engine.downloadUpdate = () => {
    started.resolve();
    return file.promise;
  };
  const check = client.check(false);
  await started.promise;
  shown.length = 0;
  await client.check();
  assert.deepEqual(shown, [["Getting Opensky 0.10.1", 0]]);
  file.resolve();
  await check;
  assert.deepEqual(events, [address, "Restart", "stop", "install"]);
});
test("a rejected update takes its offer back", async () => {
  let fail;
  const { client, engine, events, offers } = await daily();
  engine.on = (event, listener) => {
    if (event === "error") fail = listener;
  };
  await client.check(false);
  fail(Error("The signature doesn’t match"));
  assert.equal(client.ready, null);
  assert.equal(client.offer, null);
  assert.deepEqual(offers, ["0.10.1", undefined]);
  await client.restart();
  assert.deepEqual(events, [address, "download"]);
});
test("turning it off during the check stops before the download", async () => {
  const { client, events, offers } = await daily([], {
    request: async () => {
      client.schedule(false);
      return Response.json([mac]);
    },
  });
  await client.check(false);
  assert.deepEqual(events, []);
  assert.deepEqual(offers, []);
});
test("only an installed copy replaces itself", () => {
  const files = new Set([
    "/Programs/Opensky/Uninstall Opensky.exe",
    "/home/sam/Apps",
  ]);
  const installs = (platform, execPath, env = {}) =>
    installsItself({
      platform,
      execPath,
      env,
      exists: (file) => files.has(file.replaceAll("\\", "/")),
      writable: (folder) => files.has(folder),
    });
  const app = "Opensky.app/Contents/MacOS/Opensky";
  assert.ok(installs("darwin", "/Applications/" + app));
  // A disk image, or a download macOS runs from a read-only copy.
  assert.ok(!installs("darwin", "/Volumes/Opensky/" + app));
  assert.ok(!installs("darwin", "/private/var/x/AppTranslocation/1/d/" + app));
  assert.ok(installs("win32", "/Programs/Opensky/Opensky.exe"));
  assert.ok(!installs("win32", "/Downloads/Opensky/Opensky.exe"));
  const image = (folder) =>
    installs("linux", "/tmp/opensky", { APPIMAGE: folder + "/Opensky" });
  assert.ok(image("/home/sam/Apps"));
  assert.ok(!image("/opt"));
  assert.ok(!installs("linux", "/opt/opensky/opensky"));
});

test("GitHub hears nothing until Opensky has said it checks", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "setInterval"] });
  const asked = (choice, packaged = true) => {
    let requests = 0;
    const { client } = fixture([], {
      app: { getVersion: () => "0.8.0", isPackaged: packaged },
      request: async () => {
        requests++;
        return Response.json([]);
      },
    });
    return {
      client,
      start: () => client.schedule(choice),
      count: () => requests,
    };
  };
  // A missing value is someone who was never told. It starts the same way
  // from a click and at login, so neither may send anything.
  for (const [choice, first, tell] of [
    [undefined, 0, true],
    ["true", 0, true],
    [false, 0, false],
    [true, 1, false],
  ]) {
    const { client, start, count } = asked(choice);
    start();
    t.mock.timers.tick(30000);
    await new Promise(setImmediate);
    assert.equal(count(), first, String(choice));
    t.mock.timers.tick(24 * 60 * 60 * 1000);
    await new Promise(setImmediate);
    assert.equal(count(), first * 2, String(choice));
    assert.equal(client.shouldTell(choice), tell, String(choice));
    client.schedule(false);
  }
  const { client, start, count } = asked(true, false);
  start();
  t.mock.timers.tick(30000);
  assert.equal(count(), 0);
  assert.equal(client.shouldTell(undefined), false);
});

test("findUpdate skips malformed releases without aborting the check", () => {
  const found = findUpdate(
    [
      null,
      { tag_name: "v9.0.0" },
      { tag_name: "v9.1.0", assets: null },
      { tag_name: "v9.2.0", assets: [null, { state: "uploaded", name: 123 }] },
      mac,
    ],
    "0.6.2",
    "darwin",
    "arm64",
  );
  assert.equal(found.version, "0.10.1");
});

test("verifyManifest throws a manifest error for non-array or null-entry files", () => {
  const target = findUpdate([mac], "0.6.1", "darwin", "arm64");
  for (const bad of [
    { files: "not-an-array" },
    { files: {} },
    { files: [manifest.files[0], null] },
  ])
    assert.throws(
      () => verifyManifest({ ...manifest, ...bad }, target),
      /manifest does not match/,
    );
});

test("download progress ignores non-finite percentages and clamps valid ones", async () => {
  const listeners = new Map();
  const progress = [];
  const { client } = fixture([true, false], {
    progress: (text, percent) =>
      percent !== undefined && progress.push([text, percent]),
    engine: () => ({
      on(event, fn) {
        listeners.set(event, fn);
      },
      setFeedURL() {},
      checkForUpdates: async () => ({
        isUpdateAvailable: true,
        updateInfo: manifest,
      }),
      downloadUpdate: async () => {
        const emit = listeners.get("download-progress");
        emit(null);
        emit({ percent: null });
        emit({ percent: undefined });
        emit({ percent: NaN });
        emit({ percent: -5 });
        emit({ percent: 42.6 });
        emit({ percent: 120 });
      },
      quitAndInstall() {},
    }),
  });
  await client.check();
  // Once when the download starts, then for every valid number.
  const text = "Getting Opensky 0.10.1";
  assert.deepEqual(progress, [
    [text, 0],
    [text, 0],
    [text, 43],
    [text, 100],
  ]);
});

test("an updater error while the restart prompt is open invalidates its confirmation", async () => {
  const { client, engine, events } = fixture([true, false, false]);
  let fail;
  engine.on = (event, listener) => {
    if (event === "error") fail = listener;
  };
  await client.check();
  assert.ok(client.ready);

  const prompt = Promise.withResolvers();
  const { ask } = client;
  client.ask = (options) =>
    options.action === "Restart" ? prompt.promise : ask(options);
  const restart = client.check();
  fail(Error("Update unavailable"));
  prompt.resolve(true);
  await restart;

  assert.equal(client.ready, null);
  assert.ok(events.includes("View releases"));
  assert.ok(!events.includes("stop"));
  assert.ok(!events.includes("install"));
});
