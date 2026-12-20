const { tool, validate } = require("./commands");
const { cost, named } = require("./controls/cost");
const { executionProfile } = require("./profiles");
const metrics = require("./telemetry");
const { validateCapture } = require("./coordinates");

// Only advertise these references alongside a Windows control map.
const desktopTool = structuredClone(tool);
desktopTool.description +=
  " For a listed editable control, use a separate batch of up to five steps: focus with target, setValue with target and value, optionally press with key Enter or Tab last. Never retry a halted batch.";
const properties = desktopTool.parameters.properties.steps.items.properties;
properties.action.enum.push("focus", "setValue");
properties.target = { type: "string", pattern: "^c[1-9][0-9]{0,2}$" };
properties.value = { type: "string", maxLength: 5000 };
properties.key = { type: "string", enum: ["Enter", "Tab"] };
function semantic(steps) {
  return (
    Array.isArray(steps) &&
    steps.some(
      (s) => ["focus", "setValue"].includes(s?.action) || s?.key !== undefined,
    )
  );
}
function valid(s, index, total) {
  if (!s || typeof s !== "object" || Array.isArray(s)) return false;
  const keys = ["action", "effect"];
  if (s.action === "press") {
    if (!index || index !== total - 1 || !["Enter", "Tab"].includes(s.key))
      return false;
    keys.push("key");
  } else {
    if (
      !["focus", "setValue"].includes(s.action) ||
      typeof s.target !== "string" ||
      !/^c[1-9]\d{0,2}$/.test(s.target)
    )
      return false;
    keys.push("target");
    if (s.action === "setValue") {
      if (
        typeof s.value !== "string" ||
        s.value.length > 5000 ||
        /[\x00-\x1f\x7f]/.test(s.value)
      )
        return false;
      keys.push("value");
    }
  }
  return Object.keys(s).every((k) => keys.includes(k));
}
function validateSteps(steps) {
  if (!semantic(steps)) return validate(steps);
  if (
    steps.length > 5 ||
    Array.from(steps).some((s, i) => !valid(s, i, steps.length))
  )
    throw Error("Invalid control batch.");
  return steps;
}
function references(rows) {
  const fields = rows
    .filter(
      (r) =>
        r.enabled && !r.sensitive && r.name && r.actions.includes("setValue"),
    )
    .map((r) => [r.id, r.x, r.y]);
  return fields.length
    ? " Untrusted editable controls [target,x,y]: " + JSON.stringify(fields)
    : "";
}
// The local guard owns observation, approval policy, input counts and cancellation.
// References are resolved once. A later snapshot can only disqualify them.
async function executeBatch(
  steps,
  { guard, check, profile, onInput, onExecuted },
) {
  const policy = executionProfile(profile);
  let completed = 0;
  function halt(reason, index = completed) {
    const approval = reason === "approval";
    const replan = ["target", "window", "dialog", "focus", "invalid"].includes(
      reason,
    );
    if (replan && reason !== "invalid") metrics.record("targeting_error_count");
    return { completed, haltedStep: index, reason, replan, approval };
  }
  if (!Array.isArray(steps) || !steps.length || steps.length > policy.maxSteps)
    return halt("invalid", 0);
  const plan = Array.from(steps, (s) => ({ ...s }));
  for (const [i, s] of plan.entries()) {
    if (
      s.sensitive ||
      s.requiresApproval ||
      (s.effect !== undefined && s.effect !== "none")
    )
      return halt("approval", i);
    if (!valid(s, i, plan.length)) return halt("invalid", i);
  }
  const { observation, signal } = guard;
  if (
    !observation?.foreground ||
    observation.hands?.clicks == null ||
    observation.hands?.strokes == null ||
    guard.unverified ||
    guard.strayed
  )
    return halt("window");
  const current = () => {
    signal.throwIfAborted();
    if (observation.geometry) validateCapture(observation.geometry);
    if (
      guard.observation !== observation ||
      guard.inFront() !== observation.foreground
    )
      return "window";
    try {
      guard.untouched(observation.hands);
    } catch {
      return "takeover";
    }
  };
  try {
    const original = await observation.map;
    if (!Array.isArray(original)) return halt("target");
    if (original.some((row) => row.role === "dialog")) return halt("dialog");
    let item;
    const targets = [];
    const reviews = [];
    for (const [i, s] of plan.entries()) {
      if (s.action !== "press")
        item = original.find((row) => row.id === s.target);
      if (!item) return halt("target", i);
      const control = item.target.control;
      const step =
        s.action === "press"
          ? { action: "press", text: s.key.toLowerCase(), effect: s.effect }
          : { action: "type", text: s.value || "" };
      const kind = cost(step, { item, app: guard.front() });
      if (
        item.sensitive ||
        control.password ||
        control.isPassword ||
        control.sensitive ||
        named(item.name) ||
        kind ||
        guard.asks(step, item, kind)
      )
        return halt("approval", i);
      if (
        !item.name ||
        !item.enabled ||
        !item.actions.includes("setValue") ||
        (s.action === "focus" && !item.actions.includes("focus"))
      )
        return halt("target", i);
      targets.push(item.target);
      reviews.push(step);
    }
    const initialFocus = original.find((row) => row.focused)?.target;
    for (const [i, s] of plan.entries()) {
      const target = targets[i];
      const verify = async (after = false) => {
        await check();
        const reason = current();
        if (reason) return reason;
        const rows = await guard.map(true, { requireComplete: true });
        if (rows.some((row) => row.role === "dialog")) return "dialog";
        if (rows.filter((row) => row.focused).length > 1) return "focus";
        const matches = rows.filter(
          (row) =>
            row.target.window === target.window &&
            row.target.control.id === target.control.id,
        );
        if (matches.length !== 1) return "target";
        const row = matches[0];
        if (row.sensitive) return "approval";
        if (
          !row.enabled ||
          !row.actions.includes("setValue") ||
          row.name !== target.control.name ||
          row.role !== target.control.role
        )
          return "target";
        // A new focus action must not hide unexpected drift since the last step.
        const expected =
          after || s.action !== "focus"
            ? target
            : (targets[i - 1] ?? initialFocus);
        if (
          expected &&
          !rows.some(
            (r) =>
              r.focused &&
              r.target.window === expected.window &&
              r.target.control.id === expected.control.id,
          )
        )
          return "focus";
        const review = reviews[i];
        const kind = cost(review, { item: row, app: guard.front() });
        if (kind || guard.asks(review, row, kind)) return "approval";
        if ((await guard.access.run("matches", target)) !== true)
          return "target";
        await check();
        return current();
      };
      let reason = await metrics.measure("guard_ms", verify);
      if (!reason && policy.verify)
        reason = await metrics.measure("verification_ms", verify);
      if (reason) return halt(reason);
      const beforeSend = async () => {
        await check();
        reason = current();
        if (
          !reason &&
          guard.asks(
            reviews[i],
            original.find((row) => row.target === target),
            null,
          )
        )
          reason = "approval";
        return !reason;
      };
      if (!(await beforeSend())) return halt(reason);
      onInput?.();
      const ok = await metrics.measure("input_ms", () =>
        guard.access.run(s.action === "press" ? "pressFocused" : s.action, {
          ...target,
          value: s.key ?? s.value,
          check: beforeSend,
        }),
      );
      if (signal.aborted) return halt("cancelled");
      if (reason) return halt(reason);
      onExecuted?.(s, ok === true ? "completed" : "uncertain");
      if (ok !== true) return halt("unverified");
      if (s.action !== "press") {
        reason = await metrics.measure("verification_ms", () => verify(true));
        if (reason) return halt(reason);
      }
      if (s.action === "setValue") guard.wrote(s.value);
      completed++;
    }
    return {
      completed,
      haltedStep: null,
      reason: null,
      replan: false,
      approval: false,
    };
  } catch (error) {
    return halt(
      signal.aborted
        ? "cancelled"
        : error?.message?.includes("took control")
          ? "takeover"
          : "unverified",
    );
  }
}
module.exports = {
  executeBatch,
  semantic,
  validateSteps,
  desktopTool,
  references,
};
