// This function runs in a private Chromium world. Its source is fixed. Only
// the requested label is needed before the person approves. The element,
// document and page contents stay in the renderer.
function locate(action, name, origin) {
  const normalize = (s) =>
    s.trim().replace(/\s+/gu, " ").normalize().toLowerCase();
  const wanted = normalize(name);
  const selector =
    action === "type"
      ? "input, textarea"
      : "button, a[href], input, [role='button'], [role='link']";
  function kind(el) {
    if (el.closest("[contenteditable],[inert],[aria-hidden=true]")) return;
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      const type = el.type;
      if (action === "click") {
        if (["button", "submit", "reset"].includes(type)) return "button";
        if (["checkbox", "radio"].includes(type)) return type;
        return;
      }
      if (
        !["text", "search", "textarea"].includes(type) ||
        el.readOnly ||
        !["", "on", "off"].includes(el.autocomplete) ||
        getComputedStyle(el).webkitTextSecurity !== "none" ||
        /pass(word|code)?|pin\b|card|\bcc-|cvv|cvc|secret|token|one.time|\botp\b|verification/i.test(
          el.name + " " + el.id + " " + name,
        )
      )
        return;
      return "field";
    }
    if (el instanceof HTMLAnchorElement) {
      if (
        el.origin !== origin ||
        el.hasAttribute("download") ||
        (el.target && el.target !== "_self")
      )
        return;
      return "link";
    }
    if (el instanceof HTMLButtonElement || el.getAttribute("role") === "button")
      return "button";
    if (el.getAttribute("role") === "link") return "link";
  }

  // A label can wrap an editable control. Do not read the field, even if it
  // sits inside an element that provides the label for another control.
  function labelText(el) {
    if (!el) return "";
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const parts = [];
    let n = 0;
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
      if (++n > 256) throw Error();
      if (
        node.parentElement.closest(
          "textarea,input,select,[contenteditable],script,style,[hidden],[aria-hidden=true]",
        )
      )
        continue;
      parts.push(node.data);
    }
    return parts.join(" ");
  }
  function label(el) {
    const ref = el.getAttribute("aria-labelledby")?.trim();
    if (ref)
      return ref
        .split(/\s+/)
        .map((id) => labelText(document.getElementById(id)))
        .join(" ");
    const aria = el.getAttribute("aria-label");
    if (aria) return aria;
    if (el.labels?.length) return Array.from(el.labels, labelText).join(" ");
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)
      return el.placeholder;
    return labelText(el);
  }
  function find() {
    if (
      location.origin !== origin ||
      window !== top ||
      document.visibilityState !== "visible"
    )
      return;
    const nodes = document.querySelectorAll(selector);
    if (nodes.length > 2000) return;
    let result;
    for (const el of nodes) {
      if (
        !(el instanceof HTMLElement) ||
        !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
      )
        continue;
      const role = kind(el);
      if (!role || normalize(label(el)) !== wanted) continue;
      const { x, y, width, height } = el.getBoundingClientRect();
      if (
        width < 3 ||
        height < 3 ||
        x + width <= 0 ||
        y + height <= 0 ||
        x >= innerWidth ||
        y >= innerHeight
      )
        continue;
      if (
        result ||
        el.matches(":disabled") ||
        el.closest("[aria-disabled=true]") ||
        x < 0 ||
        y < 0 ||
        x + width > innerWidth ||
        y + height > innerHeight
      )
        return;
      const hit = document.elementFromPoint(x + width / 2, y + height / 2);
      if (!hit || !el.contains(hit) || hit.closest(selector) !== el) return;
      result = {
        el,
        info: {
          role,
          x,
          y,
          width,
          height,
          viewportWidth: innerWidth,
          viewportHeight: innerHeight,
        },
      };
    }
    return result;
  }
  const target = find();
  if (!target) return null;
  let stale = false;
  const focus = document.activeElement;
  const address = location.href;
  const invalidate = () => {
    stale = true;
  };
  const events = [
    "keydown",
    "pointerdown",
    "wheel",
    "input",
    "change",
    "scroll",
    "paste",
    "drop",
    "pagehide",
  ];
  const observer = new MutationObserver(invalidate);
  observer.observe(target.el, {
    attributes: true,
    childList: true,
    characterData: true,
    subtree: true,
  });
  for (let a = target.el.parentElement; a; a = a.parentElement)
    observer.observe(a, { attributes: true, childList: true });
  for (const type of events) window.addEventListener(type, invalidate, true);
  function release() {
    stale = true;
    observer.disconnect();
    for (const type of events)
      window.removeEventListener(type, invalidate, true);
  }
  const timer = setTimeout(release, 30000);
  function current() {
    if (
      stale ||
      address !== location.href ||
      document.activeElement !== focus ||
      !target.el.isConnected
    )
      return false;
    const now = find();
    return (
      now?.el === target.el &&
      Object.keys(target.info).every((k) => target.info[k] === now.info[k])
    );
  }
  return {
    release() {
      clearTimeout(timer);
      release();
    },
    describe() {
      return current() ? target.info : null;
    },
    commit(text, until) {
      if (!current() || Date.now() > until) return false;
      this.release();
      if (action === "click") {
        HTMLElement.prototype.click.call(target.el);
      } else {
        const el = target.el;
        if (el.maxLength >= 0 && text.length > el.maxLength) return false;
        if (el instanceof HTMLInputElement && /[\r\n]/.test(text)) return false;
        const proto =
          el instanceof HTMLInputElement
            ? HTMLInputElement.prototype
            : HTMLTextAreaElement.prototype;
        Object.getOwnPropertyDescriptor(proto, "value").set.call(el, text);
        el.dispatchEvent(
          new InputEvent("input", {
            bubbles: true,
            inputType: "insertReplacementText",
          }),
        );
      }
      return true;
    },
  };
}
module.exports = { locate };
