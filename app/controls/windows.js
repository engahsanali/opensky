const { getDaemonClient, shutdownDaemon } = require("./windows-client");
const { spawn } = require("node:child_process");
const { win32: path } = require("node:path");
const { cleanName, focusData, roles, containers } = require("./map");

// Windows PowerShell ships with the .NET Framework UI Automation client. Keep
// it out of Electron's UI thread: a single provider call can block indefinitely.
// This entire command is constant. Requests carry only a PID, operation flags,
// window token, point and (after verification) a fixed acknowledgement.
const script = String.raw`
$ErrorActionPreference = 'Stop'
$writer = [IO.StreamWriter]::new([Console]::OpenStandardOutput(), [Text.UTF8Encoding]::new($false))
$writer.AutoFlush = $true
# Use the installed .NET Framework's WPF assemblies directly. A name-only
# Add-Type can spend the entire input deadline searching for a module.
$wpf = [IO.Path]::Combine([Runtime.InteropServices.RuntimeEnvironment]::GetRuntimeDirectory(), 'WPF')
$references = foreach ($lib in 'WindowsBase', 'UIAutomationTypes', 'UIAutomationClient') {
  $file = [IO.Path]::Combine($wpf, $lib + '.dll')
  [void][Reflection.Assembly]::LoadFrom($file)
  $file
}
Import-Module -Name ([IO.Path]::Combine($PSHOME, 'Modules', 'Microsoft.PowerShell.Utility', 'Microsoft.PowerShell.Utility.psd1'))
Add-Type -ReferencedAssemblies $references -TypeDefinition @'
${require("node:fs").readFileSync(require("node:path").join(__dirname, "windows-uia.cs"), "utf8").trimEnd()}

'@
$line = [Console]::ReadLine()
if ($null -eq $line) { exit 0 }
$request = ConvertFrom-Json -InputObject $line
# Compiling takes a second, so this one stays and answers until stdin closes.
if ($request.follow) {
  while ($null -ne $line) {
    $request = ConvertFrom-Json -InputObject $line
    $reply = @{ id = $request.id; focus = $null }
    if ($request.named -and $request.self) {
      # Never cache a previous walk. Only the helper process is reused.
      try {
        $view = [ActiveWindow]::new($request.self)
        $view.Walk($true)
        if ($view.Active()) { $reply.view = $view }
      } catch {}
    } elseif ($request.window) {
      # Read only. Start with the current foreground window every time.
      try {
        $view = [ActiveWindow]::new($request.self)
        if ($view.window -ceq $request.window) {
          $view.Probe($request.x, $request.y)
          if ($view.Active()) { $reply.view = $view }
        }
      } catch {}
    } elseif ($request.self) {
      try { $reply.focus = [ActiveWindow]::Focus($request.self) } catch {}
    }
    $writer.WriteLine((ConvertTo-Json -InputObject $reply -Depth 4 -Compress))
    $view = $reply = $null
    $line = [Console]::ReadLine()
  }
  exit 0
}
# Starting took until here. From now on the app is being asked.
$writer.WriteLine('"ready"')
if ($request.at) {
  $view = [ActiveWindow]::new($request.self, $request.at.x, $request.at.y)
} else {
  $view = [ActiveWindow]::new($request.self)
}
if ($request.window) {
  if ($request.window -cne $view.window) { exit 1 }
  $view.Probe($request.x, $request.y)
} else {
  $view.Walk([bool]$request.named)
}
if (!$view.Active()) { exit 1 }
$writer.WriteLine((ConvertTo-Json -InputObject $view -Depth 4 -Compress))
if ($request.press -and [Console]::ReadLine() -ceq 'invoke') {
  $writer.WriteLine($view.Press().ToString().ToLowerInvariant())
}
`;

const token = (value) =>
  typeof value === "string" && /^[a-f0-9]{64}$/.test(value);

function item(value) {
  if (!value) return null;
  const { id, role, x, y, width, height, state } = value;
  const sensitive = !!(value.sensitive || value.isPassword || value.password);
  const name =
    sensitive || ["window", "dialog", "document"].includes(role)
      ? ""
      : cleanName(value.name)
        ? value.name
        : "";
  const extended = typeof value.enabled === "boolean";
  if (
    !token(id) ||
    (state != null && typeof state !== "boolean") ||
    !roles.has(role) ||
    (!name &&
      !sensitive &&
      !containers.has(role) &&
      !["edit", "combobox"].includes(role)) ||
    (["edit", "combobox"].includes(role) && !extended && !sensitive) ||
    ![x, y, width, height].every(
      (n) => Number.isFinite(n) && Math.abs(n) <= 1_000_000,
    ) ||
    width < 1 ||
    height < 1
  )
    return null;
  const result = { id, name, role, x, y, width, height };
  if (extended || sensitive)
    for (const key of [
      "enabled",
      "focused",
      "focusable",
      "writable",
      "invokable",
      "browser",
    ])
      result[key] = value[key] === true;
  if (sensitive) result.sensitive = true;
  if (state != null) result.state = state;
  return result;
}

