// Main process only. Explorer exposes the order and names in the signed-in
// user's registry. Do not write it or depend on private shell COM interfaces.
const { desktops } = require("../workspace");
const root =
  "Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VirtualDesktops";
const changed = "Paused · The target changed. Ask again.";

function windowsWorkspace(platform, screen, driver, ownWindows) {
  if (platform !== "win32") return null;
  try {
    return open(screen, driver, ownWindows);
  } catch {
    return null;
  }
}

function open(screen, driver, ownWindows) {
  const ffi = require("koffi");
  const user = ffi.load("user32.dll");
  const read = ffi
    .load("advapi32.dll")
    .func(
      "int RegGetValueW(intptr_t, const char16_t *, const char16_t *, uint32_t, void *, void *, _Inout_ uint32_t *)",
    );
  function value(key, field, type, capacity) {
    const bytes = Buffer.alloc(capacity),
      n = [capacity];
    // HKEY_CURRENT_USER, sign extended to the native handle width.
    if (read(-2147483647, key, field, type, null, bytes, n) !== 0) return null;
    return bytes.subarray(0, n[0]);
  }
  const current = () => {
    const id = value(root, "CurrentVirtualDesktop", 8, 16);
    return id?.length === 16 ? id.toString("hex") : null;
  };
  // Convert the registry's little-endian GUID to its subkey spelling.
  function name(id) {
    const b = Buffer.from(id, "hex");
    b.subarray(0, 4).reverse();
    b.subarray(4, 6).reverse();
    b.subarray(6, 8).reverse();
    const guid = b
      .toString("hex")
      .replace(
        /^(........)(....)(....)(....)(............)$/,
        "{$1-$2-$3-$4-$5}",
      );
    return value(`${root}\\Desktops\\${guid}`, "Name", 2, 1024)
      ?.toString("utf16le")
      .replace(/\0.*$/s, "");
  }
  function list() {
    const all = value(root, "VirtualDesktopIDs", 8, 16384);
    if (!all?.length || all.length % 16) return null;
    const ids = all.toString("hex").match(/.{32}/g);
    return desktops(ids, current(), ids.map(name));
  }

  // Documented IVirtualDesktopManager only. The COM object lives for one
  // enumeration or move, in Electron's main thread apartment.
  const ole = ffi.load("ole32.dll");
  const guid = ole.func("int CLSIDFromString(const char16_t *, void *)");
  const create = ole.func(
    "int CoCreateInstance(const void *, void *, uint32_t, const void *, _Out_ void **)",
  );
  const cls = Buffer.alloc(16),
    iid = Buffer.alloc(16);
  if (
    guid("{AA509086-5CA9-4C25-8F95-589D3C07B48A}", cls) ||
    guid("{A5CD92FF-29BE-454C-8D04-D82879FB3F1B}", iid)
  )
    throw Error(changed);
  const release = ffi.proto("__stdcall", null, "uint32_t", ["void *"]);
  const method = ffi.proto("__stdcall", null, "int", [
    "void *",
    "void *",
    "void *",
  ]);
  function manager(use) {
    const out = [null];
    if (create(cls, null, 1, iid, out) !== 0 || !out[0])
      throw Error("Check Task View and try again.");
    const self = out[0],
      table = ffi.decode(self, "void *");
    const slot = (i) => ffi.decode(table, i * ffi.sizeof("void *"), "void *");
    try {
      return use((i, hwnd, data) =>
        ffi.call(slot(i), method, self, hwnd, data),
      );
    } finally {
      ffi.call(slot(2), release, self);
    }
  }
  function follow(id) {
    manager((call) => {
      for (const win of ownWindows()) {
        const hwnd = ffi.decode(win.getNativeWindowHandle(), "void *");
        const on = Buffer.alloc(4);
        if (call(3, hwnd, on) === 0 && on.readInt32LE()) continue;
        if (current() !== id || call(5, hwnd, Buffer.from(id, "hex")) !== 0)
          throw Error(changed);
      }
    });
  }
  const callback = ffi.proto("__stdcall", null, "int", ["void *", "intptr_t"]);
  const enumerate = user.func("EnumWindows", "int", [
    ffi.pointer(callback),
    "intptr_t",
  ]);
  const text = user.func("int GetWindowTextW(void *, void *, int)");
  const visible = user.func("int IsWindowVisible(void *)");
  const minimized = user.func("int IsIconic(void *)");
  const rect = user.func("int GetWindowRect(void *, void *)");
  const owner = user.func(
    "uint32_t GetWindowThreadProcessId(void *, _Out_ uint32_t *)",
  );
  const restore = user.func("int ShowWindowAsync(void *, int)");
  const monitor = user.func("void *MonitorFromRect(const void *, uint32_t)");
  const windowMonitor = user.func("void *MonitorFromWindow(void *, uint32_t)");
  const info = user.func("int GetMonitorInfoW(void *, void *)");
  function bounds(b, offset = 0) {
    const x = b.readInt32LE(offset),
      y = b.readInt32LE(offset + 4);
    return {
      x,
      y,
      width: b.readInt32LE(offset + 8) - x,
      height: b.readInt32LE(offset + 12) - y,
    };
  }
  function physical(d) {
    // DIP sizes can be rounded (e.g. 1707 at 150%). Read the actual edges.
    const { x, y, width, height } = screen.dipToScreenRect(null, d.bounds);
    const area = Buffer.alloc(16),
      data = Buffer.alloc(40);
    [x, y, x + width, y + height].forEach((v, i) =>
      area.writeInt32LE(v, i * 4),
    );
    data.writeUInt32LE(data.length);
    const h = monitor(area, 0);
    if (!h || !info(h, data)) throw Error(changed);
    const b = bounds(data, 4);
    if (
      Math.abs(b.x - x) > 2 ||
      Math.abs(b.y - y) > 2 ||
      Math.abs(b.width - width) > 2 ||
      Math.abs(b.height - height) > 2
    )
      throw Error(changed);
    return b;
  }
  function windows() {
    return manager((call) => {
      const result = [];
      if (
        !enumerate((handle) => {
          try {
            const pid = [0];
            if (
              !visible(handle) ||
              !owner(handle, pid) ||
              pid[0] === process.pid
            )
              return 1;
            const title = Buffer.alloc(2048),
              area = Buffer.alloc(16),
              id = Buffer.alloc(16);
            const length = text(handle, title, 1024);
            if (
              !length ||
              length === 1023 ||
              !rect(handle, area) ||
              call(4, handle, id) !== 0
            )
              return 1;
            if (minimized(handle)) {
              // Windows returns the pre-minimize monitor, not the icon's sentinel rect.
              const h = windowMonitor(handle, 0),
                data = Buffer.alloc(40);
              data.writeUInt32LE(data.length);
              if (!h || !info(h, data)) return 1;
              data.copy(area, 0, 4, 20);
            }
            result.push({
              handle,
              pid: pid[0],
              title: title.toString("utf16le", 0, length * 2),
              desktop: id.toString("hex"),
              bounds: bounds(area),
            });
            return 1;
          } catch {
            return 0;
          }
        }, 0)
      )
        throw Error(changed);
      return result;
    });
  }
  return {
    current,
    list,
    windows,
    physical,
    follow,
    foreground: driver.active,
    prepare: () => manager(() => {}),
    switch: (direction) =>
      driver.press(direction === 1 ? "meta+ctrl+right" : "meta+ctrl+left"),
    focus(w) {
      const pid = [0];
      if (current() !== w.desktop || !owner(w.handle, pid) || pid[0] !== w.pid)
        return false;
      if (minimized(w.handle)) restore(w.handle, 9);
      return !!driver.focus(w.handle) && driver.active() === w.handle;
    },
    drag: driver.drag,
  };
}
module.exports = { windowsWorkspace };
