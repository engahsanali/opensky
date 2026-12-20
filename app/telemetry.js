const stages = [
  "capture_ms",
  "encode_ms",
  "uia_ms",
  "provider_roundtrip_ms",
  "guard_ms",
  "input_ms",
  "verification_ms",
  "replan_count",
  "false_pause_count",
  "targeting_error_count",
];
function createTelemetry(limit = 4096) {
  if (!Number.isSafeInteger(limit) || limit < 1)
    throw RangeError("Invalid sample limit");
  const samples = new Map(stages.map((name) => [name, []]));
  function record(name, value = 1) {
    const list = samples.get(name);
    if (
      !list ||
      !Number.isFinite(value) ||
      value < 0 ||
      (name.endsWith("_count") && !Number.isSafeInteger(value))
    )
      return false;
    if (list.length === limit) list.shift();
    list.push(value);
    return true;
  }
  function timer(name) {
    const start = performance.now();
    return () => record(name, performance.now() - start);
  }
  async function measure(name, fn) {
    const stop = timer(name);
    try {
      return await fn();
    } finally {
      stop();
    }
  }
  function summary() {
    return Object.fromEntries(
      Array.from(samples, ([name, values]) => {
        const sorted = values.toSorted((a, b) => a - b),
          count = sorted.length;
        const percentile = (p) => sorted[Math.ceil(count * p) - 1] ?? null;
        return [
          name,
          {
            count,
            min: sorted[0] ?? null,
            p50: percentile(0.5),
            p95: percentile(0.95),
            max: sorted.at(-1) ?? null,
          },
        ];
      }),
    );
  }
  function jsonl() {
    return Array.from(samples, ([stage, list]) =>
      list.map((value) => JSON.stringify({ stage, value }) + "\n").join(""),
    ).join("");
  }
  return { record, timer, measure, summary, jsonl };
}

const fs = require("node:fs/promises");
const path = require("node:path");
const marks = [
  "speech_start",
  "speech_end",
  "whisper_start",
  "whisper_end",
  "frame_ready",
  "model_start",
  "first_tool_call",
  "first_input",
  "turn_end",
];
function turnLog(root, limit = 500) {
  const dir = path.resolve(root, "telemetry");
  const file = path.join(dir, "turns.jsonl");
  const relative = path.relative(path.resolve(__dirname, ".."), dir);
  if (!relative.startsWith(".." + path.sep) && !path.isAbsolute(relative))
    throw Error("Telemetry must stay outside the project");
  let queue = Promise.resolve(),
    count;
  async function append(line) {
    await fs.mkdir(dir, { recursive: true });
    const size = (await fs.stat(file).catch(() => null))?.size || 0;
    if (size > 1048576) {
      await fs.writeFile(file, line);
      count = 1;
      return;
    }
    if (
      count == null ||
      count >= limit ||
      size + Buffer.byteLength(line) > 1048576
    ) {
      const rows = size
        ? (await fs.readFile(file, "utf8")).split("\n").filter(Boolean)
        : [];
      count = rows.length;
      if (count >= limit || size + Buffer.byteLength(line) > 1048576) {
        let tail = rows.slice(-Math.floor(limit / 2)).map((x) => x + "\n");
        if (limit === 1) tail = [];
        while (
          Buffer.byteLength(tail.join("")) + Buffer.byteLength(line) >
          1048576
        )
          tail.shift();
        await fs.writeFile(file, tail.join("") + line);
        count = tail.length + 1;
        return;
      }
    }
    await fs.appendFile(file, line);
    count++;
  }
  return ({ provider, model, profile, language } = {}) => {
    const tag = (v) =>
      typeof v === "string" &&
      /^[\w./:-]{1,96}$/.test(v) &&
      !/sk-|token|secret|key-/i.test(v)
        ? v
        : null;
    const row = {
      ...Object.fromEntries(marks.map((k) => [k, null])),
      provider: tag(provider),
      model: tag(model),
      profile: tag(profile),
      language: tag(language),
      whisper_backend: null,
      prefetch_hit: false,
      adaptive_endpoint_ms: null,
      barge_in_outcome: null,
      step_count: 0,
    };
    return {
      mark(k) {
        if (marks.includes(k)) row[k] ??= Date.now();
      },
      step() {
        row.step_count++;
      },
      endpoint(ms) {
        if (Number.isFinite(ms)) row.adaptive_endpoint_ms = ms;
      },
      hit() {
        row.prefetch_hit = true;
      },
      barge(value) {
        if (["resume", "stop", "steer"].includes(value))
          row.barge_in_outcome = value;
      },
      finish(backend) {
        if (row.turn_end !== null) return queue;
        row.turn_end = Date.now();
        if (row.whisper_start && ["cpu", "gpu"].includes(backend))
          row.whisper_backend = backend;
        const line = JSON.stringify(row) + "\n";
        queue = queue
          .then(() => append(line))
          .catch(() => {
            count = undefined;
          });
        return queue;
      },
    };
  };
}
module.exports = { turnLog, createTelemetry, ...createTelemetry() };
