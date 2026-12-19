const { hash } = require("node:crypto");
const { metadata, validateCapture } = require("./coordinates");
const telemetry = require("./telemetry");
// Capture IDs and timestamps change even when the pixels and their meaning don't.
function fingerprint(bytes, m = {}, windowId = m.windowId) {
  const geometry = [
    m.monitorId,
    windowId == null ? null : String(windowId),
    m.generation,
    m.dpiScale,
    m.physicalOriginX,
    m.physicalOriginY,
    m.physicalWidth,
    m.physicalHeight,
    m.imageWidth,
    m.imageHeight,
  ];
  return JSON.stringify(geometry) + hash("sha256", bytes);
}
function createOptimizer() {
  let last;
  return {
    encode(bytes, m, encode) {
      const key = fingerprint(bytes, m);
      if (last?.key === key) return last.image;
      const stop = telemetry.timer("encode_ms");
      try {
        const image = encode();
        last = { key, image };
        return image;
      } finally {
        stop();
      }
    },
    clear() {
      last = undefined;
    },
  };
}
// Intersect desktop pixel rectangles before projecting into the captured image.
function cropMetadata(frame, rect) {
  validateCapture(frame);
  const { x, y, width, height } = rect;
  if (
    ![x, y, width, height].every(Number.isFinite) ||
    width <= 0 ||
    height <= 0
  )
    throw Error("Invalid region");
  const left = Math.max(x, frame.physicalOriginX),
    top = Math.max(y, frame.physicalOriginY);
  const w =
      Math.min(x + width, frame.physicalOriginX + frame.physicalWidth) - left,
    h =
      Math.min(y + height, frame.physicalOriginY + frame.physicalHeight) - top;
  if (w <= 0 || h <= 0) throw Error("Region outside capture");
  return metadata({
    x: left,
    y: top,
    width: w,
    height: h,
    monitorId: frame.monitorId,
    windowId: frame.windowId,
    dpiScale: frame.dpiScale,
    timestamp: frame.timestamp,
    imageWidth: Math.max(
      1,
      Math.round((w * frame.imageWidth) / frame.physicalWidth),
    ),
    imageHeight: Math.max(
      1,
      Math.round((h * frame.imageHeight) / frame.physicalHeight),
    ),
  });
}
function activeWindowMetadata(frame, window) {
  return Object.freeze({
    ...cropMetadata(frame, window.bounds),
    windowId: window.id,
  });
}
module.exports = {
  fingerprint,
  createOptimizer,
  cropMetadata,
  activeWindowMetadata,
};
