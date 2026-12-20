const { test } = require("node:test");
const assert = require("node:assert/strict");
const { browserURL, createBrowser } = require("../app/browser");

test("browser accepts explicit HTTPS URLs without credentials", () => {
  assert.equal(
    browserURL("https://EXAMPLE.org/Guide?a=b#topic"),
    "https://example.org/Guide?a=b#topic",
  );
  for (const raw of [
    undefined,
    {},
    "https:example.org",
    "http://example.org",
    "https://name:private@example.org",
    "https://@example.org",
    "data:text/html,hi",
    "file:///tmp/example",
    "javascript:alert(1)",
    "https://example.org/\nnext",
    "https://example.org\\@evil.test",
    "https://example.org/ remove",
    "https://" + "a".repeat(5000),
  ]) {
    assert.equal(browserURL(raw), null);
  }
});

test("no browser implicitly opens and no invalid request can open a tab", async () => {
  const tab = createBrowser();
  let called = false;
  assert.equal(tab.isOpen(), false);
  await assert.rejects(tab.open("file:///tmp/file"), { code: "refused" });
  await assert.rejects(
    tab.open("https://example.com", { signal: AbortSignal.abort() }),
    { code: "cancelled" },
  );
  await assert.rejects(
    tab.perform(
      { action: "click", name: "Continue" },
      {
        approve: () => {
          called = true;
          return true;
        },
        check: () => {},
      },
    ),
    { code: "missing" },
  );
  assert.equal(called, false);
  tab.cancel();
  tab.close();
  assert.equal(tab.isOpen(), false);
});

// No Electron dependency or real network. Drive the window boundary directly
// to verify that origin and permission checks also apply outside a command.
const { EventEmitter } = require("node:events");
function harness(load) {
  let partition, options, active;
  const callbacks = {};
  const disposed = [];
  const session = Object.assign(new EventEmitter(), {
    setPermissionCheckHandler(fn) {
      callbacks.permissions = fn;
    },
    setPermissionRequestHandler(fn) {
      callbacks.request = fn;
    },
    setDevicePermissionHandler(fn) {
      callbacks.device = fn;
    },
    setDisplayMediaRequestHandler(fn) {
      callbacks.display = fn;
    },
    webRequest: {
      onHeadersReceived(fn) {
        callbacks.headers = fn;
      },
      onBeforeRequest(fn) {
        callbacks.requestURL = fn;
      },
    },
    async closeAllConnections() {
      disposed.push("connections");
    },
    async clearData() {
      disposed.push("data");
    },
  });
  const wc = Object.assign(new EventEmitter(), {
    setWindowOpenHandler(fn) {
      callbacks.popup = fn;
    },
    setWebRTCIPHandlingPolicy() {},
    getURL: () => "https://example.org/",
    isLoadingMainFrame: () => false,
    isDestroyed: () => active?.isDestroyed(),
    debugger: { isAttached: () => false },
  });
  class Window extends EventEmitter {
    constructor(opts) {
      super();
      active = this;
      options = opts;
      this.webContents = wc;
    }
    removeMenu() {}
    show() {
      this.visible = true;
    }
    isVisible() {
      return this.visible;
    }
    isMinimized() {
      return false;
    }
    loadURL(url) {
      return load?.(url);
    }
    isDestroyed() {
      return !!this.destroyed;
    }
    destroy() {
      this.destroyed = true;
      this.emit("closed");
    }
  }
  const tab = createBrowser({
    BrowserWindow: Window,
    session: {
      fromPartition(id) {
        partition = id;
        return session;
      },
    },
  });
  return {
    tab,
    wc,
    callbacks,
    session,
    disposed,
    windows: () => ({ partition, options, active }),
  };
}

