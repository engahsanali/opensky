// Only request/response vision connections can return a close-up as their
// next (and only) image. The executor never accepts a zoom action.
const { tool, validate } = require("./commands");

const zoomInstructions =
  ' If a small target is unclear, inspect it first. Use zoom alone in steps, for example [{"action":"zoom","x":400,"y":300,"w":200,"h":150,"effect":"none"}]. Give the top left and size as whole numbers on the 0–1000 full screen. Keep w and h between 10 and 500 and the rectangle inside the screen. This only reads the screen. At most three close-ups per request.';
const detailPrompt =
  "Close-up only. Use 0 to 1000 across this image, starting at its top left. Ignore earlier coordinates. Answer, give ONE action at a point in this image, or wait to return to the full screen. Never guess.";
const fullPrompt = "Full screen again. Use full-screen coordinates.";
const desktopTool = (client) => {
  const base = client.desktopTool || tool;
  if (typeof client.zoom !== "function") return base;
  const steps = base.parameters.properties.steps;
  return {
    ...base,
    description:
      base.description +
      zoomInstructions +
      (client.screens
        ? ' To inspect a different shared display, send only {"action":"screen","text":"2","effect":"none"}. Use its listed index. Wait for the new image before acting. This does not move keyboard focus.'
        : ""),
    parameters: {
      ...base.parameters,
      properties: {
        ...base.parameters.properties,
        steps: {
          ...steps,
          items: {
            ...steps.items,
            properties: {
              ...steps.items.properties,
              action: {
                ...steps.items.properties.action,
                enum: [
                  ...steps.items.properties.action.enum,
                  "zoom",
                  ...(client.screens ? ["screen"] : []),
                ],
              },
            },
          },
        },
      },
    },
  };
};

function validRegion(region) {
  const { x, y, w, h } = region ?? {};
  return (
    [x, y, w, h].every(Number.isInteger) &&
    x >= 0 &&
    y >= 0 &&
    w >= 10 &&
    h >= 10 &&
    w <= 500 &&
    h <= 500 &&
    x + w <= 1000 &&
    y + h <= 1000
  );
}

const inline = (image) =>
  typeof image === "string" &&
  (image.length - image.indexOf(",") - 1) % 4 === 0 &&
  /^data:image\/(?:jpeg|png);base64,[a-zA-Z0-9+/]+={0,2}$/.test(image);

// Both crop edges round inwards, each by less than one pixel. Test them
// separately, since their combined rounding error can approach two pixels.
const epsilon = 1e-8;
function matchesCrop(box, region, bounds) {
  if (!region) return false;
  return [
    ["x", "w", bounds?.width],
    ["y", "h", bounds?.height],
  ].every(([start, size, length]) => {
    if (bounds && (!Number.isSafeInteger(length) || length <= 0)) return false;
    const edge = region[start];
    const span = region[size];
    if (!Number.isFinite(edge) || !Number.isFinite(span) || span <= 0)
      return false;
    const tolerance = length === undefined ? 2 : 1000 / length;
    const leading = edge - box[start];
    const trailing = box[start] + box[size] - (edge + span);
    return [leading, trailing].every(
      (delta) => delta >= -epsilon && delta < tolerance + epsilon,
    );
  });
}

// Fractional coordinates are intentional. Round once, in the desktop driver.
// A crop's right and bottom edges are exclusive. Never let a point fall just
// outside the area that was sent, including on a scaled display.
function inside(value, start, size, length) {
  // The input driver rounds to a logical pixel. Check that pixel too,
  // especially on a high-DPI monitor where the crop can be subpixel.
  if (length === undefined) return value < start + size;
  if (!Number.isSafeInteger(length) || length <= 0) return false;
  const pixel = Math.round((value * length) / 1000);
  return (
    pixel >= (start * length) / 1000 - epsilon &&
    pixel < ((start + size) * length) / 1000 - epsilon
  );
}
function translate(step, crop, bounds) {
  if (step.action === "wait") return step;
  const { x, y, w, h } = crop;
  const mark = ["box", "line"].includes(step.action);
  if (
    !mark &&
    !["move", "click", "double_click", "right_click", "label"].includes(
      step.action,
    )
  )
    throw Error("Unsupported action");
  if (![step.x, step.y].every(Number.isFinite)) throw Error("Invalid position");
  const point = {
    ...step,
    x: x + (step.x * w) / 1000,
    y: y + (step.y * h) / 1000,
  };
  if (mark) {
    point.w = Math.min((step.w * w) / 1000, 1000 - point.x);
    point.h = Math.min((step.h * h) / 1000, 1000 - point.y);
  } else if (
    !inside(point.x, x, w, bounds?.width) ||
    !inside(point.y, y, h, bounds?.height)
  ) {
    throw Error("Invalid position");
  }
  return point;
}

