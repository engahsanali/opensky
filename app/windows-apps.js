const { spawn, execFile } = require("node:child_process");
const { once } = require("node:events");
const { statSync, realpathSync } = require("node:fs");
const { win32: path } = require("node:path");

const office = (exe) => [
  "Microsoft Office/root/Office16/" + exe,
  "Microsoft Office/Office16/" + exe,
];
const chrome = "Google/Chrome/Application/chrome.exe";
const apps = {
  chrome: {
    label: "Google Chrome",
    paths: ["Google/Chrome/Application/chrome.exe"],
    user: "Google/Chrome/Application/chrome.exe",
  },
  calculator: {
    label: "Calculator",
    id: "Microsoft.WindowsCalculator_8wekyb3d8bbwe!App",
    exe: "calc.exe",
  },
  notepad: {
    label: "Notepad",
    system: "System32/notepad.exe",
    id: "Microsoft.WindowsNotepad_8wekyb3d8bbwe!App",
  },
  settings: {
    label: "Settings",
    id: "windows.immersivecontrolpanel_cw5n1h2txyewy!microsoft.windows.immersivecontrolpanel",
  },
  terminal: {
    label: "Windows Terminal",
    id: "Microsoft.WindowsTerminal_8wekyb3d8bbwe!App",
    exe: "wt.exe",
  },
  powershell: {
    label: "Windows PowerShell",
    system: "System32/WindowsPowerShell/v1.0/powershell.exe",
  },

  edge: {
    label: "Microsoft Edge",
    paths: ["Microsoft/Edge/Application/msedge.exe"],
  },
  word: { label: "Word", paths: office("WINWORD.EXE") },
  powerpoint: { label: "PowerPoint", paths: office("POWERPNT.EXE") },
  firefox: { label: "Mozilla Firefox", paths: ["Mozilla Firefox/firefox.exe"] },
  "task manager": { label: "Task Manager", system: "System32/Taskmgr.exe" },
  excel: { label: "Excel", paths: office("EXCEL.EXE") },
  vscode: {
    label: "VS Code",
    paths: ["Microsoft VS Code/Code.exe"],
    user: "Programs/Microsoft VS Code/Code.exe",
  },
  whatsapp: {
    label: "WhatsApp",
    id: "5319275A.WhatsAppDesktop_cv1g1gvanyjgm!App",
  },
  teams: { label: "Teams", id: "MSTeams_8wekyb3d8bbwe!MSTeams" },
};
const windowsApps = Object.freeze(
  Object.keys(apps).filter((name) => name !== "settings"),
);

function isFile(file) {
  try {
    // Do not follow an install directory or executable redirected elsewhere.
    return (
      statSync(file).isFile() &&
      realpathSync.native(file).toLowerCase() === file.toLowerCase()
    );
  } catch {
    return false;
  }
}

let getPackages;
function registered(family) {
  // A size query checks registration for this user without listing their apps.
  getPackages ??= require("koffi")
    .load("kernel32.dll")
    .func(
      "int GetPackagesByPackageFamily(const char16_t *, void *, void *, void *, void *)",
    );
  const count = Buffer.alloc(4);
  const result = getPackages(family, count, null, Buffer.alloc(4), null);
  return result === 122 && count.readUInt32LE() > 0; // ERROR_INSUFFICIENT_BUFFER
}

