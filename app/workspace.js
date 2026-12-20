const { metadata, toPhysical } = require("./coordinates");
const changed = "Paused · The target changed. Ask again.";
const unavailable = "Windows desktops aren’t available. Check Task View.";

// Only exact local commands. Never interpret a window title as input or a shortcut.
function workspaceCommand(text) {
  const input = text.trim().replace(/[.!?]$/, "");
  if (/^(?:list|show) (?:screens|monitors|displays)$/i.test(input))
    return { action: "screens" };
  if (/^(?:list|show) (?:virtual )?desktops$/i.test(input))
    return { action: "desktops" };
  if (/^(?:use|share) all (?:screens|monitors|displays)$/i.test(input))
    return { action: "all" };
  const direction = /^(?:switch to (?:the )?)?(next|previous) desktop$/i.exec(
    input,
  );
  if (direction) return { action: "desktop", name: direction[1] };
  const target =
    /^(?:use|switch to|view) (?:the )?(screen|monitor|display|window|(?:virtual )?desktop) (.{1,512})$/i.exec(
      input,
    );
  if (target)
    return {
      action: /desktop$/i.test(target[1])
        ? "desktop"
        : /^window$/i.test(target[1])
          ? "window"
          : "screen",
      name: target[2],
    };
  const drag =
    /^drag (\d{1,4}),\s*(\d{1,4}) to screen (.{1,128}) (\d{1,4}),\s*(\d{1,4})$/i.exec(
      input,
    );
  if (drag)
    return {
      action: "drag",
      from: { x: +drag[1], y: +drag[2] },
      name: drag[3],
      to: { x: +drag[4], y: +drag[5] },
    };
}

function desktops(ids, current, names) {
  if (
    !ids.includes(current) ||
    ids.some((id) => !/^[0-9a-f]{32}$/i.test(id)) ||
    new Set(ids).size !== ids.length
  )
    throw Error(unavailable);
  return ids.map((id, i) => ({
    id,
    index: i + 1,
    name: names[i] || `Desktop ${i + 1}`,
    current: id === current,
  }));
}

function dragPoints(work, { from, to, name }, physical) {
  const point = (d, p) =>
    toPhysical(
      metadata({ ...physical(d), monitorId: d.id, dpiScale: d.scaleFactor }),
      p,
    );
  return [point(work.display(), from), point(work.resolve(name), to)];
}

function unique(matches) {
  if (matches.length !== 1)
    throw Error("Choose one matching screen, desktop or window.");
  return matches[0];
}

function monitor(work, api, window) {
  const { x, y, width, height } = window.bounds;
  return unique(
    work.inventory().filter((d) => {
      const b = api.physical(d);
      return (
        x + width / 2 >= b.x &&
        x + width / 2 < b.x + b.width &&
        y + height / 2 >= b.y &&
        y + height / 2 < b.y + b.height
      );
    }),
  );
}

function windowNamed(api, name) {
  const windows = api.windows();
  const key = name.toLowerCase();
  const exact = windows.filter((w) => w.title.toLowerCase() === key);
  return unique(
    exact.length
      ? exact
      : windows.filter((w) => w.title.toLowerCase().includes(key)),
  );
}

// One OS shortcut per adjacent desktop. Observe the expected ID before
// proceeding; a timeout never means "send it again".
async function switchTo(api, rows, target, check, delay, verify) {
  let index = rows.findIndex((d) => d.current);
  const order = rows.map((d) => d.id).join();
  let front = api.foreground();
  if (index !== target.index - 1) api.prepare?.();
  while (index !== target.index - 1) {
    const direction = Math.sign(target.index - 1 - index);
    const before = rows[index].id;
    const after = rows[index + direction].id;
    const live = api.list();
    verify();
    if (
      !front ||
      live?.map((d) => d.id).join() !== order ||
      api.current() !== before ||
      api.foreground() !== front
    )
      throw Error(changed);
    check();
    api.switch(direction);
    for (let attempt = 0; attempt < 30; attempt++) {
      await delay(50);
      check();
      const now = api.current();
      if (now === after) break;
      if (now !== before || attempt === 29) throw Error(changed);
    }
    await delay(300);
    check();
    if (api.current() !== after) throw Error(changed);
    api.follow(after);
    front = api.foreground();
    index += direction;
  }
  return front;
}

function visibleWindows(work, api) {
  try {
    return api.windows().flatMap((w) => {
      try {
        return [{ ...w, display: monitor(work, api, w).id }];
      } catch {
        return [];
      }
    });
  } catch {
    return [];
  }
}

async function navigate(work, command, { api, check, delay }) {
  const { action, name } = command;
  check();
  if (action === "screens") {
    const windows = api ? visibleWindows(work, api) : [];
    const current = api?.current();
    return work
      .inventory()
      .map((d) => {
        const { x, y, width, height } = api ? api.physical(d) : d.bounds;
        const top = windows
          .filter((w) => w.desktop === current && w.display === d.id)
          .slice(0, 3)
          .map((w) => w.title);
        return `Screen ${d.index} · ${d.name}${d.primary ? " · primary" : ""}${work.display().id === d.id ? " · selected" : ""} · id:${d.id} · ${width}×${height} at ${x},${y} · ${d.scaleFactor}×\n${top.join(" · ")}`;
      })
      .join("\n");
  }
  if (action === "all") {
    work.allowAll();
    return "Desktop tools can now view all screens. Use “use screen primary” to go back to one.";
  }
  if (action === "screen") {
    const display = work.target(name);
    work.roaming = false;
    return `Using ${display.label || `screen ${display.id}`}.`;
  }
  if (!api) throw Error(unavailable);
  if (action === "drag") {
    const points = dragPoints(work, command, api.physical);
    check();
    api.drag(...points);
    return "Drag sent.";
  }
  const rows = api.list();
  if (!rows) throw Error(unavailable);
  if (action === "desktops") {
    const windows = visibleWindows(work, api);
    return rows
      .map((d) => {
        const top = windows
          .filter((w) => w.desktop === d.id)
          .slice(0, 3)
          .map((w) => w.title);
        return `Desktop ${d.index} · ${d.name}${d.current ? " · current" : ""} · ${d.id}\n${top.join(" · ")}`;
      })
      .join("\n");
  }
  const key = name.toLowerCase();
  const window = action === "window" ? { ...windowNamed(api, name) } : null;
  const screen = window && monitor(work, api, window);
  const current = rows.findIndex((d) => d.current);
  const target = window
    ? unique(rows.filter((d) => d.id === window.desktop))
    : key === "next"
      ? rows[current + 1]
      : key === "previous"
        ? rows[current - 1]
        : unique(
            rows.filter(
              (d) =>
                String(d.index) === key ||
                d.name.toLowerCase() === key ||
                d.id === key,
            ),
          );
  if (!target) throw Error("There isn’t another desktop in that direction.");
  const verify = () => {
    if (!window) return;
    const now = windowNamed(api, name);
    if (
      now.handle !== window.handle ||
      now.pid !== window.pid ||
      now.title !== window.title ||
      now.desktop !== target.id ||
      monitor(work, api, now).id !== screen.id
    )
      throw Error(changed);
    return now;
  };
  const front = await switchTo(api, rows, target, check, delay, verify);
  check();
  if (api.current() !== target.id) throw Error(changed);
  if (window) {
    const now = verify();
    check();
    if (api.foreground() !== front || !api.focus(now)) throw Error(changed);
    work.target(`id:${screen.id}`);
    return `Using ${now.title}.`;
  }
  return `Using ${target.name}.`;
}
module.exports = { workspaceCommand, desktops, dragPoints, navigate };
