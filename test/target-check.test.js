const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { createRequire } = require("node:module");
const { compileFunction } = require("node:vm");
const { Guard } = require("../app/controls/guard");

// The real picture comparison and the real Guard, on a drawn desktop. Pictures
// are bitmaps in memory. Nothing here reads or touches a real screen.
const size = { width: 720, height: 450 };
const bounds = { x: 0, y: 0, width: 1440, height: 900 };
const pictures = new Map();
function nativeImage(bitmap, { width, height }) {
  return {
    isEmpty: () => !bitmap.length,
    getSize: () => ({ width, height }),
    toBitmap: () => bitmap,
    crop(r) {
      assert(r.x >= 0 && r.y >= 0 && r.width > 0 && r.height > 0);
      assert(r.x + r.width <= width && r.y + r.height <= height);
      const out = Buffer.alloc(r.width * r.height * 4);
      for (let y = 0; y < r.height; y++) {
        const from = ((r.y + y) * width + r.x) * 4;
        bitmap.copy(out, y * r.width * 4, from, from + r.width * 4);
      }
      return nativeImage(out, r);
    },
  };
}
function loadReview() {
  const filename = require.resolve("../app/controls/review");
  const load = createRequire(filename);
  const electron = {
    nativeImage: {
      createFromDataURL: (url) => nativeImage(pictures.get(url), size),
    },
  };
  const module = { exports: {} };
  compileFunction(
    readFileSync(filename, "utf8"),
    ["require", "module", "__dirname"],
    { filename },
  )(
    (name) =>
      name === "electron"
        ? electron
        : name === "../visibility"
          ? { everywhere() {}, onTop() {} }
          : load(name),
    module,
    "",
  );
  return module.exports;
}
const { patchMatches } = loadReview();

// Places are in the units of the screen, as the system reports them.
const box = (x, y, width, height) => ({ x, y, width, height });
const places = {
  address: box(200, 60, 800, 32),
  list: box(200, 100, 800, 240),
  video: box(60, 400, 700, 400),
  clock: box(1300, 0, 140, 24),
  caret: box(920, 410, 4, 16),
  search: box(900, 400, 300, 32),
  words: box(210, 66, 120, 20),
  browser: box(0, 30, 1200, 860),
};
const address = { id: "address", ...places.address };
const search = { id: "search", ...places.search };
const type = { action: "type", text: "example.org" };
const enter = { action: "press", text: "enter" };
const click = { action: "click", x: 500, y: 500 };
const fine = async () => {};

function desktop({ focus, approve = () => true, time = {} } = {}) {
  let last;
  const desk = {
    shades: {},
    focus:
      focus === undefined
        ? { window: "browser", frame: places.browser, field: address }
        : focus,
    reads: 0,
    waits: 0,
    asked: 0,
    // How often the person pressed a mouse button.
    clicks: 0,
    strokes: 0,
    // Change what a place looks like.
    draw(name, shade) {
      this.shades = { ...this.shades, [name]: shade };
    },
    picture() {
      const key = JSON.stringify(this.shades);
      if (!pictures.has(key)) {
        const bitmap = Buffer.alloc(size.width * size.height * 4, 240);
        for (const [name, shade] of Object.entries(this.shades)) {
          const b = places[name];
          for (let y = b.y / 2; y < (b.y + b.height) / 2; y++)
            bitmap.fill(
              shade,
              (y * size.width + b.x / 2) * 4,
              (y * size.width + (b.x + b.width) / 2) * 4,
            );
        }
        pictures.set(key, bitmap);
      }
      return (last = key);
    },
  };
  const guard = new Guard({
    bounds: () => bounds,
    access: {
      close() {},
      run: async () => null,
      focus: async () => {
        desk.asked++;
        return structuredClone(desk.focus);
      },
    },
    read: async () => {
      desk.reads++;
      desk.onRead?.(desk.reads);
      return desk.picture();
    },
    patchMatches,
    approve: async () => approve(desk),
    showLabel() {},
    delay: async () => {
      desk.waits++;
      desk.onWait?.(desk.waits);
    },
    reviewMode: () => (time.review ? "all" : "never"),
    front: () => ({ id: desk.app ?? "browser" }),
    clicks: () => desk.clicks,
    strokes: () => desk.strokes,
  });
  // The app does this with each picture for a request.
  const look = async () => {
    const frame = desk.picture();
    guard.saw?.(frame);
    await guard.observe(frame);
    await guard.observation.focus;
  };
  return Object.assign(desk, { guard, look, last: () => last });
}
const changed = /target changed/;