function snapshotData(value, named) {
  if (
    !token(value?.window) ||
    !Array.isArray(value.controls) ||
    value.controls.length > (named ? 512 : 96) ||
    (value.truncated !== undefined && typeof value.truncated !== "boolean")
  )
    return null;
  const controls = value.controls.map(item).filter(Boolean);
  if (new Set(controls.map((c) => c.id)).size !== controls.length) return null;
  return {
    window: value.window,
    controls,
    ...(value.truncated && { truncated: true }),
  };
}

function sameTarget(reply, window, expected) {
  if (
    reply?.window !== window ||
    !Array.isArray(reply.controls) ||
    reply.controls.length !== 1
  )
    return false;
  const current = item(reply.controls[0]);
  return (
    current &&
    current.state === expected.state &&
    Object.keys(expected).every((key) => current[key] === expected[key])
  );
}

function openHelper(start) {
  const { SystemRoot = "C:\\Windows", TEMP, TMP } = process.env;
  const dir = path.join(SystemRoot, "System32", "WindowsPowerShell", "v1.0");
  return start(
    path.join(dir, "powershell.exe"),
    ["-NoLogo", "-NoProfile", "-NonInteractive", "-Mta", "-Command", script],
    {
      shell: false,
      windowsHide: true,
      stdio: ["pipe", "pipe", "ignore"],
      cwd: dir,
      env: {
        SystemRoot,
        WINDIR: SystemRoot,
        TEMP,
        TMP,
        // PowerShell and the .NET compiler need their normal per-user cache
        // directories. Keep provider keys and third-party module paths out.
        USERPROFILE: process.env.USERPROFILE,
        APPDATA: process.env.APPDATA,
        LOCALAPPDATA: process.env.LOCALAPPDATA,
        ProgramData: process.env.ProgramData,
        ProgramFiles: process.env.ProgramFiles,
        ComSpec: path.join(SystemRoot, "System32", "cmd.exe"),
        PATH: [path.join(SystemRoot, "System32"), SystemRoot, dir].join(";"),
        PSModulePath: path.join(dir, "Modules"),
      },
    },
  );
}

