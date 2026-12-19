const { cleanName } = require("./controls/map");
const { setTimeout: delay } = require("node:timers/promises");

// The page supplies data, never source. The final DOM check and input run
// synchronously together. No input is repeated after dispatch.
function act(kind, value, point) {
  if (
    !document.hasFocus() ||
    !this.isConnected ||
    this.ownerDocument !== document ||
    this.matches(":disabled,[aria-disabled=true],input[type=password]")
  )
    return false;
  const r = this.getBoundingClientRect();
  const x = r.left + r.width / 2,
    y = r.top + r.height / 2;
  if (!this.contains(document.elementFromPoint(x, y))) return false;
  if (point) {
    const dx = (outerWidth - innerWidth) / 2;
    const dy = outerHeight - innerHeight - dx;
    if (
      Math.abs((screenX + dx + x) * devicePixelRatio - point.x) > 3 ||
      Math.abs((screenY + dy + y) * devicePixelRatio - point.y) > 3
    )
      return "miss";
  }
  if (kind === "click") {
    this.click();
    return true;
  }
  if (
    !this.matches(
      "textarea,input:not([type]),input[type=text],input[type=search]",
    ) ||
    this.readOnly
  )
    return false;
  this.value = value;
  this.dispatchEvent(new Event("input", { bubbles: true }));
  return true;
}

