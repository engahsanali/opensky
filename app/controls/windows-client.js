const { spawn } = require("node:child_process");
const { randomUUID } = require("node:crypto");
const { existsSync } = require("node:fs");
const net = require("node:net");
const path = require("node:path");

const binary = path.join(
  __dirname.replace(/\.asar([\\/])/, ".asar.unpacked$1"),
  "bin",
  "opensky-win-daemon.exe",
);
let current,
  retryAt = 0;
function shutdownDaemon() {
  current?.close();
}

function getDaemonClient() {
  if (current) return current;
  if (
    process.platform !== "win32" ||
    performance.now() < retryAt ||
    !existsSync(binary)
  )
    return null;
  const name = "opensky-" + randomUUID();
  const { SystemRoot } = process.env;
  let child;
  try {
    child = spawn(binary, [String(process.pid), name], {
      windowsHide: true,
      stdio: ["ignore", "pipe", "ignore"],
      env: { SystemRoot, WINDIR: SystemRoot },
    });
  } catch {
    return null;
  }
  let socket,
    buffer = "",
    seq = 0,
    closed = false,
    ready;
  const waiting = new Map();
  const connected = new Promise((resolve) => (ready = resolve));
  const timer = setTimeout(close, 1500);
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    current = null;
    if (!socket || socket.connecting) retryAt = performance.now() + 5000;
    ready(false);
    socket?.destroy();
    child.stdout.destroy();
    if (child.exitCode === null) child.kill();
    for (const finish of waiting.values()) finish(null);
  }
  child.once("error", close).once("exit", close);
  child.stdout.once("error", close).once("data", () => {
    if (closed) return;
    socket = net.createConnection("\\\\.\\pipe\\" + name);
    socket
      .once("error", close)
      .once("close", close)
      .once("connect", () => {
        clearTimeout(timer);
        child.unref();
        child.stdout.unref();
        socket.unref();
        ready(true);
      });
    socket.setEncoding("utf8").on("data", (chunk) => {
      const offset = buffer.length;
      buffer += chunk;
      if (buffer.length > 160 * 1024 * 1024) return close();
      let end,
        start = offset;
      while ((end = buffer.indexOf("\n", start)) >= 0) {
        try {
          const { id, result } = JSON.parse(buffer.slice(0, end));
          buffer = buffer.slice(end + 1);
          start = 0;
          if (!waiting.has(id)) return close();
          waiting.get(id)(result);
        } catch {
          return close();
        }
      }
    });
  });
  async function request(method, params = {}, { signal, timeout = 1850 } = {}) {
    if (!(await connected) || closed || signal?.aborted) return null;
    const id = ++seq;
    const line = JSON.stringify({ ...params, method, id }) + "\n";
    if (line.length > 131072) return null;
    return new Promise((resolve) => {
      // Terminate the provider on abort, including any queued input.
      const deadline = setTimeout(close, timeout);
      signal?.addEventListener("abort", close, { once: true });
      waiting.set(id, (value) => {
        clearTimeout(deadline);
        signal?.removeEventListener("abort", close);
        waiting.delete(id);
        resolve(value);
      });
      socket.write(line);
    });
  }
  return (current = { request, connected, close, pid: child.pid });
}
module.exports = { getDaemonClient, shutdownDaemon };