// Only fixed code runs. Resolve shortcuts to an executable without forwarding
// any arguments, working directory or shell verbs from the shortcut.
const inventory = String.raw`
[Console]::OutputEncoding=[Text.UTF8Encoding]::new($false)
$ErrorActionPreference='SilentlyContinue'
$rows=@(
foreach($h in 'HKCU','HKLM'){
 Get-ChildItem ($h+':\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths') | ForEach-Object {
  @{tier=$h;name=$_.PSChildName;file=$_.GetValue('')}
 }
}
$w=New-Object -ComObject WScript.Shell
foreach($folder in 'StartMenu','CommonStartMenu'){
 Get-ChildItem ([Environment]::GetFolderPath($folder)) -Recurse -File -Filter *.lnk | ForEach-Object {
  $link=$w.CreateShortcut($_.FullName)
  if($link -and !$link.Arguments){@{tier='shortcut';name=$_.BaseName;file=$link.TargetPath}}
 }
}
Get-StartApps | ForEach-Object {if($_.AppID -like '*!*'){@{tier='package';name=$_.Name;id=$_.AppID}}}
)
ConvertTo-Json -InputObject $rows -Compress
`;
async function discover() {
  if (process.platform !== "win32") return [];
  const {
    SystemRoot,
    USERPROFILE,
    APPDATA,
    LOCALAPPDATA,
    ProgramData,
    ProgramFiles,
    TEMP,
    TMP,
  } = process.env;
  const system = path.join(SystemRoot, "System32");
  const dir = path.join(system, "WindowsPowerShell", "v1.0");
  try {
    const { stdout } = await require("node:util").promisify(execFile)(
      path.join(dir, "powershell.exe"),
      ["-NoProfile", "-NonInteractive", "-Command", inventory],
      {
        windowsHide: true,
        timeout: 6000,
        env: {
          SystemRoot,
          USERPROFILE,
          APPDATA,
          LOCALAPPDATA,
          ProgramData,
          ProgramFiles,
          TEMP,
          TMP,
          PATH: [system, dir].join(";"),
          PSModulePath: path.join(dir, "Modules"),
        },
      },
    );
    const rows = JSON.parse(stdout);
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}
const absolute = (file) =>
  typeof file === "string" &&
  /^[a-z]:[\\/]/i.test(file) &&
  !/[:"<>|?*\x00-\x1f]/.test(file.slice(2)) &&
  !file.split(/[\\/]/).includes("..");
function createAppResolver({
  env = process.env,
  exists = isFile,
  installed = registered,
  scan = env === process.env ? discover : async () => [],
  now = Date.now,
  ttl = 60000,
  allowPath = true,
} = {}) {
  let cache,
    expires = 0;
  function invalidate() {
    cache = null;
  }
  function fileAt(root, relative) {
    if (!absolute(root) || !relative) return;
    const file = path.join(root, relative);
    if (exists(file)) return file;
  }
  function unique(files) {
    const distinct = new Map(
      files.filter(Boolean).map((file) => [file.toLowerCase(), file]),
    );
    if (distinct.size > 1)
      throw Error("Ambiguous application. Use an explicit executable path.");
    return distinct.values().next().value;
  }
  async function resolve(input) {
    // Explicit paths are for trusted local callers only. The command boundary
    // below continues to accept just the catalog.
    if (absolute(input) && /\.exe$/i.test(input) && exists(input))
      return { file: input, args: [] };
    const key = String(input).trim().toLowerCase();
    const name = Object.keys(apps).find(
      (n) =>
        n === key ||
        apps[n].label.toLowerCase() === key ||
        "microsoft " + n === key,
    );
    if (!name) throw Error("Unsupported app");
    const app = apps[name];
    const exe = (
      app.exe || path.basename(app.system || app.paths?.[0] || name + ".exe")
    ).toLowerCase();
    const direct = (file) => ({ file, args: [] });
    for (const root of new Set([
      env.ProgramFiles,
      env.ProgramW6432,
      env["ProgramFiles(x86)"],
    ]))
      for (const relative of app.paths || []) {
        const file = fileAt(root, relative);
        if (file) return direct(file);
      }
    const fixed =
      fileAt(env.LOCALAPPDATA, app.user) || fileAt(env.SystemRoot, app.system);
    if (fixed) return direct(fixed);
    if (!cache || now() >= expires) {
      cache = Promise.resolve(scan());
      expires = now() + ttl;
    }
    const rows = await cache;
    const exact = (row) =>
      [name, app.label.toLowerCase(), "microsoft " + name].includes(
        row.name?.toLowerCase(),
      );
    for (const tier of ["HKCU", "HKLM", "shortcut"]) {
      const file = unique(
        rows
          .filter(
            (row) =>
              row.tier === tier &&
              (tier === "shortcut"
                ? exact(row)
                : row.name?.toLowerCase() === exe),
          )
          .map((row) => row.file?.replace(/^"([^"]+)"$/, "$1"))
          .filter(
            (file) =>
              absolute(file) &&
              path.basename(file).toLowerCase() === exe &&
              exists(file),
          ),
      );
      if (file) return direct(file);
    }
    if (app.id) {
      const id =
        rows.find((row) => row.tier === "package" && row.id === app.id)?.id ||
        unique(
          rows
            .filter(
              (row) =>
                row.tier === "package" &&
                exact(row) &&
                /^[\w.\-]+![\w.\-]+$/.test(row.id) &&
                row.id.split("!")[0] === app.id.split("!")[0],
            )
            .map((row) => row.id),
        ) ||
        app.id;
      try {
        if (installed(id.split("!")[0])) {
          const file = fileAt(env.SystemRoot, "explorer.exe");
          if (file) return { file, args: ["shell:AppsFolder\\" + id] };
        }
      } catch {
        throw Error("Could not check whether " + app.label + " is installed.");
      }
    }
    if (allowPath && absolute(env.SystemRoot)) {
      const file = unique(
        (env.PATH || "").split(";").map((root) => fileAt(root, exe)),
      );
      if (file) return direct(file);
    }
    throw Error(
      app.label + " was not found in a standard Windows installation.",
    );
  }
  return { resolve, invalidate };
}
const resolver = createAppResolver();
const chromeResolver = createAppResolver({ allowPath: false });
async function openWindowsApp(name, { run = spawn, ...options } = {}) {
  if (!Object.hasOwn(apps, name)) throw Error("Unsupported app");
  const app = apps[name];
  const { file, args } = await (
    Object.keys(options).length
      ? createAppResolver({ ...options, allowPath: name !== "chrome" })
      : name === "chrome"
        ? chromeResolver
        : resolver
  ).resolve(name);
  try {
    const child = run(file, args, {
      detached: true,
      stdio: "ignore",
      shell: false,
    });
    await once(child, "spawn");
    child.unref();
    // Store apps use Explorer to launch. It isn't the app that should get input.
    if (!app.id) return path.basename(file);
  } catch {
    // A spawn error can contain the user's full installation path.
    throw Error("Could not open " + app.label + ".");
  }
}

module.exports = {
  windowsApps,
  openWindowsApp,
  createAppResolver,
  resolveWindowsApp: resolver.resolve,
  invalidateAppCache: resolver.invalidate,
};