test("a video or a clock elsewhere doesn't stop typing or keys", async () => {
  for (const step of [type, enter]) {
    const desk = desktop();
    await desk.look();
    desk.draw("video", 20);
    desk.draw("clock", 90);
    await desk.guard.before(step, fine);
  }
});

test("something unrelated can move while a question about keys is open", async () => {
  for (const step of [type, enter]) {
    const desk = desktop({
      time: { review: true },
      approve(desk) {
        desk.draw("video", 30);
        return true;
      },
    });
    await desk.look();
    await desk.guard.before(step, fine);
  }
});

// Some apps reuse one message box for every chat. After the person clicked
// another one, the same box in the same place says too little.
test("clicking another chat that reuses the same box stops the keys", async () => {
  const stops = (desk) =>
    assert.rejects(desk.guard.before(type, fine), /target changed/);
  const desk = desktop();
  await desk.look();
  desk.clicks++;
  desk.draw("video", 90);
  await stops(desk);

  // A click that changed nothing in the window doesn't matter.
  const same = desktop();
  await same.look();
  same.clicks++;
  same.draw("clock", 10);
  await same.guard.before(type, fine);
});

test("only the click on Allow is free while a question is open", async () => {
  const ask = (clicks, answer) => {
    const desk = desktop({
      time: { review: true },
      approve: (desk) => {
        if (clicks == null) desk.clicks = null;
        else desk.clicks += clicks;
        desk.draw("video", 90);
        return answer;
      },
    });
    return desk.look().then(() => desk.guard.before(type, fine));
  };
  await ask(1, "click");
  await ask(0, true);
  // One more click than the one on Allow, or a click and then the keys.
  await assert.rejects(ask(2, "click"), /target changed/);
  await assert.rejects(ask(1, true), /target changed/);
  // So can a shortcut, such as the one for the next chat.
  const press = (strokes, answer) => {
    const desk = desktop({
      time: { review: true },
      approve: (desk) => {
        desk.strokes += strokes;
        if (answer === "click") desk.clicks++;
        desk.draw("video", 90);
        return answer;
      },
    });
    return desk.look().then(() => desk.guard.before(type, fine));
  };
  await press(1, "keys");
  await assert.rejects(press(2, "keys"), /target changed/);
  await assert.rejects(press(1, "click"), /target changed/);
  await assert.rejects(press(1, true), /target changed/);
  // Nobody counted, such as on Linux. Then the whole window has to match.
  await assert.rejects(ask(null, true), /target changed/);
});

test("keys don't follow a click the person made right after Opensky's", async () => {
  // Another window is in front before Opensky looks at the result. Everything
  // looks calm by then, but the sentence was meant for the first one.
  const after = async (clicks, hand) => {
    const desk = desktop();
    await desk.look();
    await desk.guard.before(click, fine);
    desk.clicks += clicks;
    desk.focus = { window: "chat", frame: places.browser, field: search };
    desk.draw("video", 60);
    const said = await desk.guard.after(click, hand.keys ? type : click, {
      arrived: true,
      settle: true,
      hand: { clicks: 0, own: { clicks: 1 }, ...hand },
    });
    return [desk.guard.unverified, said];
  };
  const [stopped, said] = await after(2, { keys: true });
  assert.equal(stopped, true);
  assert.match(said, /may have the keyboard now.*skipped/);
  // Opensky's own click can open another window, and the text belongs there.
  assert.equal((await after(1, { keys: true }))[0], false);
  // The person can use the mouse while Opensky only clicks.
  assert.equal((await after(2, { keys: false }))[0], false);
});

