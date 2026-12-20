// Windows draws each display at its own scale. Model points are 0–1000 across
// the shared display, and input uses physical desktop pixels.
function physicalPoint(area, p) {
  if (
    ![area.x, area.y, area.width, area.height, p.x, p.y].every(
      Number.isFinite,
    ) ||
    Math.min(area.width, area.height) <= 0 ||
    p.x < 0 ||
    p.y < 0 ||
    p.x > 1000 ||
    p.y > 1000
  )
    throw Error("Coordinates outside capture.");
  return {
    x: area.x + Math.min(area.width - 1, Math.round((p.x * area.width) / 1000)),
    y:
      area.y +
      Math.min(area.height - 1, Math.round((p.y * area.height) / 1000)),
  };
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
  return { x: axis("x", "width"), y: axis("y", "height") };
}

module.exports = { physicalPoint, pointerPoint };
