const { test } = require("node:test");
const assert = require("node:assert/strict");

// Load the Mac driver against a recording ApplicationServices. Each test file
// runs in its own process, so the platform override stays here.
Object.defineProperty(process, "platform", { value: "darwin" });
const posted = [];
// macOS counts a key as typed on the keyboard when it's posted there (0).
let hardwareKey = -Infinity,
  clock = 0;
const quartz = {
  CGEventCreateKeyboardEvent: (_, code, down) => ({ code, down }),
  CGEventKeyboardSetUnicodeString: (e, length, bytes) => {
    assert.equal(bytes.length, length * 2);
    e.text = bytes.toString("utf16le");
  },
  CGEventSetFlags: () => {},
  CGEventPost: (place, e) => {
    if (place === 0 && e.down) hardwareKey = clock;
    posted.push(e);
  },
  CFRelease: () => {},
  CGEventSourceSecondsSinceLastEventType: () => (clock - hardwareKey) / 1000,
};
const koffi = require.resolve("koffi");
require.cache[koffi] = {
  id: koffi,
  filename: koffi,
  loaded: true,
  exports: {
    struct: () => "SkyPoint",
    load: () => ({
      func: (signature) => quartz[/(CG\w+|CF\w+)/.exec(signature)[1]],
    }),
  },
};
const driver = require("../app/native");
const { macText } = require("../app/input-guard");
const type = (text) => {
  const parts = [...macText(text)];
  for (const part of parts) driver.type(part);
  const down = posted.splice(0).filter((e) => e.down);
  return { parts, events: down.map((e) => e.text) };
};

test("a failed modifier press releases held keys with their remaining flags", (t) => {
  const keys = [];
  t.mock.method(driver, "key", (code, down, flags) => {
    keys.push([code, down, flags]);
    if (down && code === 58) throw Error("Cannot press Option");
    if (!down && code === 56) throw Error("Cannot release Shift");
  });
  const command = 1 << 20,
    shift = 1 << 17,
    option = 1 << 19;
  assert.throws(
    () => driver.press("primary+shift+alt+a"),
    /Cannot press Option/,
  );
  assert.deepEqual(keys, [
    [55, true, command],
    [56, true, command | shift],
    [58, true, command | shift | option],
    [56, false, command],
    [55, false, 0],
  ]);
});

test("an app that reads one character of each key event gets a whole sum", () => {
  // Calculator does this.
  const calculator = (events) => events.map((text) => [...text][0]).join("");
  for (const sum of ["38*12-17", "1+".repeat(70) + "1"])
    assert.equal(calculator(type(sum).events), sum);
  assert.equal(calculator(type("sin(30)").events), "sin(30)");
});

test("emoji, accents and joined letters arrive in one piece", () => {
  const whole = ["👨‍👩‍👧‍👦", "🇦🇺", "👍🏽", "e\u0301", "क्षि", "ภู", "각"];
  assert.deepEqual(type(whole.join("")).events, whole);
  // Also at the edges of events and parts of a long text.
  for (let shift = 0; shift < 14; shift++) {
    const text = "a".repeat(shift) + whole.join("bc").repeat(9);
    const { events, parts } = type(text);
    assert.equal(events.join(""), text);
    assert(events.every((event) => event.length <= 20));
    for (const part of parts) assert([...part.join("")].length <= 60);
    const cut = /^(?:[\p{M}\u200d]|[\u{1F3FB}-\u{1F3FF}])/u;
    assert(!events.some((event) => cut.test(event)));
  }
});

test("long text stays fast, and the window is checked as often as before", () => {
  const text = "The quick brown fox. ".repeat(50);
  const { events, parts } = type(text);
  assert.equal(events.join(""), text);
  assert(events.length <= Math.ceil(text.length / 12));
  assert.equal(parts.length, Math.ceil(text.length / 60));
  // One endless character can't get around that either.
  const marks = "e" + "\u0301".repeat(500);
  const long = type(marks);
  assert.equal(long.events.join(""), marks);
  assert(long.events.every((event) => event.length <= 20));
  assert(long.parts.every((part) => part.join("").length <= 60));
});

test("a line break or tab is never sent as a key of its own", () => {
  for (const text of ["Hi Anna,\nsee you", "one\ttwo"])
    assert.deepEqual(type(text).events, text.match(/.{1,12}/gsu));
});

test("Opensky doesn't take its own typing for the person's", () => {
  for (const part of macText("word ".repeat(40))) {
    clock += 12;
    assert.equal(driver.typing(), false);
    driver.type(part);
  }
  // A key on the keyboard still counts, also right after ours.
  hardwareKey = clock;
  clock += 12;
  assert.equal(driver.typing(), true);
});

test("a line break isn't sent on its own after a full piece", () => {
  for (const text of ["Hello there!\n", "a".repeat(60) + "\n", "x\n"]) {
    const pieces = [...macText(text)].flat();
    assert.equal(pieces.join(""), text);
    assert(pieces.every((piece) => piece.length <= 20 && /\S/.test(piece)));
  }
});