test("clicking another box while Opensky types stops the rest", async () => {
  const desk = desktop();
  await desk.look();
  await desk.guard.before(type, fine);
  const stays = desk.guard.stays();
  stays();
  // A page moves on to the next box of a code by itself.
  desk.focus.field = search;
  stays();
  // The same box can belong to another chat now, so it doesn't matter which one
  // they clicked or how soon it gets the keyboard.
  desk.clicks++;
  for (let i = 0; i < 3; i++) assert.throws(stays, /You took control/);
});

test("keys from a second answer don't follow the person's click either", async () => {
  // Some AIs send the click and the text in two calls, without looking again.
  const go = async (clicks) => {
    const desk = desktop();
    await desk.look();
    await desk.guard.before(click, fine);
    desk.clicks += clicks;
    desk.focus = { window: "browser", frame: places.browser, field: search };
    desk.draw("video", 60);
    const hand = { clicks: 0, own: { clicks: 1 }, keys: false };
    await desk.guard.after(click, undefined, {
      arrived: true,
      settle: true,
      hand,
    });
    return desk;
  };
  await (await go(1)).guard.before(type, fine);
  const desk = await go(2);
  await assert.rejects(desk.guard.before(type, fine), /new screen/);
  // The AI has seen where things are now.
  await desk.look();
  await desk.guard.before(type, fine);
});

test("typing right after Opensky's input holds the rest back", async () => {
  for (const [strokes, own, stopped] of [
    [1, {}, true],
    // A Mac counts Opensky's own shortcut as one press.
    [1, { strokes: 1 }, false],
    [2, { strokes: 1 }, true],
  ]) {
    const desk = desktop();
    await desk.look();
    await desk.guard.before(type, fine);
    desk.strokes += strokes;
    desk.draw("words", 60);
    const hand = { clicks: 0, strokes: 0, own, keys: true };
    await desk.guard.after(type, enter, { settle: true, hand });
    assert.equal(desk.guard.unverified, stopped);
  }
});

test("scrolling doesn't make Opensky forget the person's click", async () => {
  const desk = desktop();
  const scroll = { action: "scroll", dy: 100 };
  await desk.look();
  const hand = { clicks: 0, strokes: 0, own: { clicks: 1 }, keys: false };
  desk.clicks = 2;
  desk.draw("video", 60);
  await desk.guard.after(click, undefined, { settle: true, hand });
  await desk.guard.after(scroll, undefined, {
    settle: true,
    hand: { ...hand, clicks: 2 },
  });
  await assert.rejects(desk.guard.before(type, fine), /new screen/);
});

test("a picture from a moment ago keeps the counts from back then", async () => {
  const desk = desktop();
  await desk.look();
  await desk.guard.after(type, undefined, { settle: true });
  desk.clicks++;
  const { frame, hands } = desk.guard.takeFrame();
  assert.equal(hands.clicks, 0);
  assert.equal(frame, desk.last());
});

test("an app that never opened isn't called done", async () => {
  const open = { action: "open", text: "editor" };
  const desk = desktop();
  await desk.look();
  await desk.guard.after(open, type, { settle: true });
  assert.equal(desk.guard.lost, true);
  await desk.look();
  assert.deepEqual([desk.guard.lost, desk.guard.unverified], [false, true]);
});

test("a request that went well doesn't end with a pause", async () => {
  // The page went to the next box itself, so Enter was held back. The AI looks
  // again and sees that it wasn't needed.
  const desk = desktop();
  await desk.look();
  await desk.guard.before(type, fine);
  desk.focus = { ...desk.focus, field: search };
  desk.draw("words", 60);
  await desk.guard.after(type, enter, { settle: true });
  assert.deepEqual([desk.guard.lost, desk.guard.unverified], [true, true]);
  // An older picture says nothing about it.
  await desk.guard.observe("old");
  assert.equal(desk.guard.lost, true);
  await desk.look();
  assert.deepEqual([desk.guard.lost, desk.guard.unverified], [false, false]);
});

