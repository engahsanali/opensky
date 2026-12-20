// Chromium can hold files open on Windows until the whole process exits.
// Own the temporary profile in Node so cleanup happens after Electron exits.
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { spawnSync } = require("node:child_process");
const { isGnomeWayland } = require("../app/gnome");
const name = process.argv[2];
if (!["desktop-bench-window", "browser-smoke"].includes(name))
  throw Error("Unknown window test.");
const profile = mkdtempSync(join(tmpdir(), "opensky-window-test-"));
try {
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  const flags =
    process.platform === "linux" && isGnomeWayland(env)
      ? ["--ozone-platform=x11"]
      : [];
  const result = spawnSync(
    require("electron"),
    [...flags, join(__dirname, name + ".js"), profile],
    {
      env,
      stdio: "inherit",
      timeout: 75000,
      killSignal: "SIGKILL",
    },
  );
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  rmSync(profile, {
    recursive: true,
    force: true,
    maxRetries: 8,
    retryDelay: 150,
  });
}
