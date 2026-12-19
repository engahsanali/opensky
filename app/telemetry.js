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
module.exports = { createTelemetry, ...createTelemetry() };