test("Tab after typing isn't a takeover because of an earlier click", async () => {
  const desk = desktop();
  await desk.look();
  await desk.guard.before(type, fine);
  desk.guard.stays()();
  await desk.guard.after(type, null, { settle: true });
  // While the AI thinks, the person clicks something. It looks again.
  desk.clicks++;
  await desk.look();
  await desk.guard.before({ action: "press", text: "tab" }, fine);
  desk.guard.stays()();
  // A click after that still counts.
  const still = desk.guard.stays();
  desk.clicks++;
  assert.throws(still, /took control/);
});

test("a spreadsheet may edit a cell in a box on top of it", async () => {
  const desk = desktop();
  await desk.look();
  await desk.guard.before(type, fine);
  desk.focus = { ...desk.focus, field: { ...address, id: "editor" } };
  desk.draw("words", 60);
  await desk.guard.after(type, enter, { settle: true });
  assert.equal(desk.guard.unverified, false);
  await desk.guard.before(enter, fine);
});

test("a box as small as a cursor doesn't hide what changed around it", async () => {
  // Code editors and terminals put one there. The question next to it is new.
  const desk = desktop({
    focus: {
      window: "browser",
      frame: places.browser,
      field: { id: "caret", ...places.caret, width: 2 },
    },
  });
  await desk.look();
  desk.draw("caret", 20);
  await desk.guard.before(enter, fine);
  desk.draw("video", 20);
  await assert.rejects(desk.guard.before(enter, fine), changed);
});

test("opening an app that's already in front isn't waited for", async () => {
  const open = { action: "open", text: "editor" };
  const desk = desktop();
  await desk.look();
  desk.onWait = (n) => n === 1 && desk.draw("video", 60);
  const hand = { clicks: 0, own: {}, keys: true, there: true };
  await desk.guard.after(open, type, { settle: true, hand });
  assert.equal(desk.guard.unverified, false);
  assert(desk.waits < 8, "waited " + desk.waits + " times");
  await desk.guard.before(type, fine);
});

test("the bar may still be fading in the first picture after Allow", async () => {
  for (const step of [type, enter, click])
    for (const [gone, stops] of [
      [3, false],
      [Infinity, true],
    ]) {
      let asked = false;
      const desk = desktop({
        // Nothing says where the keys go yet, so the whole screen counts.
        focus: null,
        time: { review: true },
        approve(desk) {
          desk.draw("list", 20);
          desk.draw("video", 20);
          desk.waits = 0;
          return (asked = true);
        },
      });
      await desk.look();
      desk.onWait = (n) => asked && n >= gone && (desk.shades = {});
      const doing = desk.guard.before(step, fine);
      if (stops) await assert.rejects(doing, changed);
      else await doing;
      assert(desk.waits < 8);
    }
  // Without a question, the first look decides.
  const desk = desktop({ focus: null });
  await desk.look();
  desk.draw("video", 20);
  desk.onWait = () => (desk.shades = {});
  await assert.rejects(desk.guard.before(type, fine), changed);
});

test("clicks before Opensky's latest picture don't count", async () => {
  const desk = desktop();
  desk.clicks = 7;
  await desk.look();
  desk.draw("video", 90);
  await desk.guard.before(type, fine);
});

test("suggestions open after Opensky's own typing, and Enter follows", async () => {
  const desk = desktop();
  await desk.look();
  await desk.guard.before(type, fine);
  // The words appear, the box completes them, and the list opens even later.
  desk.draw("words", 60);
  desk.onWait = (n) => {
    if (n === 1) desk.draw("words", 120);
    if (n === 3) desk.draw("list", 200);
  };
  await desk.guard.after(type, enter, { settle: true });
  desk.draw("list", 130);
  desk.draw("video", 10);
  await desk.guard.before(enter, fine);
});

test("Enter isn't pressed on words that changed after they settled", async () => {
  const desk = desktop();
  await desk.look();
  await desk.guard.before(type, fine);
  desk.draw("words", 60);
  await desk.guard.after(type, enter, { settle: true });
  desk.draw("words", 180);
  await assert.rejects(desk.guard.before(enter, fine), changed);
});

