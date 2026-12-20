const { validRegion } = require("../zoom");
const { detailRect } = require("../screen-sample");
const changed = "Paused · The target changed. Ask again.";

function jpeg(img, quality = 78, limit = 1440) {
  const { width, height } = img.getSize();
  if (Math.max(width, height) > limit)
    img = img.resize(width >= height ? { width: limit } : { height: limit });
  return "data:image/jpeg;base64," + img.toJPEG(quality).toString("base64");
}

function compositorDetail(img, box) {
  const { width, height } = img.getSize();
  const { rect, region } = detailRect(width, height, box);
  return {
    frame: jpeg(img, 78, box.maxSide === 1024 ? 1024 : 1440),
    image: jpeg(img.crop(rect), 92),
    region,
  };
}

function displayKey({ id, scaleFactor, rotation, bounds }) {
  const { x, y, width, height } = bounds;
  return [id, scaleFactor, rotation, x, y, width, height].join("/");
}

function bindScreen(
  frame,
  {
    guard,
    act,
    shared,
    reviewing,
    reviewCount,
    media,
    patchMatches,
    desktop,
    selectScreen,
    physical,
  },
) {
  const display = shared();
  const key = displayKey(display);
  const workspace = desktop?.();
  const geometry = guard.observation?.geometry;
  if (
    desktop &&
    (!geometry ||
      geometry.monitorId !== display.id ||
      geometry.desktopId !== workspace)
  )
    throw Error(changed);
  const reviews = reviewCount();
  const ensureDisplay = (current) => {
    current();
    if (displayKey(shared()) !== key || desktop?.() !== workspace)
      throw Error(changed);
  };
  const bound = guard.bind(frame, (steps, current) => {
    const check = () => ensureDisplay(current);
    check();
    return act(steps, false, check);
  });
  // All closures consume the same one-use observation. Never grant a late
  // zoom request access to a newer screen, even one with identical pixels.
  const read = guard.bind(frame, async (_, current, box) => {
    const check = () => {
      ensureDisplay(current);
      if (reviewing() || reviewCount() !== reviews) throw Error(changed);
    };
    check();
    if (!validRegion(box)) throw Error("Invalid region");
    const hands = guard.hands();
    const shot = await media("zoom", box);
    check();
    if (
      !shot?.image ||
      !patchMatches(frame, shot.frame, { action: "wait" }, box)
    )
      throw Error(changed);
    guard.saw(shot.frame, hands);
    const { width, height } = physical?.(display) ?? display.bounds;
    return { ...shot, bounds: { width, height } };
  });
  bound.zoom = (box) => read([], box);
  if (selectScreen) {
    const switchView = guard.bind(frame, (_, current, name) => {
      ensureDisplay(current);
      if (reviewing() || reviewCount() !== reviews) throw Error(changed);
      return selectScreen(name, () => {
        ensureDisplay(current);
        if (reviewing() || reviewCount() !== reviews) throw Error(changed);
      });
    });
    bound.screen = (name) => switchView([], name);
  }
  return bound;
}
module.exports = { bindScreen, jpeg, compositorDetail };
