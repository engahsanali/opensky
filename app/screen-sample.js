// Both Electron's video frame and the Linux compositor supply native pixels.
// Keep the two edges inside the requested rectangle and return what we drew.
function detailRect(width, height, { x, y, w, h }) {
  const left = Math.ceil((width * x) / 1000);
  const top = Math.ceil((height * y) / 1000);
  const wide = Math.floor((width * (x + w)) / 1000) - left;
  const tall = Math.floor((height * (y + h)) / 1000) - top;
  if (!(
    wide > 0 &&
    tall > 0 &&
    left >= 0 &&
    top >= 0 &&
    left + wide <= width &&
    top + tall <= height
  ))
    throw Error("Invalid region");
  return {
    rect: { x: left, y: top, width: wide, height: tall },
    region: {
      x: (left * 1000) / width,
      y: (top * 1000) / height,
      w: (wide * 1000) / width,
      h: (tall * 1000) / height,
    },
  };
}

function drawScreen(canvas, source, rect, detail = false, encode, maxSide) {
  const { x, y, width, height } = rect;
  const limit = !detail && maxSide === 1024 ? 1024 : 1440;
  const scale = Math.min(1, limit / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  // Full frames are read back for exact comparison. Ask Chromium for a
  // read-friendly canvas on first use, including when zoom runs first.
  canvas
    .getContext(
      "2d",
      detail ? undefined : { willReadFrequently: true, alpha: false },
    )
    .drawImage(source, x, y, width, height, 0, 0, w, h);
  if (encode) return encode(canvas);
  return canvas.toDataURL("image/jpeg", detail ? 0.92 : 0.78);
}

async function jpeg(canvas) {
  if (!canvas.toBlob) return canvas.toDataURL("image/jpeg", 0.78);
  // toBlob snapshots now, before the shared canvas can be redrawn.
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.78),
  );
  if (!blob) throw Error("Could not encode screen");
  return "data:image/jpeg;base64," + (await blob.bytes()).toBase64();
}

function samePixels(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

function createFrameEncoder() {
  let last,
    prefetched,
    generation = 0;
  return {
    clear() {
      generation++;
      last = prefetched = null;
    },
    async encode(canvas, arg) {
      const start = performance.now();
      const current = generation;
      const { width, height } = canvas;
      // Never trust elapsed time or a video clock as proof of freshness.
      const pixels = new Uint32Array(
        canvas.getContext("2d").getImageData(0, 0, width, height).data.buffer,
      );
      let entry = arg?.validate ? prefetched : last;
      if (arg?.validate) prefetched = null;
      if (
        !entry ||
        (arg?.prefetch && entry !== prefetched) ||
        (arg?.validate && entry.id !== arg.validate) ||
        entry.width !== width ||
        entry.height !== height ||
        !samePixels(entry.pixels, pixels)
      )
        entry = {
          width,
          height,
          pixels,
          image: jpeg(canvas),
        };
      // Publish the promise, not its eventual result: a slow completion must
      // never overwrite a more recent read or resurrect a cleared cache.
      last = entry;
      if (arg?.prefetch) {
        entry.id = arg.prefetch;
        prefetched = entry;
      }
      try {
        const image = await entry.image;
        if (generation !== current) throw Error("Cancelled");
        return { image, encodeMs: performance.now() - start };
      } catch (error) {
        if (entry === last) last = null;
        if (entry === prefetched) prefetched = null;
        throw error;
      }
    },
  };
}

// Freeze just this frame while encoding both images. Only the close-up goes
// to the model. The overview stays local for focus and later click checks.
function detailSample(canvas, video, box) {
  const sample = new VideoFrame(video, { timestamp: 0 });
  try {
    const { displayWidth: width, displayHeight: height } = sample;
    const { rect, region } = detailRect(width, height, box);
    return {
      frame: drawScreen(
        canvas,
        sample,
        { x: 0, y: 0, width, height },
        false,
        undefined,
        box.maxSide,
      ),
      image: drawScreen(document.createElement("canvas"), sample, rect, true),
      region,
    };
  } finally {
    sample.close();
  }
}
if (typeof module !== "undefined")
  module.exports = { detailRect, drawScreen, detailSample, createFrameEncoder };