test("Enter doesn't follow the person into another box after typing", async () => {
  for (const focus of [
    { window: "browser", frame: places.browser, field: search },
    { window: "chat", frame: places.browser, field: null },
  ]) {
    const desk = desktop();
    await desk.look();
    await desk.guard.before(type, fine);
    desk.draw("words", 60);
    desk.onWait = () => (desk.focus = focus);
    const said = await desk.guard.after(type, enter, { settle: true });
    assert.match(said, /something else.*Remaining actions were skipped/i);
    await assert.rejects(desk.guard.before(enter, fine), /Waiting/);
  }
});

test("keys stop when another window, field or dialog has the focus", async () => {
  for (const focus of [
    { window: "chat", frame: places.browser, field: address },
    { window: "browser", frame: places.browser, field: search },
    {
      window: "browser",
      frame: places.browser,
      field: { ...search, id: "ok" },
    },
    // The same box, but it moved or grew.
    {
      window: "browser",
      frame: places.browser,
      field: { ...address, y: 90 },
    },
    {
      window: "browser",
      frame: places.browser,
      field: { ...address, height: 64 },
    },
  ])
    for (const review of [true, false])
      for (const step of [type, enter]) {
        // The screen looks exactly the same.
        const desk = desktop({
          time: { review },
          approve(desk) {
            desk.focus = focus;
            return true;
          },
        });
        await desk.look();
        if (!review) desk.focus = focus;
        await assert.rejects(desk.guard.before(step, fine), changed);
      }
});

test("a field that somebody else changed stops the keys", async () => {
  const desk = desktop();
  await desk.look();
  desk.draw("words", 60);
  await assert.rejects(desk.guard.before(type, fine), changed);
});

test("an unknown control falls back to its window, and then to the screen", async () => {
  const unknown = { window: "browser", frame: places.browser, field: null };
  for (const [focus, place, stops] of [
    [unknown, "clock", false],
    [unknown, "video", true],
    [{ ...unknown, frame: null }, "video", true],
    [{ ...unknown, frame: null }, "clock", true],
    [null, "video", true],
    [null, "clock", true],
  ]) {
    const desk = desktop({ focus });
    await desk.look();
    desk.draw(place, 20);
    const keys = desk.guard.before(type, fine);
    if (stops) await assert.rejects(keys, changed, place);
    else await keys;
  }
});

test("a control that is nearly the whole window counts as the window", async () => {
  const page = { id: "page", ...box(0, 100, 1200, 790) };
  const focus = { window: "browser", frame: places.browser, field: page };
  for (const [place, stops] of [
    // The address bar is outside the page, but it may be what has the keys.
    ["address", true],
    ["clock", false],
  ]) {
    const desk = desktop({ focus });
    await desk.look();
    desk.draw(place, 20);
    const keys = desk.guard.before(type, fine);
    if (stops) await assert.rejects(keys, changed);
    else await keys;
  }
});

test("an answer that goes missing never makes the check weaker", async () => {
  const known = { window: "browser", frame: places.browser, field: address };
  for (const [before, after, place, stops] of [
    // The control can't be named any more, so its whole window counts.
    [known, { ...known, field: null }, "video", true],
    [known, { ...known, field: null }, "clock", false],
    // It couldn't be named in the picture that was judged.
    [{ ...known, field: null }, known, "video", true],
    // Nothing is known any more, so the whole screen counts.
    [known, null, "clock", true],
    [null, known, "clock", true],
    // The window moved.
    [
      { ...known, field: null },
      { ...known, field: null, frame: { ...places.browser, x: 60 } },
      "clock",
      true,
    ],
  ]) {
    const desk = desktop({ focus: before });
    await desk.look();
    desk.focus = after;
    desk.draw(place, 20);
    const keys = desk.guard.before(type, fine);
    if (stops) await assert.rejects(keys, changed);
    else await keys;
  }
});

test("an app that is busy for a moment is asked again", async () => {
  const desk = desktop();
  await desk.look();
  const { focus } = desk;
  desk.focus = null;
  desk.onWait = () => (desk.focus = focus);
  desk.draw("video", 20);
  await desk.guard.before(type, fine);
});