test("the private tab has no host bridge, site permissions, persistent storage or escape routes", async () => {
  const { tab, callbacks, session, disposed, windows, wc } = harness();
  await tab.open("https://example.org");
  const { partition, options } = windows();
  assert(!partition.startsWith("persist:"));
  assert.equal(options.title, "https://example.org");
  assert.equal(options.webPreferences.session, session);
  for (const key of [
    "sandbox",
    "contextIsolation",
    "webSecurity",
    "disableDialogs",
  ])
    assert.equal(options.webPreferences[key], true);
  for (const key of [
    "devTools",
    "webviewTag",
    "nodeIntegration",
    "nodeIntegrationInSubFrames",
    "nodeIntegrationInWorker",
    "navigateOnDragDrop",
  ])
    assert.equal(options.webPreferences[key], false);
  assert(!options.webPreferences.preload);
  assert.deepEqual(callbacks.popup(), { action: "deny" });
  assert.equal(callbacks.permissions(), false);
  assert.equal(callbacks.device(), false);
  let policy;
  callbacks.headers(
    {
      resourceType: "mainFrame",
      responseHeaders: { "content-security-policy": ["script-src 'none'"] },
    },
    (result) => {
      policy = result.responseHeaders["content-security-policy"];
    },
  );
  assert.equal(policy[0], "script-src 'none'");
  assert.match(policy[1], /frame-src 'none'/);
  assert.match(policy[1], /worker-src 'none'/);
  let request, display;
  callbacks.request(null, "media", (x) => (request = x));
  callbacks.display({}, (x) => (display = x));
  assert.equal(request, false);
  assert.deepEqual(display, {});
  for (const [url, blocked] of [
    ["https://example.org/doc", false],
    ["https://example.org.evil.invalid/", true],
    ["https://example.org:8000", true],
    ["http://example.org", true],
    ["https://person@example.org", true],
    ["file:///tmp", true],
    ["mailto:sample", true],
  ]) {
    let stopped;
    callbacks.requestURL(
      { url, resourceType: "xhr" },
      ({ cancel }) => (stopped = cancel),
    );
    assert.equal(stopped, blocked);
    for (const event of ["will-redirect", "will-frame-navigate"]) {
      let cancelled = false;
      wc.emit(event, {
        url,
        isMainFrame: true,
        preventDefault() {
          cancelled = true;
        },
      });
      assert.equal(cancelled, blocked);
    }
  }
  let downloaded = true;
  session.emit("will-download", {
    preventDefault() {
      downloaded = false;
    },
  });
  assert.equal(downloaded, false);
  tab.close();
  assert.deepEqual(disposed, ["connections", "data"]);
});

test("Stop while opening prevents a late page from showing and frees the session", async () => {
  const { promise, resolve } = Promise.withResolvers();
  const { tab, windows, disposed } = harness(() => promise);
  const signal = new AbortController();
  const opening = tab.open("https://example.org/", { signal: signal.signal });
  signal.abort();
  await assert.rejects(opening, { code: "cancelled" });
  resolve();
  await new Promise(setImmediate);
  assert(!windows().active.visible);
  assert(!tab.isOpen());
  assert.deepEqual(disposed, ["connections", "data"]);
});

test("browser errors never echo URL paths, private values or page-controlled errors", async () => {
  const { tab } = harness(async () => {
    throw Error("https://example.org/sample?private=example");
  });
  await assert.rejects(
    tab.open("https://example.org/sample?private=example"),
    (err) => err.code === "load" && !err.message.includes("example"),
  );
  assert(!tab.isOpen());
});

test("an invalid request, missing reviewer or stale foreground never reaches Chromium", async () => {
  const { tab, wc } = harness();
  await tab.open("https://example.org");
  let reviews = 0;
  let attached = 0;
  wc.debugger.attach = () => {
    attached++;
  };
  const options = {
    check: () => {},
    approve: () => {
      reviews++;
      return true;
    },
  };
  for (const step of [
    { action: "eval", name: "Save" },
    { action: "type", name: "Token", text: "word" },
    { action: "click", name: " " },
    { action: "type", name: "Search", text: "" },
    { action: "click", name: "Confirm", text: "word" },
  ])
    await assert.rejects(tab.perform(step, options), { code: "refused" });
  const valid = { action: "click", name: "Send" };
  await assert.rejects(tab.perform(valid, { check: options.check }), {
    code: "refused",
  });
  await assert.rejects(tab.perform(valid, { ...options, check: () => false }), {
    code: "cancelled",
  });
  await assert.rejects(
    tab.perform(valid, {
      ...options,
      check: () => wc.emit("before-input-event"),
    }),
    { code: "changed" },
  );
  assert.equal(attached, 0);
  assert.equal(reviews, 0);
  tab.close();
});
