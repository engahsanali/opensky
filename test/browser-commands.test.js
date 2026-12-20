const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  browserCommand,
  browserMessage,
  browserProposal,
} = require("../app/browser-commands");
const { question } = require("../app/controls/question");
const { translate } = require("../app/i18n");

test("browser commands keep the older app launcher and unrelated requests intact", () => {
  for (const phrase of [
    "open browser",
    "OpenSky, open browser!",
    "Open browser app",
    "open browser, please",
    "open my browser",
    "find Browser in the menu",
    "type browser type Search = hi",
  ])
    assert.equal(browserCommand(phrase), undefined);
  assert.deepEqual(
    browserCommand(
      "OpenSky, please open browser https://EXAMPLE.org/News?q=City",
    ),
    { action: "open", url: "https://example.org/News?q=City" },
  );
  assert.deepEqual(browserCommand("Browser click   Find  flights"), {
    action: "click",
    name: "Find flights",
  });
  assert.deepEqual(browserCommand("browser type Search = A = B  "), {
    action: "type",
    name: "Search",
    text: "A = B  ",
  });
  assert.deepEqual(browserCommand("close browser"), { action: "close" });
});

test("invalid browser requests never fall through or echo private details", () => {
  for (const input of [
    "open browser file:///test",
    "open browser http://example.org",
    "please open browser https://invalid@invalid.example",
    "browser click",
    "browser type",
    "browser type Password = private",
    "close browser now",
    "browser type Search =   ",
    "browser type PIN = a\u0000b",
    "browser type Search = " + "abc".repeat(1700),
  ])
    assert.deepEqual(browserCommand(input), { action: "invalid" });
  for (const code of ["toString", "private", "__proto__", null])
    assert.equal(browserMessage(code), browserMessage("refused"));
});

test("browser questions identify the site, a replacement, and risky controls without voice consent", () => {
  const origin = "https://shop.example:8443";
  const proposal = browserProposal({
    origin,
    action: "type",
    name: "Search",
    text: "🍓\n\u202etest",
  });
  for (const locale of ["en", "ko", "zh-Hans", "zh-Hant"]) {
    const tr = (s, v) => translate(locale, s, v);
    const words = question(proposal, tr, { voice: true });
    assert.equal(words.spoken, false);
    assert.ok(words.title.includes("Search"));
    assert.ok(words.details.includes(origin));
    assert.match(words.details, /🍓↵\n\[U\+202E\]test/);
    if (locale !== "en") assert.doesNotMatch(words.title, /Replace text/);
    for (const name of ["Pay", "Delete", "Send", "Accept", "Find"]) {
      const q = browserProposal({
        origin,
        action: "click",
        name,
        role: "button",
        x: 500,
        y: 500,
      });
      const result = question(q, tr, { voice: true });
      assert.equal(result.spoken, false);
      assert.ok(result.details.includes(origin));
      assert.ok((result.title + result.details).includes(name));
    }
  }
});