test("a slow answer doesn't hide a click since a picture from a moment ago", async () => {
  const desk = desktop();
  const { focus } = desk.guard.access;
  desk.guard.access.focus = async () => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return focus();
  };
  const frame = desk.picture();
  const hands = desk.guard.hands();
  desk.clicks++;
  desk.guard.saw(frame, hands);
  await desk.guard.observe(frame);
  assert.equal((await desk.guard.observation.focus).field, null);
});

test("an app that names the control a moment later is asked again", async () => {
  // A browser can name only its window the first time somebody asks.
  const desk = desktop();
  const { field } = desk.focus;
  desk.focus = { ...desk.focus, field: null };
  desk.onWait = () => (desk.focus = { ...desk.focus, field });
  await desk.look();
  desk.draw("video", 20);
  await desk.guard.before(type, fine);
  // Another window by then says nothing about the one in the picture.
  const gone = desktop();
  gone.focus = { ...gone.focus, field: null };
  gone.onWait = () =>
    (gone.focus = { window: "chat", frame: places.browser, field });
  await gone.look();
  const seen = await gone.guard.observation.focus;
  assert.deepEqual([seen.window, seen.field], ["browser", null]);
  // A click meanwhile isn't forgotten: the same box can belong to another chat.
  for (const counted of [true, false]) {
    const chat = desktop();
    chat.focus = { ...chat.focus, field: null };
    chat.onWait = () => {
      chat.clicks++;
      chat.focus = { ...chat.focus, field };
    };
    const frame = chat.picture();
    chat.guard.saw(frame, counted ? chat.guard.hands() : undefined);
    await chat.guard.observe(frame);
    await chat.guard.observation.focus;
    chat.onWait = null;
    chat.draw("video", 20);
    await assert.rejects(chat.guard.before(type, fine), changed);
  }
});

test("an old picture never borrows the focus from now", async () => {
  // A live model can act on a picture from seconds ago. Somebody may have
  // chosen another box since, and that box has not changed.
  const desk = desktop();
  await desk.guard.observe(desk.picture());
  assert.equal(desk.asked, 0);
  desk.draw("video", 20);
  await assert.rejects(desk.guard.before(type, fine), changed);
  // Nor does an answer that took too long, if the person did something
  // meanwhile or nobody can tell.
  for (const [meanwhile, known, from] of [
    [() => {}, true],
    [(desk) => desk.clicks++, false],
    [(desk) => desk.strokes++, false],
    [(desk) => (desk.clicks = null), false],
    [() => {}, false, null],
  ]) {
    const slow = desktop();
    if (from !== undefined) slow.clicks = from;
    const { focus } = slow.guard.access;
    slow.guard.access.focus = async () => {
      await new Promise((resolve) => setTimeout(resolve, 450));
      meanwhile(slow);
      return focus();
    };
    await slow.look();
    const { field } = await slow.guard.observation.focus;
    assert.equal(!!field, known);
  }
});

test("typing goes into an app that finished drawing after it opened", async () => {
  const open = { action: "open", text: "editor" };
  const desk = desktop();
  await desk.look();
  const editor = { window: "editor", frame: box(100, 100, 900, 600) };
  desk.onWait = (n) => {
    if (n === 1) {
      desk.focus = { ...editor, field: null };
      desk.draw("video", 250);
    }
    if (n === 2) desk.draw("video", 150);
    if (n === 4) {
      desk.draw("search", 200);
      desk.focus = { ...editor, field: search };
    }
  };
  await desk.guard.before(open, fine);
  const said = await desk.guard.after(open, type, { settle: true });
  assert.match(said, /screen changed/);
  assert.equal(desk.guard.unverified, false);
  desk.draw("clock", 10);
  await desk.guard.before(type, fine);
});