function createAdapter(
  start = process.platform === "win32" && spawn,
  {
    timeout = 1850,
    reader,
    names,
    daemon = start === spawn ? getDaemonClient : () => null,
  } = {},
) {
  function run(method, options) {
    const { window, control, signal, check } = options ?? {};
    const reading = method === "snapshot",
      press = method === "press";
    const failure = reading ? null : false;
    if (!start || signal?.aborted) return Promise.resolve(failure);
    const request = { self: process.pid };
    if (reading && options?.named === true) {
      // Keep long local walks off the keyboard helper. A separate display
      // still requires its own point-bound one-shot lookup.
      if (names && !options.at && !daemon()) return names.snapshot(signal);
      request.named = true;
    }
    if (options?.at) {
      const { x, y } = options.at;
      if (
        ![x, y].every(
          (v) => Number.isSafeInteger(v) && Math.abs(v) <= 1_000_000,
        )
      )
        return Promise.resolve(failure);
      request.at = { x, y };
    }
    let expected;
    if (!reading) {
      expected = item(control);
      if (!token(window) || !expected || (press && expected.role !== "button"))
        return Promise.resolve(false);
      request.window = window;
      request.x = Math.floor(expected.x + expected.width / 2);
      request.y = Math.floor(expected.y + expected.height / 2);
      if (!press && !request.at) {
        const probe = !daemon() && reader?.probe(request, signal);
        if (probe)
          return probe.then(
            (reply) =>
              !signal?.aborted && !!sameTarget(reply, window, expected),
          );
      }
      request.press = press;
    }

    const client = daemon();
    if (client)
      return (async () => {
        if (!(await client.connected)) {
          if (signal?.aborted) return failure;
          if (reading && request.named && names && !options.at)
            return names.snapshot(signal);
          if (!reading && !press && !request.at) {
            const probe = reader?.probe(request, signal);
            if (probe)
              return probe.then(
                (reply) =>
                  !signal?.aborted && !!sameTarget(reply, window, expected),
              );
          }
          return legacy();
        }
        if (signal?.aborted) return failure;
        const params = { window, control: expected, at: options?.at };
        const opts = { signal, timeout };
        if (reading) {
          const data = await client.request(
            "snapshot",
            {
              full: options?.full !== false,
              named: options?.named === true,
              at: options?.at,
            },
            opts,
          );
          const snap = snapshotData(data, options?.named);
          return (
            snap && {
              ...snap,
              monitor: data.monitor,
              partial:
                snap.controls.length !== data.controls.length || data.partial,
            }
          );
        }
        if ((await client.request("checkTarget", params, opts)) !== true)
          return false;
        if (!press) return true;
        const native = async () =>
          (await client.request("press", params, opts)) === true;
        if (expected.browser) {
          const { createBrowserBackend } = require("../browser-backend");
          return createBrowserBackend({
            signal,
            check: async () => {
              if ((await client.request("checkTarget", params, opts)) !== true)
                throw Error("Target changed");
              return check?.();
            },
          }).routeAction({ control: expected, native });
        }
        if ((check && (await check()) === false) || signal?.aborted)
          return false;
        return native();
      })().catch(() => failure);
    return legacy();
    function legacy() {
      return new Promise((resolve) => {
        let child,
          buffer = "",
          checking = false,
          confirmed = false,
          result,
          done = false;
        const finish = (value) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          clearTimeout(ready);
          signal?.removeEventListener("abort", cancel);
          if (child?.exitCode === null) child.kill();
          resolve(value);
        };
        const cancel = () => finish(failure);
        // Starting PowerShell takes about a second, and longer on a slow computer.
        // If it wasn't ready in time, that doesn't mean the control changed, so
        // the caller is told: "late" for a check, "unsent" for a press. That's
        // only said while nothing can have been pressed. Once it's ready, an app
        // that keeps it waiting is a different matter and counts as a no.
        const unknown = reading ? null : press ? "unsent" : "late";
        let ready, stuck;
        const late = () =>
          finish(confirmed || checking || stuck ? failure : unknown);
        const deadline = performance.now() + timeout;
        const timer = setTimeout(late, timeout);
        try {
          child = openHelper(start);
          signal?.addEventListener("abort", cancel, { once: true });
          child.once("error", late);
          child.stdin.once("error", cancel);
          child.stdout.once("error", cancel);
          child.once("close", (code) =>
            finish(
              code === 0 && result !== undefined && !buffer && !signal?.aborted
                ? result
                : failure,
            ),
          );
          child.stdout.setEncoding("utf8").on("data", async (chunk) => {
            if (done) return;
            buffer += chunk;
            if (
              checking ||
              buffer.length > (request.named ? 512 : 96) * 1024 ||
              result !== undefined
            )
              return cancel();
            if (!ready && /^"ready"\r?\n/.test(buffer)) {
              buffer = buffer.replace(/^"ready"\r?\n/, "");
              ready = setTimeout(() => (stuck = true), 600);
            }
            if (!buffer.includes("\n")) return;
            try {
              const reply = JSON.parse(buffer);
              buffer = "";
              if (reading) return (result = snapshotData(reply, request.named));
              if (confirmed) return (result = reply === true);
              if (signal?.aborted || !sameTarget(reply, window, expected))
                return cancel();
              if (!press) return (result = true);

              // A user may take over while PowerShell or a provider starts.
              if (check) {
                checking = true;
                if ((await check()) === false) return cancel();
                checking = false;
              }
              if (done || signal?.aborted) return cancel();
              // Too little time left to hear how the press went. Nothing was
              // pressed yet, so say that instead.
              if (performance.now() >= deadline - 400) return finish(unknown);
              confirmed = true;
              child.stdin.end("invoke\n");
            } catch {
              cancel();
            }
          });
          const line = JSON.stringify(request) + "\n";
          if (press) child.stdin.write(line);
          else child.stdin.end(line);
        } catch {
          cancel();
        }
      });
    }
  }
  return {
    close: () => names?.dispose(),
    snapshot: (options) => run("snapshot", options),
    matches: (options) => run("matches", options),
    press: (options) => run("press", options),
    ...Object.fromEntries(
      ["focus", "setValue", "invoke", "pressFocused"].map((method) => [
        method,
        (options) => change(method, options, daemon),
      ]),
    ),
  };
}

