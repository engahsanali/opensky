// Real, isolated Chromium. The HTTPS handler only serves this synthetic
// fixture. It never reaches a site, desktop input driver or model.
const assert = require("node:assert/strict");
const { app, BrowserWindow, session } = require("electron");
const { createBrowser } = require("../app/browser");
const { waitForFixturePaint } = require("./browser-fixture");
app.setPath("userData", process.argv[2]);
app.on("window-all-closed", () => {});
app.commandLine.appendSwitch("disable-background-networking");
const page = `<!doctype html><title>Untrusted page title</title>
<button id="go">Next</button><button>Same</button><button>Same</button>
<button disabled>Blocked</button><button hidden>Hidden</button>
<button onclick="window.open('https://other.invalid')">New tab</button>
<a href="https://other.invalid/">Other site</a>
<label>Query <input id="field" type="search"></label>
<textarea aria-label="Details"></textarea>
<input type="password" aria-label="Locked">
<button id="away" onclick="location.href='/next'">Continue</button>
<script>
 window.clicks=0;
 window.inputs=0;
 document.addEventListener("click",()=>window.clicks++);
 document.addEventListener("input",()=>window.inputs++);
</script>`;
const origin = "https://sample.invalid";
let isolated;
const browser = createBrowser({
  BrowserWindow,
  session: {
    fromPartition(...args) {
      isolated = session.fromPartition(...args);
      isolated.protocol.handle("https", (request) => {
        if (new URL(request.url).origin !== origin)
          return new Response(null, { status: 403 });
        return new Response(page, {
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      });
      return isolated;
    },
  },
});
const click = (name) => ({ action: "click", name });
const type = (name, text) => ({ action: "type", name, text });
const run = (step, approve, options) =>
  browser.perform(step, { check: () => {}, approve, ...options });
const timer = setTimeout(() => {
  console.error("Browser smoke timeout");
  app.exit(1);
}, 50000);
async function test() {
  await browser.open(origin);
  assert.equal(browser.isOpen(), true);
  await assert.rejects(browser.open(origin), { code: "refused" });
  const [win] = BrowserWindow.getAllWindows();
  const wc = win.webContents;
  const evalFixture = (src) => wc.executeJavaScript(src);
  await waitForFixturePaint(wc);
  assert.equal(win.getTitle(), origin);
  assert.notEqual(isolated, session.defaultSession);
  assert.equal(isolated.isPersistent(), false);
  assert.equal(
    await evalFixture(
      "typeof require + ':' + typeof process + ':' + typeof sky",
    ),
    "undefined:undefined:undefined",
  );
  assert.equal(await evalFixture("Notification.permission"), "denied");
  let calls = 0;
  const approve = async ({ name, frame, origin: site, role, x, y }) => {
    calls++;
    assert.equal(site, origin);
    if (role === "field") assert.equal(frame, undefined);
    else {
      assert.match(frame, /^data:image\/png;base64,/);
      assert(x > 0 && x < 1000 && y > 0 && y < 1000);
    }
    return true;
  };
  for (const step of [
    click("Missing"),
    click("Same"),
    click("Hidden"),
    click("Blocked"),
    click("Other site"),
    type("Locked", "sample"),
  ])
    await assert.rejects(run(step, approve), { code: "ambiguous" });
  assert.equal(calls, 0);
  console.log(
    "Isolated origin, denied permissions, ambiguous and unsafe targets",
  );
  // A missing preview must stop before review, with no retry or input.
  const capture = wc.capturePage;
  let captures = 0;
  try {
    wc.capturePage = async () => {
      captures++;
      throw Error("UnknownVizError");
    };
    await assert.rejects(run(click("Next"), approve), { code: "changed" });
  } finally {
    wc.capturePage = capture;
  }
  assert.equal(captures, 1);
  assert.equal(calls, 0);
  assert.equal(await evalFixture("clicks"), 0);
  assert(!wc.debugger.isAttached());
  let refusals = 0;
  await assert.rejects(
    run(click("Next"), ({ frame }) => {
      refusals++;
      assert.match(frame, /^data:image\/png;base64,/);
      return false;
    }),
    { code: "cancelled" },
  );
  assert.equal(refusals, 1);
  assert.equal(await evalFixture("clicks"), 0);
  const foreground = new BrowserWindow({
    show: false,
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  await foreground.loadURL("about:blank");
  foreground.show();
  const hadFocus = win.isFocused();
  await run(click("Next"), approve);
  assert.equal(await evalFixture("clicks"), 1);
  const words = "only data \u2014 '); window.clicks++; (";
  await run(type("Query", words), approve);
  assert.deepEqual(await evalFixture("[field.value,inputs,clicks]"), [
    words,
    1,
    1,
  ]);
  await run(type("Details", "two\nlines"), approve);
  assert.deepEqual(
    await evalFixture("[document.querySelector('textarea').value,inputs]"),
    ["two\nlines", 2],
  );
  if (!hadFocus) assert(!win.isFocused());
  foreground.destroy();
  console.log("One dispatch per approval, exact text as data, no focus change");
  for (const change of [
    "go.replaceWith(go.cloneNode(true))",
    "go.style.marginLeft='10px'",
    "go.style.color='blue'",
    "go.insertAdjacentHTML('afterend','<button id=copy>Next</button>')",
  ]) {
    await assert.rejects(
      run(click("Next"), async () => {
        await evalFixture(change);
        return true;
      }),
      { code: "changed" },
    );
  }
  await evalFixture("document.querySelector('#copy').remove()");
  await assert.rejects(
    run(click("Next"), async () => {
      await evalFixture("go.dispatchEvent(new Event('pointerdown'))");
      return true;
    }),
    { code: "changed" },
  );
  const moved = new Promise((resolve) =>
    wc.once("did-navigate-in-page", resolve),
  );
  await assert.rejects(
    run(click("Next"), async () => {
      await evalFixture("history.pushState({},'', '/changed')");
      return true;
    }),
    { code: "changed" },
  );
  await moved;
  await assert.rejects(
    run(click("Next"), async () => {
      browser.cancel();
      return true;
    }),
    { code: "cancelled" },
  );
  const signal = new AbortController();
  const review = Promise.withResolvers();
  const entered = Promise.withResolvers();
  const blocked = run(
    click("Next"),
    () => {
      entered.resolve();
      return review.promise;
    },
    { signal: signal.signal },
  );
  await entered.promise;
  await assert.rejects(run(click("Next"), approve), { code: "refused" });
  signal.abort();
  await assert.rejects(blocked, { code: "cancelled" });
  review.resolve(true);
  assert.equal(await evalFixture("clicks"), 1);
  assert(!wc.debugger.isAttached());
  console.log(
    "Replacement, movement, redraw, duplication, takeover, navigation and Stop prevent dispatch",
  );
  await run(click("New tab"), approve);
  assert.equal(BrowserWindow.getAllWindows().length, 1);
  await evalFixture("location.href='https://other.invalid/'");
  await new Promise((resolve) => setTimeout(resolve, 100));
  assert.equal(new URL(wc.getURL()).origin, origin);
  const ready = new Promise((resolve) => wc.once("did-finish-load", resolve));
  await run(click("Continue"), approve);
  await ready;
  assert.equal(wc.getURL(), origin + "/next");
  await waitForFixturePaint(wc);
  await evalFixture(
    "sessionStorage.setItem('sample','yes');localStorage.setItem('sample','yes')",
  );
  const closed = run(click("Next"), () => {
    browser.close();
    return true;
  });
  await assert.rejects(closed, { code: "cancelled" });
  assert(!browser.isOpen());
  await browser.open(origin);
  const [fresh] = BrowserWindow.getAllWindows();
  assert.equal(
    await fresh.webContents.executeJavaScript(
      "localStorage.getItem('sample') || sessionStorage.getItem('sample')",
    ),
    null,
  );
  browser.close();
  console.log(
    "Only same-origin navigation, no popups, close cancels and drops site data",
  );
}
app
  .whenReady()
  .then(test)
  .then(
    () => finish(0),
    (error) => {
      console.error(error);
      finish(1);
    },
  );
function finish(code) {
  clearTimeout(timer);
  browser.close();
  app.exit(code);
}
