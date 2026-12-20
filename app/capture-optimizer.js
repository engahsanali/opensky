const { hash } = require("node:crypto");
const { metadata, validateCapture, captureMetadata } = require("./coordinates");
const telemetry = require("./telemetry");
// Capture IDs and timestamps change even when the pixels and their meaning don't.
function fingerprint(bytes, m = {}, windowId = m.windowId) {
  const geometry = [
    m.monitorId,
    m.desktopId,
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
    desktopId: frame.desktopId,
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
class SpeechFrames {
  serial = 0;
  clear() {
    this.serial++;
    this.latest = null;
  }
  async sample(read, window) {
    if (this.pending) return;
    const id = ++this.serial;
    this.pending = true;
    try {
      const key = window(),
        time = Date.now();
      if (!key) return;
      const frame = await read({ prefetch: id });
      if (id === this.serial && frame && key === window())
        this.latest = {
          id,
          time,
          key,
          frame,
          signature: fingerprint(frame, captureMetadata(frame)),
        };
    } catch {
      this.latest = null;
    } finally {
      this.pending = false;
    }
  }
  async take(read, window, trace) {
    const old = this.latest;
    this.clear();
    if (!old || Date.now() - old.time > 650 || old.key !== window())
      return read();
    const fresh = await read({ validate: old.id });
    if (old.key !== window()) return read();
    if (
      Date.now() - old.time <= 650 &&
      old.signature === fingerprint(fresh, captureMetadata(fresh))
    ) {
      trace?.hit();
      return old.frame;
    }
    return fresh;
  }
}
module.exports = {
  SpeechFrames,
  fingerprint,
  createOptimizer,
  cropMetadata,
  activeWindowMetadata,
};
