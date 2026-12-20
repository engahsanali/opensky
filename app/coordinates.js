// Execution coordinates are physical desktop pixels. Image coordinates belong
// to one capture and must never be scaled by DPI a second time.
const { randomUUID, createHash } = require("node:crypto");
let generation = 0;
const captures = new Map();
function metadata({
  captureId = randomUUID(),
  x = 0,
  y = 0,
  width,
  height,
  imageWidth = width,
  imageHeight = height,
  dpiScale = 1,
  monitorId = "primary",
  desktopId,
  windowId,
  timestamp = Date.now(),
}) {
  if (
    ![x, y, width, height, imageWidth, imageHeight, dpiScale, timestamp].every(
      Number.isFinite,
    ) ||
    Math.min(width, height, imageWidth, imageHeight, dpiScale) <= 0
  )
    throw Error("Invalid capture geometry.");
  return Object.freeze({
    captureId,
    monitorId,
    ...(desktopId == null ? {} : { desktopId }),
    ...(windowId == null ? {} : { windowId }),
    physicalOriginX: x,
    physicalOriginY: y,
    physicalWidth: width,
    physicalHeight: height,
    imageWidth,
    imageHeight,
    dpiScale,
    timestamp,
    generation,
  });
}
function valid(m) {
  if (!m || m.generation !== generation)
    throw Error("Display changed. Observe the screen again.");
}
function checkDisplay(m, display, area) {
  valid(m);
  if (
    m.monitorId !== display.id ||
    m.dpiScale !== display.scaleFactor ||
    m.physicalOriginX !== area.x ||
    m.physicalOriginY !== area.y ||
    m.physicalWidth !== area.width ||
    m.physicalHeight !== area.height
  )
    throw Error("Display changed. Observe the screen again.");
}
function toPhysical(m, p, space = "normalized") {
  valid(m);
  if (
    ![p.x, p.y].every(Number.isFinite) ||
    !["normalized", "image"].includes(space)
  )
    throw Error("Invalid coordinates.");
  const w = space === "image" ? m.imageWidth : 1000;
  const h = space === "image" ? m.imageHeight : 1000;
  if (p.x < 0 || p.y < 0 || p.x > w || p.y > h)
    throw Error("Coordinates outside capture.");
  return {
    x:
      m.physicalOriginX +
      Math.min(m.physicalWidth - 1, Math.round((p.x * m.physicalWidth) / w)),
    y:
      m.physicalOriginY +
      Math.min(m.physicalHeight - 1, Math.round((p.y * m.physicalHeight) / h)),
  };
}
function fromPhysical(m, p, space = "normalized") {
  valid(m);
  const w = space === "image" ? m.imageWidth : 1000;
  const h = space === "image" ? m.imageHeight : 1000;
  return {
    x: ((p.x - m.physicalOriginX) * w) / m.physicalWidth,
    y: ((p.y - m.physicalOriginY) * h) / m.physicalHeight,
  };
}
// Public provider APIs still accept data URLs. Index only their digests so
// the geometry cache cannot keep screenshots alive after a task ends.
const key = (image) =>
  typeof image === "string"
    ? createHash("sha256").update(image).digest("hex")
    : null;
function remember(image, m) {
  valid(m);
  const id = key(image);
  captures.delete(id);
  captures.set(id, m);
  while (captures.size > 8) captures.delete(captures.keys().next().value);
  return image;
}
function captureMetadata(image) {
  const m = (captures.size && captures.get(key(image))) || undefined;
  if (m) valid(m);
  return m;
}
function invalidateDisplays() {
  generation++;
  captures.clear();
}
// Electron positions overlays in DIPs, but SendInput must keep the exact
// physical pixel. Rounding a last pixel must not move into the next display.
function pointerPoint(bounds, area, physical) {
  const axis = (key, size) => {
    const offset = physical[key] - area[key];
    if (!Number.isFinite(offset) || offset < 0 || offset >= area[size])
      throw Error("Coordinates outside capture.");
    return (
      bounds[key] +
      Math.min(
        bounds[size] - 1,
        Math.round((offset * bounds[size]) / area[size]),
      )
    );
  };
  return { x: axis("x", "width"), y: axis("y", "height"), physical };
}
function physicalPoint(p) {
  if (![p.x, p.y].every(Number.isFinite))
    throw Error("Invalid physical point.");
  return { x: Math.round(p.x), y: Math.round(p.y) };
}
module.exports = {
  metadata,
  checkDisplay,
  toPhysical,
  fromPhysical,
  remember,
  captureMetadata,
  invalidateDisplays,
  physicalPoint,
  pointerPoint,
  validateCapture: valid,
};