test("an app that opens slowly the first time still gets its text", async () => {
  // Nothing says which box has the keyboard yet, only which window is in front.
  // It can be in front long before anything is drawn in it.
  const open = { action: "open", text: "editor" };
  for (const [opens, types, draws = opens] of [
    [25, true],
    [5, true, 30],
    [Infinity, false],
  ]) {
    const desk = desktop({ focus: null });
    let front = "browser";
    desk.guard.inFront = () => front;
    await desk.look();
    desk.onWait = (n) => {
      if (n >= opens) front = n < opens + 2 ? null : "editor";
      if (n < draws) return;
      if (n < draws + 4) desk.draw("video", (n * 60) % 250);
      else desk.shades = { video: 100 };
    };
    await desk.guard.before(open, fine);
    const hand = { clicks: 0, own: {}, keys: true, window: "browser" };
    await desk.guard.after(open, type, { settle: true, hand });
    assert.equal(desk.guard.unverified, !types);
    assert.equal(desk.guard.lost, !types);
    assert(types ? desk.waits > draws + 4 : desk.waits < 60);
  }
});

test("a new window isn't ready because a clock moved meanwhile", async () => {
  const open = { action: "open", text: "editor" };
  const desk = desktop();
  await desk.look();
  const frame = box(60, 400, 700, 400);
  desk.onWait = (n) => {
    if (n === 1) desk.draw("clock", 90);
    if (n === 2) desk.focus = { window: "editor", frame, field: null };
    if (n === 12) desk.draw("video", 100);
  };
  const hand = { clicks: 0, own: {}, keys: true };
  await desk.guard.after(open, type, { settle: true, hand });
  assert.equal(desk.guard.unverified, false);
  assert(desk.waits > 12 && desk.waits < 20, "waited " + desk.waits);
  await desk.guard.before(type, fine);

  // One on another display is never seen here, so it isn't waited for as long.
  const far = desktop();
  await far.look();
  far.onWait = (n) => {
    // Too small to count as a change of the screen.
    if (n === 1) far.draw("caret", 90);
    if (n === 2)
      far.focus = { window: "editor", frame: box(1500, 0, 600, 600) };
  };
  await far.guard.after(open, type, { settle: true, hand });
  assert(far.waits < 12, "waited " + far.waits);
});

test("nothing is typed into the old window when an app is slow to open", async () => {
  const open = { action: "open", text: "editor" };
  const desk = desktop();
  await desk.look();
  // Only a clock moves. The browser still has the keys.
  desk.onRead = (n) => desk.draw("clock", n % 200);
  const said = await desk.guard.after(open, type, { settle: true });
  assert.match(said, /Remaining actions were skipped/);
  await assert.rejects(desk.guard.before(type, fine), /Waiting/);
});

test("a screen that never stops moving is only waited for briefly", async () => {
  for (const [step, next, limit] of [
    [{ action: "open", text: "editor" }, undefined, 12],
    [enter, undefined, 6],
    [type, undefined, 3],
    [click, click, 8],
  ]) {
    const desk = desktop();
    await desk.look();
    desk.onRead = (n) => desk.draw("video", (n * 60) % 250);
    await desk.guard.after(step, next, { settle: true, arrived: true });
    assert(desk.reads <= limit, step.action + " " + desk.reads);
  }
});

test("nothing is waited for when the next step isn't compared", async () => {
  const down = { action: "press", text: "down" };
  const scroll = { action: "scroll", dy: 600 };
  for (const [step, next] of [
    [down, down],
    [type, scroll],
    [scroll, undefined],
  ]) {
    const desk = desktop();
    await desk.look();
    desk.draw("video", 20);
    await desk.guard.after(step, next, { settle: true });
    assert.deepEqual([desk.reads, desk.waits], [1, 0]);
  }
});

// The AI reads the next picture, so it has to show the page of the new tab.
for (const [name, step, options] of [
  ["a tab shortcut", { action: "press", text: "ctrl+tab" }, {}],
  ["a click on a tab", click, { arrived: true }],
  ["a button pressed through the system", click, {}],
])
  test(name + " waits for the page it opens", async () => {
    for (const strip of [false, true]) {
      const desk = desktop();
      await desk.look();
      await desk.guard.before(step, fine);
      // First nothing, or only something small. The page follows.
      if (strip) desk.draw("caret", 10);
      desk.onWait = (n) => n === 3 && desk.draw("video", 90);
      await desk.guard.after(step, undefined, { ...options, settle: true });
      const { frame } = desk.guard.observation;
      assert.equal(JSON.parse(frame).video, 90);
    }
  });