function createBrowserBackend({
  port = Number(process.env.OPENSKY_CDP_PORT || 9222),
  timeout = 450,
  signal,
  check,
} = {}) {
  const host = "127.0.0.1:" + port;
  let target,
    sequence = 0,
    generation = 0;
  const refs = new Map();
  function valid(t) {
    try {
      const u = new URL(t.webSocketDebuggerUrl);
      return (
        t.type === "page" &&
        typeof t.id === "string" &&
        /^https?:\/\//i.test(t.url) &&
        u.protocol === "ws:" &&
        u.host === host &&
        !u.username &&
        !u.password &&
        u.pathname === "/devtools/page/" + t.id
      );
    } catch {
      return false;
    }
  }
  async function discoverTargets() {
    if (!Number.isInteger(port) || port < 1 || port > 65535) return [];
    try {
      const timer = AbortSignal.timeout(timeout);
      const response = await fetch("http://" + host + "/json/list", {
        redirect: "error",
        signal: signal ? AbortSignal.any([signal, timer]) : timer,
      });
      return response.ok ? (await response.json()).filter(valid) : [];
    } catch {
      return [];
    }
  }
  // Each exchange owns its socket, including the failure and abort paths.
  async function session(page, work) {
    if (!valid(page)) throw Error("Invalid browser target");
    signal?.throwIfAborted();
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    let pending,
      closed = false;
    function stop() {
      if (closed) return;
      closed = true;
      pending?.reject(Error("CDP unavailable"));
      socket.close();
    }
    socket.onerror = stop;
    socket.onclose = stop;
    socket.onmessage = ({ data }) => {
      try {
        const msg = JSON.parse(data);
        if (msg.id !== pending?.id || !pending) return;
        if (msg.error) pending.reject(Error("CDP request failed"));
        else pending.resolve(msg.result);
      } catch {
        stop();
      }
    };
    const timer = setTimeout(stop, timeout);
    signal?.addEventListener("abort", stop, { once: true });
    try {
      await new Promise((resolve, reject) => {
        pending = { reject };
        socket.onopen = resolve;
      });
      return await work(
        (method, params = {}) =>
          new Promise((resolve, reject) => {
            if (closed || signal?.aborted) return reject(Error("CDP closed"));
            const id = ++sequence;
            pending = { id, resolve, reject };
            socket.send(JSON.stringify({ id, method, params }));
          }),
      );
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", stop);
      pending = null;
      socket.close();
    }
  }
  async function getAccessibilitySnapshot(page) {
    refs.clear();
    target = null;
    const version = ++generation;
    const { nodes } = await session(page, (send) =>
      send("Accessibility.getFullAXTree"),
    );
    if (version !== generation) return [];
    target = { ...page };
    const rows = [];
    for (const node of nodes) {
      const role = node.role?.value,
        name = cleanName(node.name?.value);
      if (
        node.ignored ||
        !Number.isInteger(node.backendDOMNodeId) ||
        ![
          "button",
          "link",
          "textbox",
          "searchbox",
          "checkbox",
          "radio",
          "combobox",
          "tab",
          "menuitem",
          "switch",
        ].includes(role)
      )
        continue;
      const id = "b" + version + "-" + (rows.length + 1);
      const enabled = !node.properties?.some(
        (p) => p.name === "disabled" && p.value?.value,
      );
      rows.push({ id, role, name, enabled });
      if (enabled)
        refs.set(id, { backendNodeId: node.backendDOMNodeId, role, name });
    }
    return rows;
  }
  async function perform(id, kind, value, point) {
    const ref = refs.get(id);
    if (
      !ref ||
      !target ||
      (kind === "fill" &&
        (!["textbox", "searchbox"].includes(ref.role) ||
          typeof value !== "string"))
    )
      return false;
    return session(target, async (send) => {
      const { object } = await send("DOM.resolveNode", {
        backendNodeId: ref.backendNodeId,
      });
      if (
        !object?.objectId ||
        (await check?.()) === false ||
        refs.get(id) !== ref
      )
        return false;
      const result = await send("Runtime.callFunctionOn", {
        objectId: object.objectId,
        functionDeclaration: act.toString(),
        arguments: [kind, value, point].map((value) => ({
          value: value ?? null,
        })),
        returnByValue: true,
      });
      if (point && !result.exceptionDetails && result.result?.value === "miss")
        return "unsent";
      return !result.exceptionDetails && result.result?.value === true;
    });
  }
  async function navigate(url, page = target) {
    const u = new URL(url);
    if (!["https:", "http:"].includes(u.protocol) || u.username || u.password)
      return false;
    return session(page, async (send) => {
      if ((await check?.()) === false) return false;
      generation++;
      refs.clear();
      target = page;
      return !(await send("Page.navigate", { url: u.href })).errorText;
    });
  }
  async function waitForReady(page = target) {
    return session(page, async (send) => {
      for (;;) {
        const { result } = await send("Runtime.evaluate", {
          expression: "document.readyState",
          returnByValue: true,
        });
        if (result.value === "complete") return true;
        await delay(25, undefined, { signal });
      }
    }).catch(() => false);
  }
  async function routeAction({
    control,
    refId,
    action = "click",
    value,
    native,
    vision,
  }) {
    let id = refId,
      point;
    if (
      !id &&
      control?.browser &&
      action === "click" &&
      control.role === "button"
    ) {
      try {
        const pages = await discoverTargets();
        // Never pick the first tab by ordering. Bound the number of probes.
        const active =
          pages.length <= 1
            ? pages
            : pages.length > 12
              ? []
              : (
                  await Promise.all(
                    pages.map((page) =>
                      session(page, async (send) => {
                        const { result } = await send("Runtime.evaluate", {
                          expression: "document.hasFocus()",
                          returnByValue: true,
                        });
                        return result.value === true ? page : null;
                      }),
                    ),
                  )
                ).filter(Boolean);
        if (active.length === 1) {
          const matches = (await getAccessibilitySnapshot(active[0])).filter(
            (row) =>
              row.role === "button" && row.name && row.name === control.name,
          );
          if (matches.length === 1) {
            id = matches[0].id;
            point = {
              x: control.x + control.width / 2,
              y: control.y + control.height / 2,
            };
          }
        }
      } catch {
        /* Read failed before dispatch. */
      }
    }
    signal?.throwIfAborted();
    if (id) {
      if (!refs.has(id) || !["click", "fill"].includes(action)) return false;
      const ok = await perform(id, action, value, point);
      if (ok !== "unsent") return ok;
    }
    signal?.throwIfAborted();
    if ((await check?.()) === false || signal?.aborted) return false;
    const result = native ? await native() : "unsent";
    if (result !== "unsent" || !vision) return result;
    if ((await check?.()) === false || signal?.aborted) return false;
    return vision();
  }
  return {
    discoverTargets,
    getAccessibilitySnapshot,
    clickRef: (id) => perform(id, "click"),
    fillRef: (id, value) => perform(id, "fill", value),
    navigate,
    waitForReady,
    routeAction,
  };
}
module.exports = { createBrowserBackend, ...createBrowserBackend() };
