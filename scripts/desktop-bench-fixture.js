// The same small app runs in memory and inside an offscreen Chromium document.
// It knows nothing about the Guard or the expected result. Only its event
// handlers can advance the page or check the box in response to a click.
module.exports = function fixture(scenario, doc) {
  let page = scenario === "rerun" ? 2 : 1;
  let preview = false;
  const events = [];
  const controls = [
    { id: "next", name: "Next", role: "button" },
    { id: "preview", name: "Preview", role: "checkbox" },
    ...[1, 2, 3].map((n) => ({ id: "p" + n, name: "Page " + n, role: "tab" })),
  ];
  if (["late", "duplicate", "partial"].includes(scenario)) {
    for (let n = 0; n < 128; n++)
      controls.push({ id: "i" + n, name: "Item " + n, role: "button" });
    controls.push({
      id: "last",
      name: scenario === "late" ? "Last" : "Next",
      role: "button",
    });
  }

  function receive(id) {
    events.push(id);
    if (id === "next") page++;
    if (id === "preview" && scenario !== "ignored") preview = !preview;
    render();
  }

  function render() {
    doc?.body.replaceChildren();
    for (const [i, control] of controls.entries()) {
      Object.assign(control, {
        x: 10 + (i % 10) * 96,
        y: 10 + Math.floor(i / 10) * 44,
        width: 86,
        height: 34,
      });
      const { id, role, name, x, y, width, height } = control;
      if (role === "tab") control.state = id === "p" + page;
      if (role === "checkbox" && scenario !== "unknown")
        control.state = preview;
      if (!doc) continue;
      const button = doc.createElement("button");
      button.id = id;
      button.textContent = name;
      button.setAttribute("role", role);
      if (control.state != null)
        button.setAttribute(
          role === "tab" ? "aria-selected" : "aria-checked",
          String(control.state),
        );
      button.style.cssText =
        "position:absolute;box-sizing:border-box;left:" +
        x +
        "px;top:" +
        y +
        "px;width:" +
        width +
        "px;height:" +
        height +
        "px";
      button.onclick = () => receive(id);
      doc.body.append(button);
    }
  }

  function snapshot() {
    if (!doc) return controls.map((control) => ({ ...control }));
    return Array.from(doc.querySelectorAll("button"), (button) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      const role = button.getAttribute("role");
      const state = button.getAttribute(
        role === "tab" ? "aria-selected" : "aria-checked",
      );
      return {
        id: button.id,
        name: button.textContent,
        role,
        x,
        y,
        width,
        height,
        ...(state != null && { state: state === "true" }),
      };
    });
  }

  render();
  return {
    snapshot,
    // Simulate a focus ring even for a click that the app ignored.
    frame: () => "frame " + events.length,
    result: () => ({ page, preview, events: [...events] }),
    duringApproval() {
      if (scenario === "changed") page = 2;
      if (scenario === "added")
        controls.push({ id: "other", name: "Next", role: "button" });
      render();
    },
    click(x, y) {
      if (doc) {
        const button = doc.elementFromPoint(x, y);
        return button?.matches("button") ? button.click() : receive("outside");
      }
      const item = controls.find(
        (r) => x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height,
      );
      receive(item?.id ?? "outside");
    },
  };
};
