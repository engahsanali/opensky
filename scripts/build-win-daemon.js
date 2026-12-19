const { execFileSync } = require("node:child_process");
const { mkdirSync } = require("node:fs");
const path = require("node:path");
const framework = path.join(
  process.env.SystemRoot,
  "Microsoft.NET",
  "Framework64",
  "v4.0.30319",
);
const cwd = path.join(__dirname, "../app/controls");
mkdirSync(path.join(cwd, "bin"), { recursive: true });
execFileSync(
  path.join(framework, "csc.exe"),
  [
    "/nologo",
    "/target:exe",
    "/platform:x64",
    "/optimize+",
    "/out:bin/opensky-win-daemon.exe",
    ...["WindowsBase", "UIAutomationClient", "UIAutomationTypes"].map(
      (name) => "/reference:" + path.join(framework, "WPF", name + ".dll"),
    ),
    "/reference:System.Drawing.dll",
    "/reference:System.Windows.Forms.dll",
    "/reference:System.Web.Extensions.dll",
    "windows-uia.cs",
    "windows-daemon.cs",
  ],
  { cwd, windowsHide: true, stdio: "inherit" },
);