test("a key that does nothing is only waited for briefly", async () => {
  const desk = desktop();
  await desk.look();
  const step = { action: "press", text: "ctrl+tab" };
  await desk.guard.before(step, fine);
  await desk.guard.after(step, undefined, { settle: true });
  assert(desk.waits <= 6, desk.waits + " waits");
});

test("a button that redraws itself after each click can be clicked again", async () => {
  // It fades for a while: too little for the whole screen, not for the spot.
  places.ripple = box(690, 440, 20, 20);
  const desk = desktop();
  await desk.look();
  for (let i = 1; i <= 4; i++) {
    await desk.guard.before(click, fine);
    const start = desk.reads;
    desk.onRead = (n) =>
      desk.draw("ripple", 20 * i + Math.min(n - start, 4) * 45);
    await desk.guard.after(click, click, { settle: true, arrived: true });
  }
});

test("a Windows icon redraw must return to the original pixels before activation", async () => {
  places.icon = box(706, 436, 28, 28);
  for (const transient of [true, false]) {
    const desk = desktop();
    const actions = [];
    desk.guard.inFront = () => "browser";
    desk.guard.access.run = async (op, target) => {
      if (op === "snapshot")
        return {
          window: "browser",
          controls: [
            { id: "inbox", role: "button", name: "Inbox", ...places.icon },
          ],
        };
      assert.equal(target.window, "browser");
      assert.equal(target.control.id, "inbox");
      if (op === "press") {
        await target.check();
        actions.push(op);
      }
      return true;
    };
    await desk.look();
    desk.draw("icon", 0);
    if (transient) desk.onWait = () => desk.draw("icon", 240);
    const pending = desk.guard.before(click, fine);
    if (transient) await pending;
    else await assert.rejects(pending, changed);
    assert.equal(desk.waits, 1);
    assert.deepEqual(actions, transient ? ["press"] : []);
  }
});

test("a click still stops when its target changed, whatever has the focus", async () => {
  places.button = box(680, 430, 80, 40);
  const desk = desktop();
  await desk.look();
  desk.draw("button", 60);
  await assert.rejects(desk.guard.before(click, fine), changed);
  const later = desktop();
  await later.look();
  const before = await later.guard.before(click, fine);
  later.draw("button", 60);
  await assert.rejects(later.guard.recheck(before, click), changed);
});

test("a question about one app is never answered in another", async () => {
  const desk = desktop({
    time: { review: true },
    approve(desk) {
      desk.app = "terminal";
      return true;
    },
  });
  await desk.look();
  await assert.rejects(desk.guard.before(enter, fine), changed);
});

test("a link that lights up under Opensky's own pointer can be clicked", async () => {
  places.link = box(680, 430, 80, 40);
  const move = { action: "move", x: 500, y: 500 };
  const far = { action: "click", x: 200, y: 700 };
  for (const [when, step, stops] of [
    ["own", click, false],
    // It had already changed before the pointer got there.
    ["earlier", click, true],
    // It changed again afterwards.
    ["later", click, true],
    // Another place changed, and nobody looked at it since.
    ["elsewhere", far, true],
  ]) {
    const desk = desktop();
    await desk.look();
    if (when === "earlier") desk.draw("link", 60);
    const before = await desk.guard.before(move, fine);
    if (when !== "earlier") desk.draw("link", 60);
    if (when === "elsewhere") desk.draw("video", 60);
    await desk.guard.hover(move, before);
    if (when === "later") desk.draw("link", 180);
    const result = desk.guard.before(step, fine);
    if (stops) await assert.rejects(result, changed, when);
    else await result;
  }
});

test("a blinking caret is not a change", async () => {
  places.caret = box(330, 64, 2, 24);
  const desk = desktop();
  await desk.look();
  desk.draw("caret", 0);
  await desk.guard.before(type, fine);
});

test("no name or text of the control is kept", async () => {
  const focus = { window: "browser", frame: places.browser };
  const desk = desktop({
    focus: { ...focus, field: { ...address, name: "secret", value: "secret" } },
  });
  await desk.look();
  const seen = await desk.guard.observation.focus;
  assert.doesNotMatch(JSON.stringify(seen), /secret/);
});
