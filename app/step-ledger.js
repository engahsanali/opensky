const { hash } = require("node:crypto");
function classify(text) {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
  if (
    !words ||
    /^(?:(?:um+|uh+|erm+|hmm*|ah+|cough(?:ing)?|noise|silence|music|breathing|background noise|clears throat) *)+$/.test(
      words,
    )
  )
    return "resume";
  if (
    /^(?:please )?(?:stop|cancel|abort|never ?mind|quit|halt|stop listening)(?: (?:please|now|that|it|the task))?$/.test(
      words,
    )
  )
    return "stop";
  return "steer";
}
function identity(step) {
  return hash("sha256", JSON.stringify(step, Object.keys(step).sort()));
}
class StepLedger {
  entries = [];
  count = 0;
  record(step, frame, outcome = "completed", corrected) {
    const { action, x, y, dy, ref } = step;
    const summary = JSON.stringify({
      action,
      x,
      y,
      dy,
      ref: typeof ref === "number" ? ref : undefined,
      ...(corrected && { corrected: [corrected.x, corrected.y] }),
    });
    const entry = {
      index: ++this.count,
      id: identity(step),
      summary,
      outcome,
      frame: frame ? hash("sha256", frame) : null,
      timestamp: Date.now(),
    };
    this.entries.push(entry);
    if (this.entries.length > 48) this.entries.shift();
    return entry;
  }
  verify(entry, evidence) {
    if (
      [
        "focus-lost",
        "state-unconfirmed",
        "state-confirmed",
        "field-focused",
        "no-change",
        "visual-change",
      ].includes(evidence)
    )
      entry.evidence = evidence;
  }
  remaining(steps) {
    const prior = this.checkpoint;
    this.checkpoint = null;
    if (!prior?.length) return steps;
    const ids = steps.map(identity);
    let skip = 0;
    // A later matching key or click might be legitimate in another context.
    // Only suppress a replay of the ordered prefix of this task.
    while (skip < ids.length && prior[skip] === ids[skip]) skip++;
    return steps.slice(skip);
  }
  resume(task, correction = "") {
    this.checkpoint = this.entries.map((e) => e.id);
    return [
      "Continue the original task: " + task,
      "Inspect the current screen first. Never repeat completed actions. Verify uncertain actions before continuing.",
      ...this.entries.map(
        (e) =>
          e.index +
          ". " +
          e.summary +
          " " +
          e.outcome +
          (e.evidence ? " (" + e.evidence + ")" : ""),
      ),
      correction && "User correction (takes precedence): " + correction,
    ]
      .filter(Boolean)
      .join("\n");
  }
  pause() {
    if (!this.hold) this.pauses = (this.pauses || 0) + 1;
    this.hold ??= Promise.withResolvers();
  }
  release() {
    this.hold?.resolve();
    this.hold = null;
  }
  async wait() {
    while (this.hold) await this.hold.promise;
  }
}
module.exports = { StepLedger, classify };
