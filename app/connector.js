// ChatGPT sign-in goes through Codex, a program from OpenAI. People without it
// shouldn't need a terminal, so Opensky can fetch the pinned release itself.
// Codex uses a second executable from the same package to call desktop tools.
const fs = require("node:fs");
const path = require("node:path");
const { pipeline } = require("node:stream/promises");
const { Writable } = require("node:stream");
const { createGunzip } = require("node:zlib");
const { download, DownloadError } = require("./download");

const version = "0.178.0";
const builds = {
  "darwin-arm64": [
    "aarch64-apple-darwin",
    144187423,
    "q28a5045JXJ76XC+YkT/YdBg3Ua9VkycXxhK2YEO41FeTWoFA/Vypsd2xpfp6//+k8oQp9c+Enhkb0IesB0yQg==",
  ],
  "darwin-x64": [
    "x86_64-apple-darwin",
    155586237,
    "mJ/DMpC5UqlqcO44b0x50dNb674Ml4UZA44b5CmqqCm+PFcHUdQLkwprXF/moj+6H0MFapPKN4DX6eF3kE65sA==",
  ],
  "win32-x64": [
    "x86_64-pc-windows-msvc",
    169649929,
    "/U9I4O4fMDw6NHxvFhgtWnE0LVnQHIOz/dE8ktVFCH/K6dE/3AeDTa2/02KJ9/Itle7zxIyTjYepypJJmLnzAg==",
  ],
  "win32-arm64": [
    "aarch64-pc-windows-msvc",
    157676187,
    "Jjm78BUZa0emHO1MzFsmj/8M+rsmyUWcBvBJwILosu0CIqCZ894YyxEAI7Z/8a7Eebd1RgUgLJ8yNPoKOhfxCA==",
  ],
};
const extension = process.platform === "win32" ? ".exe" : "";
const program = "codex" + extension;
const host = "codex-code-mode-host" + extension;
let folder = "";
function useConnectorFolder(dir) {
  folder = dir;
}
const installed = (file) => {
  try {
    const stat = fs.lstatSync(file, { throwIfNoEntry: false });
    return stat?.isFile() && stat.size > 0;
  } catch (error) {
    if (["ENOENT", "EACCES", "EPERM"].includes(error.code)) return false;
    throw error;
  }
};
function missingComponents(dir, platform = process.platform) {
  const suffix = platform === "win32" ? ".exe" : "";
  return ["codex", "codex-code-mode-host"]
    .map((name) => name + suffix)
    .filter((name) => !installed(path.join(dir, name)));
}
// A standard user can open their registered package but usually cannot
// enumerate WindowsApps. Ask Windows for the current user's package names.
function registeredPackages() {
  if (process.platform !== "win32") return [];
  try {
    const list = require("koffi")
      .load("kernel32.dll")
      .func(
        "int GetPackagesByPackageFamily(const char16_t *, _Inout_ uint32_t *, void *, _Inout_ uint32_t *, void *)",
      );
    const count = [0],
      size = [0],
      family = "OpenAI.Codex_2p2nqsd0c76g0";
    if (
      list(family, count, null, size, null) !== 122 ||
      count[0] > 128 ||
      size[0] > 65536
    )
      return [];
    const names = Buffer.alloc(size[0] * 2);
    const pointers = Buffer.alloc(count[0] * 8);
    if (list(family, count, pointers, size, names) !== 0) return [];
    return names.toString("utf16le").split("\0").filter(Boolean);
  } catch {
    return [];
  }
}
function windowsConnectorPaths({
  env = process.env ?? {},
  readdir = fs.readdirSync,
  registered = env === process.env ? registeredPackages : () => [],
} = {}) {
  const roots = [];
  if (env.LOCALAPPDATA)
    roots.push(path.join(env.LOCALAPPDATA, "OpenAI", "Codex", "bin"));
  const apps = path.join(
    env.ProgramFiles || "C:\\Program Files",
    "WindowsApps",
  );
  const names = registered();
  try {
    names.push(...readdir(apps));
  } catch (error) {
    if (!["ENOENT", "EACCES", "EPERM"].includes(error.code)) throw error;
  }
  const packages = [...new Set(names)]
    .filter((name) => /^OpenAI\.Codex_[^\\/]+$/.test(name))
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }));
  for (const name of packages)
    roots.push(path.join(apps, name, "app", "resources"));
  return roots;
}
function discoverWindowsConnector(
  options,
  dirs = windowsConnectorPaths(options),
) {
  for (const dir of dirs)
    if (!missingComponents(dir, "win32").length)
      return path.join(dir, "codex.exe");
  return "";
}
function managedMissing() {
  if (!folder) return [];
  const missing = missingComponents(path.join(folder, version));
  return missing.length === 1 ? missing : [];
}
function connectorPath() {
  if (!folder) return "";
  const bin = path.join(folder, version);
  const cli = path.join(bin, program);
  return installed(cli) && installed(path.join(bin, host)) ? cli : "";
}

