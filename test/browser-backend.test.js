const { test } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { createHash } = require("node:crypto");
const { once } = require("node:events");
const { createBrowserBackend } = require("../app/browser-backend");

async function mock(t, reply = { result: { value: true } }) {
  const calls = [];
  const server = http.createServer((req, res) => {
    assert.equal(req.url, "/json/list");
    res.end(
      JSON.stringify([
        {
          id: "one",
          type: "page",
          url: "https://example.test",
          webSocketDebuggerUrl:
            "ws://127.0.0.1:" + server.address().port + "/devtools/page/one",
        },
        {
          type: "page",
          url: "https://example.test",
          webSocketDebuggerUrl: "ws://example.test/devtools/page/one",
          id: "one",
        },
      ]),
    );
  });
  server.on("upgrade", (req, socket) => {
    const accept = createHash("sha1")
      .update(
        req.headers["sec-websocket-key"] +
          "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      )
      .digest("base64");
    socket.write(
      "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " +
        accept +
        "\r\n\r\n",
    );
    let buffer = Buffer.alloc(0);
    socket
      .on("error", () => {})
      .on("data", (chunk) => {
        buffer = Buffer.concat([buffer, chunk]);
        if (buffer[0] === 136) return socket.end(Buffer.from([136, 0]));
        if (buffer.length < 8) return;
        let length = buffer[1] & 127,
          offset = 2;
        if (length === 126) {
          length = buffer.readUInt16BE(2);
          offset = 4;
        }
        if (buffer.length < offset + 4 + length) return;
        const mask = buffer.subarray(offset, offset + 4);
        const body = buffer
          .subarray(offset + 4, offset + 4 + length)
          .map((b, i) => b ^ mask[i % 4]);
        buffer = buffer.subarray(offset + 4 + length);
        const { id, method, params } = JSON.parse(body);
        calls.push({ method, params });
        const result = {
          "Accessibility.getFullAXTree": {
            nodes: ["button", "textbox"].map((role, i) => ({
              role: { value: role },
              name: { value: i ? "Search" : "Go" },
              backendDOMNodeId: i + 5,
              value: { value: "hidden" },
            })),
          },
          "DOM.resolveNode": { object: { objectId: "element" } },
          "Runtime.callFunctionOn": reply,
          "Page.navigate": { frameId: "one" },
          "Runtime.evaluate": { result: { value: "complete" } },
        }[method];
        const data = Buffer.from(JSON.stringify({ id, result }));
        socket.write(
          Buffer.concat([
            Buffer.from(
              data.length < 126
                ? [129, data.length]
                : [129, 126, data.length >> 8, data.length & 255],
            ),
            data,
          ]),
        );
      });
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  return { calls, port: server.address().port, server };
}
test("CDP binds refs to one snapshot, passes fill as data and rejects nonlocal sockets", async (t) => {
  const { calls, port } = await mock(t);
  const api = createBrowserBackend({ port, timeout: 2000 });
  const pages = await api.discoverTargets();
  assert.equal(pages.length, 1);
  const rows = await api.getAccessibilitySnapshot(pages[0]);
  assert.doesNotMatch(JSON.stringify(rows), /hidden/);
  assert.equal(await api.clickRef(rows[0].id), true);
  assert.equal(await api.fillRef(rows[1].id, "a'b"), true);
  const actions = calls.filter((c) => c.method === "Runtime.callFunctionOn");
  assert.deepEqual(
    actions.map((c) => c.params.arguments[0].value),
    ["click", "fill"],
  );
  assert.equal(actions[1].params.arguments[1].value, "a'b");
  assert.doesNotMatch(actions[1].params.functionDeclaration, /a'b/);
  assert.equal(await api.navigate("javascript:alert(1)"), false);
  assert.equal(await api.navigate("https://example.test/next"), true);
  assert.equal(await api.waitForReady(), true);
  assert.equal(await api.clickRef(rows[0].id), false);
});
const control = {
  role: "button",
  browser: true,
  name: "Go",
  x: 1,
  y: 2,
  width: 30,
  height: 20,
};
test("CDP routes a unique browser button before native input and respects takeover", async (t) => {
  const { port, calls } = await mock(t);
  for (const allow of [true, false]) {
    const api = createBrowserBackend({
      port,
      check: () => allow,
      timeout: 2000,
    });
    assert.equal(
      await api.routeAction({
        control,
        native: () => false,
        vision: assert.fail,
      }),
      allow,
    );
  }
  assert.equal(
    calls.filter((c) => c.method === "Runtime.callFunctionOn").length,
    1,
  );
});
test("uncertain browser input is never repeated through a fallback", async (t) => {
  const { port } = await mock(t, { exceptionDetails: { text: "unknown" } });
  const api = createBrowserBackend({ port, timeout: 2000 });
  assert.equal(
    await api.routeAction({
      control,
      native: assert.fail,
      vision: assert.fail,
    }),
    false,
  );
});
test("absent endpoint falls back to native then vision only for unsent input", async (t) => {
  const { server, port } = await mock(t);
  server.close();
  await once(server, "close");
  const api = createBrowserBackend({ port });
  assert.deepEqual(await api.discoverTargets(), []);
  for (const result of [true, false, "unsent"])
    assert.equal(
      await api.routeAction({
        control,
        native: () => result,
        vision: () => "vision",
      }),
      result === "unsent" ? "vision" : result,
    );
});