class View {
  #client;
  #source;
  #run;
  #bounds;

  constructor(client) {
    this.#client = client;
    this.count = 0;
  }

  async read(current, box) {
    const client = this.#client;
    // Drop the previous one-use binding before requesting any new image.
    const bound = this.#run;
    this.#run = null;
    this.#bounds = null;
    const source = this.#source;
    this.#source = null;
    if (!current()) return;
    let frame, image, region;
    const screen = box?.screen;
    if (screen) {
      if (!client.screens || !bound?.screen || !source)
        throw Error("Invalid screen");
      const overview = await bound.screen(screen);
      if (!current()) return;
      if (screen === "all") {
        if (!inline(overview?.image) || typeof overview.select !== "function")
          throw Error("Missing screen image.");
        // Keep no action binding for the contact sheet. The only permitted
        // next step selects one display and fetches its full fresh frame.
        this.#run = { screen: overview.select };
        this.#source = overview.image;
        this.overview = true;
        return {
          image: overview.image,
          hint: client.screens(),
          prompt:
            "Read-only overview in index order, left to right, then down. Answer or select one screen by index. No input or zoom here.",
        };
      }
      this.overview = false;
      box = undefined;
    }
    if (box) {
      if (!inline(source)) throw Error("Missing screen image.");
      const shot = await client.zoom(box, source, bound);
      if (!current()) return;
      if (
        !inline(shot?.image) ||
        !inline(shot.frame) ||
        shot.image === shot.frame ||
        shot.image === source
      )
        throw Error("Missing screen image.");
      ({ frame, image, region } = shot);
      this.#bounds = shot.bounds;
      if (!matchesCrop(box, region, this.#bounds))
        throw Error("Invalid region");
    } else {
      image = frame = await client.frame();
      if (!current()) return;
      if ((client.bind && !frame) || (client.zoom && !inline(frame)))
        throw Error("Missing screen image.");
    }
    const hint = client.observe && (await client.observe(frame, !box));
    if (!current()) return;
    this.#run = client.bind ? client.bind(frame) : (steps) => client.act(steps);
    if (typeof this.#run !== "function")
      throw Error("Paused · The target changed. Ask again.");
    if (!box && client.zoom) this.#source = frame;
    const prompt = box ? detailPrompt : this.region || screen ? fullPrompt : "";
    this.region = region;
    // Full-screen control hints belong only with full-screen pictures.
    return {
      image,
      prompt,
      hint: box
        ? ""
        : client.screens
          ? [client.screens(), hint].filter(Boolean).join("\n")
          : hint,
    };
  }

  resolve(batch) {
    if (Array.isArray(batch) && batch.some((s) => s?.action === "screen")) {
      const step = batch[0];
      if (
        !this.#client.screens ||
        !this.#source ||
        this.region ||
        batch.length !== 1 ||
        step.effect !== "none" ||
        typeof step.text !== "string" ||
        !step.text.trim() ||
        step.text.length > 128 ||
        Object.keys(step).some((k) => !["action", "effect", "text"].includes(k))
      )
        throw Error("Invalid screen");
      if (this.overview && !/^[1-9]\d*$/.test(step.text))
        throw Error("Invalid screen");
      return { box: { screen: step.text } };
    }
    if (this.overview) throw Error("Select a screen before acting.");
    if (Array.isArray(batch) && batch.some((s) => s?.action === "zoom")) {
      const step = batch[0];
      if (
        batch.length !== 1 ||
        this.region ||
        !this.#source ||
        this.count >= 3 ||
        step.effect !== "none" ||
        Object.keys(step).some(
          (k) => !["action", "x", "y", "w", "h", "effect"].includes(k),
        ) ||
        !validRegion(step)
      )
        throw Error("Invalid region");
      this.count++;
      const { x, y, w, h } = step;
      return { box: { x, y, w, h } };
    }
    const check = this.#client.validateSteps || validate;
    const checked = check(batch);
    if (!this.region) return { steps: checked };
    if (checked.length !== 1) throw Error("Unsupported action");
    return {
      steps: check([translate(checked[0], this.region, this.#bounds)]),
    };
  }

  act(steps) {
    const run = this.#run;
    this.#run = this.#source = null;
    if (typeof run !== "function")
      throw Error("Paused · The target changed. Ask again.");
    return run(steps);
  }
}

module.exports = { View, desktopTool, validRegion, zoomInstructions };
