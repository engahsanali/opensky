// Exercise the bar, main process, isolated site and approval panel together.
// Serve the only page from memory. The desktop, screen and provider stay out.
const assert = require("node:assert/strict");
const { setTimeout: wait } = require("node:timers/promises");
const {
  BrowserWindow,
  ipcMain,
  desktopCapturer,
  session,
} = require("electron");
const { reviewing } = require("../app/controls/review");
const { waitForFixturePaint } = require("./browser-fixture");

module.exports = async function checkBrowserCommands({
  send,
  check,
  run,
  driver,
  until,
}) {
  const origin = "https://library.invalid";
  const url = origin + "/search";
  const fixture = `<!doctype html><title>Untrusted title</title>
    <label>Search <input type="search" id="query" value="old contents"></label>
    <button id="find">Find</button><button>Same</button><button>Same</button>
    <script>
      window.clicks = window.inputs = 0;
      document.addEventListener("input", () => window.inputs++);
      document.getElementById("find").onclick = () => window.clicks++;
    </script>`;
  let site;
  const unexpected = [];
  const reject = () => {
    unexpected.push("Unexpected network, capture or desktop input");
    throw Error(unexpected[0]);
  };
  const original = {
    fetch: global.fetch,
    sources: desktopCapturer.getSources,
    partition: session.fromPartition,
    review: await run("prefs.reviewMode"),
  };
  const saved = {};
  const done = () => check('!busy && mode === "done" && said === "Done"');
  const reply = (text) =>
    check(
      `!busy && $("sheet").dataset.kind === "reply" && $("sheet").innerText.includes(${JSON.stringify(text)})`,
    );
  const page = (code) => site.webContents.executeJavaScript(code);
  const state = () =>
    page('[clicks, inputs, document.getElementById("query").value]');
  const review = async (command, name, allow, text) => {
    await send(command);
    await check('mode === "waiting" && said === "Waiting for you"');
    const panel = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("/review.html"),
    );
    assert(panel);
    await until(() => panel.isVisible(), "the site review");
    const shown = await panel.webContents.executeJavaScript(`(() => {
      const get = id => document.getElementById(id);
      return {
        title: get("title").textContent,
        details: get("details").textContent,
        preview: !get("picture").hidden && !get("ring").hidden && !!get("preview").naturalWidth,
        voice: !get("wave").hidden,
        answer: get("allow").textContent
      };
    })()`);
    assert(shown.title.includes(name));
    assert(shown.details.includes(origin));
    assert(!shown.details.includes("old contents"));
    assert.equal(shown.answer, "Allow");
    assert.equal(shown.voice, false);
    assert.equal(shown.preview, !text);
    if (text) assert(shown.details.includes(text));
    // Only the real review's main frame can answer. Simulate its IPC here,
    // as in smoke-controls, without creating real keyboard or mouse events.
    const answer = (source, value) =>
      ipcMain.emit(
        "opensky:review",
        {
          sender: source.webContents,
          senderFrame: source.webContents.mainFrame,
        },
        value,
      );
    if (allow) {
      await wait(420);
      await panel.webContents.executeJavaScript(
        'document.getElementById("allow").click()',
      );
      answer(site, true);
      assert(reviewing());
    }
    answer(panel, allow);
    if (allow) await done();
    else await check('!busy && input.placeholder.includes("Cancelled")');
    assert(!reviewing());
  };
  try {
    global.fetch = desktopCapturer.getSources = reject;
    for (const key of [
      "click",
      "type",
      "move",
      "press",
      "scroll",
      "clicks",
      "strokes",
    ]) {
      if (typeof driver[key] !== "function") continue;
      saved[key] = driver[key];
      driver[key] = ["clicks", "strokes"].includes(key) ? () => 0 : reject;
    }
    session.fromPartition = function (...args) {
      const partition = original.partition.apply(this, args);
      partition.protocol.handle("https", (request) => {
        if (request.url !== url) return new Response(null, { status: 404 });
        return new Response(fixture, {
          headers: { "content-type": "text/html; charset=UTF-8" },
        });
      });
      return partition;
    };
    assert.notEqual(session.fromPartition, original.partition);
    for (const invalid of [
      "open browser http://library.invalid",
      "browser type Search without a separator",
    ]) {
      await send(invalid);
      await reply("Check the browser command");
    }
    await send("browser click Find");
    await reply("Open a site first");
    await send("open browser " + url);
    await done();
    site = BrowserWindow.getAllWindows().find(
      (w) => w.webContents.getURL() === url,
    );
    assert(site);
    await until(() => site.isVisible(), "the test site");
    await waitForFixturePaint(site.webContents);
    assert.equal(site.getTitle(), origin);
    assert(await page('typeof window.sky === "undefined"'));
    ipcMain.emit(
      "command",
      {
        sender: site.webContents,
        senderFrame: site.webContents.mainFrame,
      },
      "close browser",
    );
    assert(!site.isDestroyed());
    await send("browser click Same");
    await reply("one matching control");
    assert(!reviewing());
    await run('sky.invoke("set", "reviewMode", "never")');
    await check('prefs.reviewMode === "never"');
    await review("browser click Find", "Find", false);
    assert.deepEqual(await state(), [0, 0, "old contents"]);
    const words = "ferry <b>tickets</b> & trains";
    await review("browser type Search = " + words, "Search", true, words);
    assert.deepEqual(await state(), [0, 1, words]);
    await review("browser click Find", "Find", true);
    assert.deepEqual(await state(), [1, 1, words]);
    await send("close browser");
    await done();
    assert(site.isDestroyed());
    assert.deepEqual(unexpected, []);
    console.log(
      "Browser commands stay local, show the site and require approval",
    );
  } finally {
    if (site && !site.isDestroyed()) site.destroy();
    session.fromPartition = original.partition;
    Object.assign(driver, saved);
    desktopCapturer.getSources = original.sources;
    global.fetch = original.fetch;
    await run(
      `sky.invoke("set", "reviewMode", ${JSON.stringify(original.review)})`,
    );
  }
};
