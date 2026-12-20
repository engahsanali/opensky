const assert = require("node:assert/strict");
const { ipcMain, screen, systemPreferences } = require("electron");
const { Guard } = require("../app/controls/guard");

// Exercise the real command handler, including the post-action read. Supply
// synthetic frames and intercept input before submitting any scroll command.
module.exports = async function testReplay({ bar, driver, send, check }) {
  const original = {
    scroll: driver.scroll,
    move: driver.move,
    focus: driver.focus,
    isFocused: bar.isFocused,
    map: Guard.prototype.map,
    focused: Guard.prototype.focused,
    send: bar.webContents.send,
    cursor: screen.getCursorScreenPoint,
    trusted: systemPreferences.isTrustedAccessibilityClient,
  };
  const scrolls = [];
  let frame = 0;
  try {
    driver.scroll = (dy) => scrolls.push(dy);
    driver.move = () => assert.fail("unexpected pointer movement");
    Guard.prototype.map = async () => [];
    // Supply focus for the synthetic frames, not the developer's active window.
    let focusX = 0;
    Guard.prototype.focused = async function () {
      return {
        ...this.hands(),
        window: "test-window",
        frame: { x: focusX, y: 0, w: 1000, h: 1000 },
      };
    };
    if (process.platform === "darwin")
      systemPreferences.isTrustedAccessibilityClient = () => true;
    // Move during the first scroll's result check. Starting a new action
    // batch for the next scroll would accept the new position as its origin.
    screen.getCursorScreenPoint = () => ({ x: frame >= 2 ? 180 : 100, y: 100 });
    bar.webContents.send = function (channel, event, data) {
      if (channel !== "ui" || event !== "media")
        return original.send.apply(this, arguments);
      assert.equal(data.kind, "frame");
      // Neither a second window nor a nested frame can supply an image.
      ipcMain.emit(
        "result",
        { sender: bar.webContents, senderFrame: null },
        data.id,
        "untrusted",
      );
      ipcMain.emit(
        "result",
        { sender: bar.webContents, senderFrame: bar.webContents.mainFrame },
        data.id,
        "synthetic frame " + ++frame,
      );
    };
    // With no other foreground window, Windows can leave the bar focused.
    // Labels still display, but a mixed workflow must stop before any input.
    driver.focus = () => {};
    bar.isFocused = () => true;
    await send('save workflow visual ["label Ready"]');
    await check('said==="Saved visual"');
    await send("run workflow visual");
    await check('said==="Workflow complete"');
    await send('save workflow mixed ["label Ready","scroll down"]');
    await check('said==="Saved mixed"');
    await send("run workflow mixed");
    await check('mode==="paused" && said==="Paused. You took over."');
    assert.equal(frame, 0);
    assert.deepEqual(scrolls, []);
    bar.isFocused = original.isFocused;
    console.log("Retained focus allows labels and blocks mixed workflows");
    await send('save workflow twice ["scroll down","scroll down"]');
    await check('said==="Saved twice"');
    if (process.platform !== "linux" && screen.getAllDisplays().length > 1) {
      focusX = -1000;
      await send("run workflow twice");
      await check(
        '$("sheet").innerText.includes("Click the window on the shared screen")',
      );
      assert.deepEqual(scrolls, []);
      focusX = 0;
    }
    await send("run workflow twice");
    if (process.platform === "linux") {
      await check('mode==="paused" && said==="Paused. You took over."');
      assert.deepEqual(scrolls, [600]);
      assert.equal(frame, 2);
    } else {
      await check('said==="Workflow complete"');
      assert.deepEqual(scrolls, [600, 600]);
    }
    console.log("A moving mouse pauses a workflow only on Linux");
  } finally {
    driver.scroll = original.scroll;
    driver.move = original.move;
    driver.focus = original.focus;
    bar.isFocused = original.isFocused;
    Guard.prototype.map = original.map;
    Guard.prototype.focused = original.focused;
    screen.getCursorScreenPoint = original.cursor;
    bar.webContents.send = original.send;
    if (process.platform === "darwin")
      systemPreferences.isTrustedAccessibilityClient = original.trusted;
  }
};
