// A screen choice lasts until quit. Keep it separate from saved preferences:
// the same display ID on another day can mean a different screen.
const missing = "Choose a screen in Settings → More.";
class WorkScreen {
  roaming = false;
  constructor(screen) {
    this.screen = screen;
  }
  all() {
    return this.screen.getAllDisplays?.() ?? [];
  }
  options() {
    const displays = this.all();
    const selected = this.id ?? this.view;
    if (
      displays.length < 2 &&
      !this.disconnected &&
      (selected == null || this.unique(selected, displays))
    )
      return [];
    const main = this.screen.getPrimaryDisplay().id;
    return displays
      .filter((d) => this.unique(d.id, displays))
      .map(({ id, label, bounds }) => ({
        id,
        main: id === main,
        label,
        width: bounds.width,
        height: bounds.height,
        selected: !this.disconnected && id === (this.id ?? this.view ?? main),
      }))
      .sort((a, b) => Number(b.main) - Number(a.main));
  }
  unique(id, displays = this.all()) {
    if (!Number.isSafeInteger(id) || id === -1 || id === -10) return;
    const matches = displays.filter((d) => d.id === id);
    if (matches.length === 1) return matches[0];
  }
  choose(id) {
    if (!this.options().some((d) => d.id === id)) throw Error(missing);
    this.id = id;
    this.view = undefined;
    this.roaming = false;
    this.disconnected = false;
  }
  // Settings is a hard limit. A movable view never changes that permission.
  inventory() {
    const all = this.all();
    const main = this.screen.getPrimaryDisplay().id;
    return all
      .filter((d) => this.unique(d.id, all))
      .sort((a, b) => a.bounds.x - b.bounds.x || a.bounds.y - b.bounds.y)
      .map(({ id, label, bounds, scaleFactor }, i) => ({
        id,
        index: i + 1,
        name: label || `Screen ${i + 1}`,
        bounds,
        scaleFactor,
        primary: id === main,
      }))
      .filter(
        (d) => this.id == null || (!this.disconnected && d.id === this.id),
      );
  }
  resolve(name) {
    const rows = this.inventory();
    const key = name.trim().toLowerCase();
    let matches;
    if (["left", "right", "center", "centre"].includes(key)) {
      if (this.id != null || !rows.length) throw Error(missing);
      const middle = (d) => d.bounds.x + d.bounds.width / 2;
      const xs = rows.map(middle).sort((a, b) => a - b);
      const x =
        key === "left"
          ? xs[0]
          : key === "right"
            ? xs.at(-1)
            : xs[(xs.length - 1) / 2];
      matches = rows.filter((d) => middle(d) === x);
    } else
      matches = rows.filter((d) =>
        key === "primary"
          ? d.primary
          : /^\d+$/.test(key)
            ? String(d.index) === key
            : key === `id:${d.id}` || d.name.toLowerCase() === key,
      );
    if (matches.length !== 1) throw Error(missing);
    return this.unique(matches[0].id);
  }
  target(name) {
    const d = this.resolve(name);
    if (!d) throw Error(missing);
    this.view = d.id;
    this.disconnected = false;
    return d;
  }
  allowAll() {
    if (this.id != null) throw Error(missing);
    this.display();
    this.roaming = true;
  }
  hint() {
    if (!this.roaming || this.id != null) throw Error(missing);
    const current = this.display().id;
    return (
      'Shared screens in overview order. Use [{"action":"screen","text":"all","effect":"none"}] alone for an overview or replace "all" with an index for a fresh full view. ' +
      this.inventory()
        .map((d) => {
          const { x, y, width, height } = d.bounds;
          return `${d.index}${d.primary ? " primary" : ""}${d.id === current ? " selected" : ""}: ${width}×${height} at ${x},${y} scale ${d.scaleFactor}`;
        })
        .join("; ")
    );
  }
  // A contact sheet is never a coordinate space. Match every thumbnail by
  // display ID and discard the whole result on removal, ambiguity or relock.
  async overview(capturer, images, check) {
    const initial = this.hint();
    const rows = this.inventory();
    if (!rows.length || rows.length !== this.all().length) throw Error(missing);
    const cols = Math.ceil(Math.sqrt(rows.length));
    const side = Math.floor(1440 / cols);
    check();
    const sources = await capturer.getSources({
      types: ["screen"],
      thumbnailSize: { width: side, height: side },
    });
    check();
    if (initial !== this.hint() || sources.length !== rows.length)
      throw Error(missing);
    const tiles = rows.map((d) => {
      const matches = sources.filter((s) => s.display_id === String(d.id));
      if (matches.length !== 1 || matches[0].thumbnail.isEmpty())
        throw Error(missing);
      const image = matches[0].thumbnail;
      const { width, height } = image.getSize();
      if (width < 1 || height < 1 || width > side || height > side)
        throw Error(missing);
      return { width, height, pixels: image.toBitmap() };
    });
    const w = Math.max(...tiles.map((t) => t.width)),
      h = Math.max(...tiles.map((t) => t.height));
    const width = cols * w,
      height = Math.ceil(rows.length / cols) * h;
    const bitmap = Buffer.alloc(width * height * 4);
    tiles.forEach((t, i) => {
      if (t.pixels.length !== t.width * t.height * 4) throw Error(missing);
      const x = (i % cols) * w,
        y = Math.floor(i / cols) * h;
      for (let j = 0; j < t.height; j++)
        t.pixels.copy(
          bitmap,
          4 * ((y + j) * width + x),
          4 * j * t.width,
          4 * (j + 1) * t.width,
        );
    });
    return images.createFromBitmap(bitmap, { width, height });
  }
  removed(id) {
    // Even if the OS reuses the ID, don't share a replacement unasked.
    if ((this.id ?? this.view) === id) this.disconnected = true;
  }
  display() {
    const id = this.id ?? this.view;
    if (id == null) return this.screen.getPrimaryDisplay();
    const found = this.unique(id);
    if (!found || this.disconnected) throw Error(missing);
    return found;
  }
  source(sources, number) {
    const { id } = this.display();
    if (id !== this.screen.getPrimaryDisplay().id) {
      const matches = sources.filter((s) => s.display_id === String(id));
      return matches.length === 1 ? matches[0] : null;
    }
    if (sources.length === 1 && !sources[0].display_id && this.all().length > 1)
      return null;
    return primarySource(sources, id, number);
  }
}

// Electron names the display of each screen, except on Windows when it
// captures without DirectX. There `screen:<number>:0` carries the number
// Windows gives the display, and `number()` asks Windows for the main one's.
function primarySource(sources, id, number) {
  const only = (list) => (list.length === 1 ? list[0] : null);
  const named = sources.filter((s) => s.display_id === String(id));
  if (named.length) return only(named);
  if (sources.length <= 1) return sources[0]?.display_id ? null : only(sources);
  if (!number || sources.some((s) => s.display_id)) return null;
  const main = number();
  if (!Number.isSafeInteger(main)) return null;
  return only(sources.filter((s) => s.id.startsWith(`screen:${main}:`)));
}

// Finding the screens can take a second. Speaking or asking for something else
// in that time must not withdraw the share. Only Stop does.
function createShare(find) {
  let session = 0;
  return {
    end: () => session++,
    async answer(callback) {
      const mine = session;
      let video = null;
      try {
        const found = await find();
        if (mine === session) video = found;
      } catch {}
      // Electron accepts one answer and throws if the window is gone.
      try {
        callback(video ? { video } : null);
      } catch {}
    },
  };
}

module.exports = { createShare, primarySource, WorkScreen };