// One helper that stays ready between requests, because starting it takes about
// a second. It only looks when asked, and leaves after a while without work.
function createKeys(
  start = process.platform === "win32" && spawn,
  idle = 600_000,
) {
  let helper,
    count = 0,
    // How often it left without a single answer, such as where PowerShell isn't
    // allowed. Starting it again and again wouldn't help.
    failures = 0;
  function close(old = helper) {
    if (!old) return;
    if (helper === old) helper = undefined;
    clearTimeout(old.idle);
    for (const resolve of old.waiting.values()) resolve(null);
    old.waiting.clear();
    if (old.child.exitCode === null) old.child.kill();
  }
  function open() {
    if (helper) return helper;
    if (failures >= 3) throw Error("The keyboard helper doesn’t start.");
    const current = (helper = {
      child: openHelper(start),
      waiting: new Map(),
      buffer: "",
    });
    const gone = () => {
      if (helper === current && !current.ready) failures++;
      close(current);
    };
    current.gone = gone;
    const { child } = current;
    child.once("error", gone).once("close", gone);
    child.stdin.once("error", gone);
    child.stdout.once("error", gone);
    child.stdout.setEncoding("utf8").on("data", (chunk) => {
      current.buffer += chunk;
      const lines = current.buffer.split("\n");
      current.buffer = lines.pop();
      const limit = current.named ? 512 * 1024 : 4096;
      if (
        current.buffer.length > limit ||
        lines.some((line) => line.length > limit)
      )
        return gone();
      for (const line of lines)
        try {
          const reply = JSON.parse(line);
          current.ready = true;
          failures = 0;
          current.waiting.get(reply.id)?.(reply);
        } catch {
          return gone();
        }
    });
    child.unref?.();
    return current;
  }
  function ask(request, signal) {
    if (!start || signal?.aborted) return Promise.resolve(null);
    return new Promise((resolve) => {
      let current;
      try {
        current = open();
      } catch {
        helper = undefined;
        return resolve(null);
      }
      current.named = request.named === true;
      const id = ++count;
      // A helper that never answers is stuck, so it goes. The first answer can
      // take several seconds on a slow computer.
      const stuck = setTimeout(
        () => current.gone(),
        current.ready ? 5000 : 30_000,
      );
      stuck.unref();
      // A partially read map is never usable. Stop the slow walk as soon
      // as its owner cancels so it cannot delay a subsequent request.
      const abort = () => (request.named ? close(current) : resolve(null));
      current.waiting.set(id, (value) => {
        clearTimeout(stuck);
        current.waiting.delete(id);
        signal?.removeEventListener("abort", abort);
        resolve(value);
      });
      signal?.addEventListener("abort", abort, { once: true });
      clearTimeout(current.idle);
      current.idle = setTimeout(() => close(current), idle);
      current.idle.unref();
      current.child.stdin.write(
        JSON.stringify({ ...request, follow: true, id }) + "\n",
      );
    });
  }

  const client = () => start === spawn && getDaemonClient();
  const warm = () => {
    const c = client();
    if (!c) void ask({});
    else
      void c.connected.then((ok) => {
        if (!ok) void ask({});
      });
  };
  return {
    // Until it's ready, the answer is unknown. Waiting would only hold up the
    // request, and by then the picture is too old for the answer.
    async focus({ signal } = {}) {
      const c = client();
      if (c && (await c.connected))
        return focusData(
          await c.request("getForegroundWindow", {}, { signal }),
          token,
        );
      if (helper?.ready) {
        const reply = await ask({ self: process.pid }, signal);
        return focusData(reply?.focus, token);
      }
      if (!helper && !signal?.aborted) warm();

      return null;
    },
    async snapshot(signal) {
      const reply = await ask({ self: process.pid, named: true }, signal);
      return signal?.aborted ? null : snapshotData(reply?.view, true);
    },
    // Only use an already running helper. A failed probe is final.
    probe(request, signal) {
      if (helper?.ready)
        return ask(request, signal).then((reply) => reply?.view);
    },
    warm,
    dispose: () => close(),
  };
}

async function captureScreen({ region, format, maxSide, signal } = {}) {
  const shot = await getDaemonClient()?.request(
    "capture",
    { region, format, maxSide },
    { signal, timeout: 5000 },
  );
  return shot && { ...shot, ...shot.bounds };
}
async function change(
  method,
  { window, control, value, signal, check },
  daemon = getDaemonClient,
) {
  const client = daemon();
  if (
    !client ||
    !token(window) ||
    !token(control?.id) ||
    !(await client.connected) ||
    signal?.aborted
  )
    return false;
  if (
    method === "pressFocused" &&
    (!["Enter", "Tab"].includes(value) ||
      control.sensitive ||
      control.isPassword ||
      control.password)
  )
    return false;
  if (
    method === "setValue" &&
    (typeof value !== "string" ||
      control.sensitive ||
      control.isPassword ||
      control.password)
  )
    return false;
  if ((check && (await check()) === false) || signal?.aborted) return false;
  return (
    (await client.request(method, { window, control, value }, { signal })) ===
    true
  );
}
module.exports = {
  createAdapter,
  createKeys,
  ...createAdapter(),
  getDaemonClient,
  shutdownDaemon,
  captureScreen,
  focusControl: (options) => change("focus", options),
  setControlValue: (options) => change("setValue", options),
};
