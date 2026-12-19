const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { gzipSync } = require("node:zlib");
const {
  discoverWindowsConnector,
  missingComponents,
  extractRuntime,
} = require("../app/connector");

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "opensky-connector-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function write(dir, name, data = "synthetic executable") {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), data);
}
function archive(dir, entries) {
  const blocks = [];
  for (const [name, data] of Object.entries(entries)) {
    const header = Buffer.alloc(512);
    header.write("package/vendor/test/bin/" + name);
    header.write(Buffer.byteLength(data).toString(8).padStart(11, "0"), 124);
    header.write("0", 156);
    blocks.push(
      header,
      Buffer.from(data),
      Buffer.alloc((512 - (data.length % 512)) % 512),
    );
  }
  const file = path.join(dir, "sample.tgz");
  fs.writeFileSync(file, gzipSync(Buffer.concat(blocks)));
  return file;
}
test("WindowsApps discovery skips incomplete packages and preserves runtime location", (t) => {
  const dir = fixture(t);
  const resources = path.join(
    dir,
    "WindowsApps",
    "OpenAI.Codex_1_x64",
    "app",
    "resources",
  );
  write(resources, "codex.exe");
  assert.deepEqual(missingComponents(resources, "win32"), [
    "codex-code-mode-host.exe",
  ]);
  assert.equal(discoverWindowsConnector({ env: { ProgramFiles: dir } }), "");
  write(resources, "codex-code-mode-host.exe");
  assert.equal(
    discoverWindowsConnector({ env: { ProgramFiles: dir } }),
    path.join(resources, "codex.exe"),
  );
});
test("local application install works when WindowsApps is inaccessible", (t) => {
  const dir = fixture(t);
  const bin = path.join(dir, "OpenAI", "Codex", "bin");
  write(bin, "codex.exe");
  write(bin, "codex-code-mode-host.exe");
  assert.equal(
    discoverWindowsConnector({
      env: { LOCALAPPDATA: dir },
      readdir() {
        throw Object.assign(Error(), { code: "EACCES" });
      },
    }),
    path.join(bin, "codex.exe"),
  );
});
test("verified archive repairs missing host and retains sibling runtime files", async (t) => {
  const dir = fixture(t);
  write(dir, "codex.exe", "existing");
  const file = archive(dir, {
    "codex.exe": "new",
    "codex-code-mode-host.exe": "host",
    "runtime.dll": "runtime",
    "../escape.dll": "invalid",
  });
  await extractRuntime(file, "test", dir, "win32");
  assert.equal(
    fs.readFileSync(path.join(dir, "codex.exe"), "utf8"),
    "existing",
  );
  assert.equal(
    fs.readFileSync(path.join(dir, "runtime.dll"), "utf8"),
    "runtime",
  );
  assert.deepEqual(missingComponents(dir, "win32"), []);
  assert.equal(fs.existsSync(path.join(dir, "..", "escape.dll")), false);
});
test("incomplete archive names missing host and cleans staged files", async (t) => {
  const dir = fixture(t);
  const file = archive(dir, { "codex.exe": "cli" });
  await assert.rejects(
    extractRuntime(file, "test", dir, "win32"),
    /missing codex-code-mode-host\.exe/,
  );
  assert.equal(fs.existsSync(path.join(dir, "codex.exe.new")), false);
  assert.equal(fs.existsSync(path.join(dir, "codex.exe")), false);
});

test("registered package is discoverable even without WindowsApps enumeration", (t) => {
  const dir = fixture(t);
  const folder = "OpenAI.Codex_26.12.1_x64__2p2nqsd0c76g0";
  const resources = path.join(dir, "WindowsApps", folder, "app", "resources");
  write(resources, "codex.exe");
  write(resources, "codex-code-mode-host.exe");
  assert.equal(
    discoverWindowsConnector({
      env: { ProgramFiles: dir },
      registered: () => [folder],
      readdir() {
        throw Object.assign(Error(), { code: "EPERM" });
      },
    }),
    path.join(resources, "codex.exe"),
  );
});
