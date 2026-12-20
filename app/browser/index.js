const { randomUUID } = require("node:crypto");
const { cleanName } = require("../controls/map");
const { locate } = require("./control");

// All errors that cross into the bar are fixed codes. Chromium exceptions
// may contain URLs, field data or page-controlled text.
class BrowserError extends Error {
  constructor(code) {
    super("Browser action stopped");
    this.code = code;
  }
}
function fail(code) {
  throw new BrowserError(code);
}

function browserURL(raw) {
  if (
    typeof raw !== "string" ||
    raw.length > 4096 ||
    /[\s\\\p{Cc}\p{Cf}]/u.test(raw) ||
    !/^https:\/\/[^/?#]+/i.test(raw) ||
    /^https:\/\/[^/?#]*@/i.test(raw)
  )
    return null;
  try {
    const url = new URL(raw);
    if (
      url.protocol === "https:" &&
      url.hostname &&
      !url.username &&
      !url.password
    )
      return url.href;
  } catch {}
  return null;
}
function sameOrigin(raw, origin) {
  const url = browserURL(raw);
  return !!url && new URL(url).origin === origin;
}

function windowFor({ BrowserWindow, session }, origin) {
  const isolated = session.fromPartition("browser-" + randomUUID(), {
    cache: false,
  });
  isolated.setPermissionCheckHandler(() => false);
  isolated.setPermissionRequestHandler((_wc, _permission, deny) => deny(false));
  isolated.setDevicePermissionHandler(() => false);
  isolated.setDisplayMediaRequestHandler((_req, deny) => deny({}));
  isolated.on("will-download", (event) => event.preventDefault());
  isolated.webRequest.onBeforeRequest(({ url, resourceType }, done) => {
    done({ cancel: resourceType === "subFrame" || !sameOrigin(url, origin) });
  });
  // Keep the site's own policy too. No embedded pages, service workers or
  // cross-origin form posts, including when no browser command is active.
  isolated.webRequest.onHeadersReceived((details, done) => {
    if (details.resourceType !== "mainFrame") return done({});
    const headers = details.responseHeaders ?? {};
    const policy =
      Object.keys(headers).find(
        (key) => key.toLowerCase() === "content-security-policy",
      ) ?? "Content-Security-Policy";
    const limits =
      "frame-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; connect-src 'self'";
    done({
      responseHeaders: {
        ...headers,
        [policy]: [...(headers[policy] ?? []), limits],
      },
    });
  });
  const win = new BrowserWindow({
    title: origin,
    show: false,
    autoHideMenuBar: true,
    fullscreenable: false,
    webPreferences: {
      session: isolated,
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      nodeIntegrationInSubFrames: false,
      webviewTag: false,
      devTools: false,
      navigateOnDragDrop: false,
      disableDialogs: true,
      spellcheck: false,
      backgroundThrottling: false,
      webSecurity: true,
      allowRunningInsecureContent: false,
    },
  });
  const wc = win.webContents;
  win.removeMenu();
  win.on("page-title-updated", (event) => event.preventDefault());
  wc.setWindowOpenHandler(() => ({ action: "deny" }));
  wc.on("will-attach-webview", (event) => event.preventDefault());
  wc.on("will-prevent-unload", (event) => event.preventDefault());
  wc.on("login", (event, _details, _info, callback) => {
    event.preventDefault();
    callback();
  });
  wc.on("select-client-certificate", (event, _url, _choices, callback) => {
    event.preventDefault();
    callback();
  });
  wc.on("select-bluetooth-device", (event, _devices, callback) => {
    event.preventDefault();
    callback("");
  });
  wc.setWebRTCIPHandlingPolicy("disable_non_proxied_udp");
  const guard = (event) => {
    if (!event.isMainFrame || !sameOrigin(event.url, origin))
      event.preventDefault();
  };
  wc.on("will-frame-navigate", guard);
  wc.on("will-redirect", guard);
  wc.on("did-navigate", (_event, url) => {
    if (!sameOrigin(url, origin)) win.destroy();
  });
  win.once("closed", () => {
    isolated.closeAllConnections().catch(() => {});
    isolated.clearData().catch(() => {});
  });
  return win;
}

// No debugger socket or general script API. This connection exists only
// while checking one control in this one WebContents. The private world
// holds the node reference. Parameters are CDP data, never source text.
async function locateControl(debuggerClient, action, name, origin, wait) {
  const { frameTree } = await wait(
    debuggerClient.sendCommand("Page.getFrameTree"),
  );
  const { executionContextId } = await wait(
    debuggerClient.sendCommand("Page.createIsolatedWorld", {
      frameId: frameTree.frame.id,
      worldName: "Opensky controls",
    }),
  );
  const { result } = await wait(
    debuggerClient.sendCommand("Runtime.callFunctionOn", {
      executionContextId,
      functionDeclaration: locate.toString(),
      arguments: [action, name, origin].map((value) => ({ value })),
    }),
  );
  if (result?.subtype === "error" || !result?.objectId) fail("ambiguous");
  const call = async (fn, ...values) => {
    const answer = await wait(
      debuggerClient.sendCommand("Runtime.callFunctionOn", {
        objectId: result.objectId,
        functionDeclaration: fn.toString(),
        arguments: values.map((value) => ({ value })),
        returnByValue: true,
      }),
    );
    if (answer.exceptionDetails) fail("changed");
    return answer.result.value;
  };
  return {
    describe: () =>
      call(function () {
        return this.describe();
      }),
    commit: (text) =>
      call(
        function (words, until) {
          return this.commit(words, until);
        },
        text,
        Date.now() + 500,
      ),
    release: () =>
      call(function () {
        this.release();
      }),
  };
}

// Only the small region around a click goes to the local approval window.
// Coordinates are thousandths relative to that region, just like the desktop.
async function preview(wc, box, wait) {
  const { x, y, width, height, viewportWidth, viewportHeight } = box;
  const size = wc.getOwnerBrowserWindow().getContentBounds();
  const sx = size.width / viewportWidth,
    sy = size.height / viewportHeight;
  const cx = (x + width / 2) * sx,
    cy = (y + height / 2) * sy;
  const w = Math.min(size.width, 240),
    h = Math.min(size.height, 108);
  const area = {
    x: Math.min(size.width - w, Math.max(0, Math.round(cx - w / 2))),
    y: Math.min(size.height - h, Math.max(0, Math.round(cy - h / 2))),
    width: w,
    height: h,
  };
  const picture = await wait(wc.capturePage(area, { stayHidden: true }));
  if (picture.isEmpty()) fail("changed");
  return {
    frame: picture.toDataURL(),
    x: Math.round((1000 * (cx - area.x)) / w),
    y: Math.round((1000 * (cy - area.y)) / h),
    w: Math.round((1000 * width * sx) / w),
    h: Math.round((1000 * height * sy) / h),
  };
}

function createBrowser(electron) {
  let current, pending;
  function isOpen() {
    return !!current && !current.win.isDestroyed();
  }
  function cancel() {
    pending?.abort(new BrowserError("cancelled"));
  }
  function close() {
    cancel();
    if (isOpen()) current.win.destroy();
    current = undefined;
  }

  async function operation(signal, code, run) {
    if (signal?.aborted) fail("cancelled");
    if (pending) fail("refused");
    const controller = (pending = new AbortController());
    const timeout = setTimeout(
      () => controller.abort(new BrowserError(code)),
      30000,
    );
    signal?.addEventListener("abort", cancel, { once: true });
    const { promise: aborted, resolve: stop } = Promise.withResolvers();
    controller.signal.addEventListener("abort", stop, { once: true });
    const wait = async (promise) => {
      const result = await Promise.race([promise, aborted]);
      controller.signal.throwIfAborted();
      return result;
    };
    try {
      return await run(controller, wait);
    } catch (error) {
      if (controller.signal.aborted) throw controller.signal.reason;
      if (error instanceof BrowserError) throw error;
      fail(code);
    } finally {
      clearTimeout(timeout);
      signal?.removeEventListener("abort", cancel);
      controller.signal.removeEventListener("abort", stop);
      pending = undefined;
    }
  }

  async function open(raw, { signal } = {}) {
    const url = browserURL(raw);
    if (!url || isOpen()) fail("refused");
    const origin = new URL(url).origin;
    return operation(signal, "load", async (controller, wait) => {
      const win = windowFor(electron || require("electron"), origin);
      const tab = (current = { win, origin });
      win.once("closed", () => {
        if (current === tab) {
          current = undefined;
          cancel();
        }
      });
      try {
        await wait(win.loadURL(url));
        controller.signal.throwIfAborted();
        if (current !== tab || !sameOrigin(win.webContents.getURL(), origin))
          fail("load");
        win.show();
        return true;
      } catch (error) {
        if (current === tab) current = undefined;
        if (!win.isDestroyed()) win.destroy();
        throw error;
      }
    });
  }

  async function perform(step, { signal, check, approve } = {}) {
    if (!isOpen()) fail("missing");
    const { action, name, text } = step ?? {};
    if (
      !cleanName(name) ||
      !["click", "type"].includes(action) ||
      (action === "click"
        ? text !== undefined
        : typeof text !== "string" ||
          !text.length ||
          text.length > 5000 ||
          /[\0\r]/.test(text)) ||
      typeof check !== "function" ||
      typeof approve !== "function"
    )
      fail("refused");
    const tab = current;
    const { win, origin } = tab;
    const wc = win.webContents;
    return operation(signal, "changed", async (controller, wait) => {
      const local = controller.signal;
      const changed = () => controller.abort(new BrowserError("changed"));
      const mouse = (_event, input) => {
        if (["mouseDown", "mouseWheel"].includes(input.type)) changed();
      };
      const client = wc.debugger;
      const started = wc.getURL();
      if (client.isAttached()) fail("refused");
      function validate() {
        local.throwIfAborted();
        if (
          current !== tab ||
          win.isDestroyed() ||
          !win.isVisible() ||
          win.isMinimized() ||
          wc.isDestroyed() ||
          wc.isLoadingMainFrame() ||
          wc.getURL() !== started ||
          !sameOrigin(started, origin)
        )
          fail("changed");
      }
      const checkpoint = async () => {
        validate();
        if ((await wait(check())) === false) fail("cancelled");
        validate();
      };
      const events = [
        ["before-input-event", changed],
        ["before-mouse-event", mouse],
        ["did-start-navigation", changed],
        ["did-navigate-in-page", changed],
        ["render-process-gone", changed],
      ];
      for (const [event, fn] of events) wc.on(event, fn);
      let control,
        attached = false;
      try {
        await checkpoint();
        validate();
        if (client.isAttached()) fail("refused");
        client.attach("1.3");
        attached = true;
        control = await locateControl(client, action, name, origin, wait);
        const info = await control.describe();
        if (!info) fail("changed");
        const picture = action === "click" ? await preview(wc, info, wait) : {};
        await checkpoint();
        const yes = await wait(
          approve({
            action,
            name,
            text,
            role: info.role,
            origin,
            signal: local,
            ...picture,
          }),
        );
        local.throwIfAborted();
        if (yes !== true) fail("cancelled");
        await checkpoint();
        if (
          action === "click" &&
          (await preview(wc, info, wait)).frame !== picture.frame
        )
          fail("changed");
        await checkpoint();
        // No await between the last cancellation check and dispatch. The
        // isolated world rechecks the same DOM node in the dispatch task.
        validate();
        if ((await control.commit(text ?? null)) !== true) fail("changed");
        return true;
      } finally {
        for (const [event, fn] of events) wc.removeListener(event, fn);
        if (attached && !wc.isDestroyed() && client.isAttached()) {
          if (control) control.release().catch(() => {});
          client.detach();
        }
      }
    });
  }
  return { open, perform, cancel, close, isOpen };
}

module.exports = { createBrowser, browserURL };
