const { browserURL } = require("./browser");
const { withoutCommandPrefix } = require("./commands");
const { cost } = require("./controls/cost");
const { cleanName } = require("./controls/map");

// Reserve even incomplete commands locally. Neither a typo nor a missing
// window should send a page address or the contents of a field to a model.
function browserCommand(input) {
  const raw = withoutCommandPrefix(input.trimStart());
  const value = raw.trimEnd();
  if (/^open\s+browser(?:\s+app)?(?:,?\s+please)?[.!?]*$/i.test(value)) return;
  if (!/^(?:(?:open|close)\s+)?browser\b/i.test(value)) return;
  const invalid = { action: "invalid" };
  if (/^close\s+browser$/i.test(value)) return { action: "close" };
  const open = /^open\s+browser\s+(.+)$/iu.exec(value);
  if (open) {
    const url = browserURL(open[1]);
    return url ? { action: "open", url } : invalid;
  }
  const click = /^browser\s+click\s+(.+)$/iu.exec(value);
  if (click) {
    const name = cleanName(click[1]);
    return name ? { action: "click", name } : invalid;
  }
  const field = /^browser\s+type\s+([^=]+)=(?: )?([\s\S]+)$/iu.exec(raw);
  if (field) {
    const name = cleanName(field[1]);
    const text = field[2];
    if (name && text.trim() && text.length <= 5000 && !/[\0\r]/.test(text))
      return { action: "type", name, text };
  }
  return invalid;
}

function browserProposal({
  action,
  name,
  role,
  origin,
  signal,
  frame,
  x,
  y,
  w,
  h,
  text,
}) {
  const item = { name, role, w, h };
  const step = action === "click" ? { action, x, y } : { action, text };
  return {
    step,
    item,
    app: { name: origin },
    kind: cost(step, { item }),
    hand: true,
    browser: true,
    signal,
    frame,
  };
}

const errors = {
  missing:
    "Open a site first. Type “open browser” followed by its https:// address.",
  ambiguous: "Keep one matching control in view and check its name.",
  changed: "The page changed. Check the control and try again.",
  refused: "Check the browser command. Use one site and one visible control.",
  load: "Couldn’t open this page. Check the site’s final https:// address.",
  cancelled: "Cancelled",
};
function browserMessage(code) {
  return Object.hasOwn(errors, code) ? errors[code] : errors.refused;
}

module.exports = { browserCommand, browserProposal, browserMessage };