// Stream only regular files selected by the caller. The runtime selector
// restricts output to validated basenames inside the managed directory.
class Extract extends Writable {
  constructor(wanted, output) {
    super();
    Object.assign(this, { wanted, output, rest: Buffer.alloc(0), left: 0 });
    this.padding = 0;
    this.found = false;
  }
  _write(chunk, _, done) {
    try {
      this.take(chunk);
      done();
    } catch (error) {
      done(error);
    }
  }
  take(chunk) {
    let data = this.rest.length ? Buffer.concat([this.rest, chunk]) : chunk;
    while (data.length) {
      if (this.left) {
        const part = data.subarray(0, this.left);
        if (this.file != null) fs.writeSync(this.file, part);
        this.left -= part.length;
        data = data.subarray(part.length);
        if (!this.left && this.file != null) {
          fs.closeSync(this.file);
          this.file = null;
          this.found = true;
        }
        continue;
      }
      if (this.padding) {
        const skip = Math.min(this.padding, data.length);
        this.padding -= skip;
        data = data.subarray(skip);
        continue;
      }
      if (data.length < 512) break;
      const header = data.subarray(0, 512);
      data = data.subarray(512);
      if (header.every((byte) => !byte)) continue;
      const text = (from, to) =>
        header.toString("utf8", from, to).replace(/\0.*$/s, "");
      const size = parseInt(text(124, 136).trim(), 8);
      if (!(size >= 0) || size > 2e9) throw new DownloadError("changed");
      const prefix = text(345, 500);
      const name = (prefix ? prefix + "/" : "") + text(0, 100);
      this.left = size;
      this.padding = (512 - (size % 512)) % 512;
      const output =
        typeof this.wanted === "function"
          ? this.wanted(name)
          : name === this.wanted
            ? this.output
            : null;
      if (output && ["0", "\0", ""].includes(text(156, 157))) {
        if (!size || (this.found && typeof this.wanted !== "function"))
          throw new DownloadError("changed");
        this.file = fs.openSync(output, "wx", 0o755);
      }
    }
    this.rest = data.length ? Buffer.from(data) : Buffer.alloc(0);
  }
  _destroy(error, done) {
    if (this.file != null) fs.closeSync(this.file);
    done(error);
  }
}
// Keep runtime siblings from the verified package alongside the two programs.
// Only direct regular files in its bin directory can become local filenames.
async function extractRuntime(
  archive,
  target,
  dir,
  platform = process.platform,
) {
  const staged = new Map();
  const prefix = `package/vendor/${target}/bin/`;
  const stream = new Extract((name) => {
    if (!name.startsWith(prefix)) return null;
    const base = name.slice(prefix.length);
    if (!/^[a-zA-Z0-9_.-]+$/.test(base) || base === "." || base === "..")
      return null;
    const output = path.join(dir, base);
    if (installed(output)) return null;
    if (staged.has(output)) throw new DownloadError("changed");
    const temp = output + ".new";
    fs.rmSync(temp, { force: true });
    staged.set(output, temp);
    return temp;
  });
  try {
    await pipeline(fs.createReadStream(archive), createGunzip(), stream);
    if (stream.left || stream.rest.length || stream.padding)
      throw new DownloadError("changed");
    for (const name of ["codex", "codex-code-mode-host"]) {
      const component = name + (platform === "win32" ? ".exe" : "");
      const file = path.join(dir, component);
      if (!installed(file) && !installed(staged.get(file) || file))
        throw Error("Codex connector is missing " + component);
    }
    for (const [output, temp] of staged) {
      if (installed(temp)) fs.renameSync(temp, output);
    }
  } finally {
    for (const temp of staged.values()) fs.rmSync(temp, { force: true });
  }
}
async function extract(archive, name, output) {
  const file = new Extract(name, output + ".new");
  fs.rmSync(file.output, { force: true });
  try {
    await pipeline(fs.createReadStream(archive), createGunzip(), file);
    if (!file.found) throw new DownloadError("changed");
    fs.renameSync(file.output, output);
  } finally {
    fs.rmSync(file.output, { force: true });
  }
}
// Back and then ChatGPT again must share a single writer for the archive.
let installing;
function installConnector(options) {
  return (installing ??= install(options).finally(() => {
    installing = undefined;
  }));
}
async function install({ signal, progress, request } = {}) {
  const build = builds[process.platform + "-" + process.arch];
  if (!build || !folder) throw new DownloadError("failed");
  const [target, size, digest] = build;
  const output =
    connectorPath() ||
    (process.platform === "win32" && process.env && discoverWindowsConnector());
  if (output) return output;
  const archive = path.join(folder, version, "connector.tgz");
  // A crash may leave a completed file. Only trust a freshly verified
  // archive here. The downloader still resumes and checks a partial one.
  fs.rmSync(archive, { force: true });
  await download(
    {
      url: `https://registry.npmjs.org/@openai/codex/-/codex-${version}-${process.platform}-${process.arch}.tgz`,
      size,
      algorithm: "sha512",
      encoding: "base64",
      digest,
    },
    archive,
    { signal, progress, request },
  );
  try {
    signal?.throwIfAborted();
    await extractRuntime(archive, target, path.join(folder, version));
  } finally {
    fs.rmSync(archive, { force: true });
  }
  // Earlier versions are no longer used.
  for (const name of fs.readdirSync(folder))
    if (name !== version)
      fs.rmSync(path.join(folder, name), { recursive: true, force: true });
  return connectorPath();
}
module.exports = {
  useConnectorFolder,
  connectorPath,
  installConnector,
  extract,
  extractRuntime,
  missingComponents,
  managedMissing,
  windowsConnectorPaths,
  discoverWindowsConnector,
};
