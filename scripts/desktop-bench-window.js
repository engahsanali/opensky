// Keep all events inside this disposable document. This runner has no
// desktop, screen-capture or provider integration.
const { app, BrowserWindow } = require("electron");
const fixture = require("./desktop-bench-fixture");
const { report } = require("./desktop-bench");

app.setPath("userData", process.argv[2]);
app.dock?.hide();
app.commandLine.appendSwitch("force-device-scale-factor", "1");

async function main() {
  const win = new BrowserWindow({
    show: false,
    useContentSize: true,
    width: 1000,
    height: 1000,
    webPreferences: {
      offscreen: true,
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false,
    },
  });
  try {
    const html = `<!doctype html><meta charset="utf-8">
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
      <title>Opensky desktop benchmark</title><body></body>`;
    await win.loadURL("data:text/html," + encodeURIComponent(html));
    const run = (source) => win.webContents.executeJavaScript(source);
    await report(async (name) => {
      await run(
        "globalThis.sample = (" +
          fixture.toString() +
          ")(" +
          JSON.stringify(name) +
          ", document); void 0",
      );
      return {
        snapshot: () => run("sample.snapshot()"),
        frame: () => run("sample.frame()"),
        duringApproval: () => run("sample.duringApproval()"),
        result: () => run("sample.result()"),
        click: (x, y) => run("sample.click(..." + JSON.stringify([x, y]) + ")"),
      };
    });
  } finally {
    win.destroy();
  }
}

app
  .whenReady()
  .then(main)
  .then(
    () => app.exit(0),
    (error) => {
      console.error(error.message);
      app.exit(1);
    },
  );
