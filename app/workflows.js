const fs = require("node:fs");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { setTimeout: delay } = require("node:timers/promises");
const {
  local,
  maxSteps,
  validate,
  withoutCommandPrefix,
} = require("./commands");
const { findLabel, hit } = require("./controls/map");

// Reserve these prefixes even on a typo in the arguments. Never forward a
// malformed definition or a missing workflow's inputs to the model.
const request = (text) => withoutCommandPrefix(text.trim());
const managesWorkflows = (text) =>
  /^(?:(?:save|delete)\s+workflow|list\s+workflows)\b/i.test(request(text));
const isWorkflow = (text) =>
  managesWorkflows(text) || /^run\s+workflow\b/i.test(request(text));

function json(text) {
  try {
    return JSON.parse(text);
  } catch {
    throw Error("Check the workflow JSON.");
  }
}

// States come from a native control. A label that says "checked" and an
// absent state both tell us nothing about whether the box is ticked.
const conditions = new Map([
  ["selected", { roles: ["tab", "radio"], value: true }],
  ["unselected", { roles: ["tab", "radio"], value: false }],
  ["checked", { roles: ["checkbox", "switch"], value: true }],
  ["unchecked", { roles: ["checkbox", "switch"], value: false }],
  ["expanded", { roles: ["menuitem"], value: true }],
  ["collapsed", { roles: ["menuitem"], value: false }],
]);

function compile(lines, allowStates) {
  if (!Array.isArray(lines) || !lines.length || lines.length > maxSteps)
    throw Error("Expected 1–" + maxSteps + " workflow steps.");
  const fields = new Set();
  let usesStates = false;
  const steps = lines.map((line) => {
    if (typeof line !== "string" || line.length > 5000)
      throw Error("Expected a local command.");
    const command = line.trim();
    if (/^wait$/i.test(command)) return { action: "wait" };
    const target = /^(click|wait for|expect) (.+)$/i.exec(command);
    const step = target
      ? { action: target[1].toLowerCase(), text: target[2].trim() }
      : local(command, "auto");
    if (!step) throw Error("Unknown workflow step.");
    if (allowStates && target && step.action !== "click") {
      // Parse only the saved template. A runtime label never becomes syntax.
      const word = step.text.split(/\s/, 1)[0].toLowerCase();
      if (conditions.has(word) || word === "named") {
        usesStates = true;
        step.text = step.text.slice(word.length).trim();
        if (word !== "named") step.condition = conditions.get(word);
      }
    }
    if (target && (!step.text || step.text.length > 96))
      throw Error("Expected a control name up to 96 characters.");
    const field = /^\{\{([a-z][a-z0-9_]{0,31})\}\}$/i.exec(step.text || "");
    if (field && (target || step.action === "type")) {
      fields.add(field[1]);
      step.field = field[1];
    } else if (step.action === "type" || /[{}]/.test(line)) {
      throw Error("Use a separate input such as type {{query}}.");
    }
    if (!target) validate([step]);
    return step;
  });
  return { steps, fields: [...fields], usesStates };
}

function bind({ steps, fields }, argument, single) {
  const inputs = single
    ? fields.length === 1
      ? { [fields[0]]: single }
      : null
    : argument
      ? json(argument)
      : {};
  if (
    !inputs ||
    Array.isArray(inputs) ||
    typeof inputs !== "object" ||
    Object.keys(inputs).length !== fields.length ||
    fields.some(
      (k) =>
        !Object.hasOwn(inputs, k) ||
        typeof inputs[k] !== "string" ||
        !inputs[k].trim() ||
        inputs[k].length > 5000,
    )
  )
    throw Error(
      fields.length
        ? "Expected inputs · " + fields.join(", ")
        : "This workflow takes no inputs.",
    );
  // Parse commands first. Values can only fill their designated text field.
  return steps.map(({ field, ...step }) => {
    if (field) step.text = inputs[field];
    if (
      ["click", "wait for", "expect"].includes(step.action) &&
      step.text != null &&
      (!step.text.trim() || step.text.length > 96)
    )
      throw Error("Expected a control name up to 96 characters.");
    return step;
  });
}

function save(file, workflows) {
  const next = file + "." + randomUUID();
  try {
    fs.writeFileSync(next, JSON.stringify(workflows), {
      mode: 0o600,
      flag: "wx",
    });
    fs.renameSync(next, file);
  } finally {
    fs.rmSync(next, { force: true });
  }
}

// Check during a pause as well as at its boundaries. Keep the original
// deadline so checking a slower desktop doesn't extend every interval.
async function pause(ms, signal, check) {
  const until = performance.now() + ms;
  for (let left = ms; left > 0; left = until - performance.now()) {
    await delay(Math.min(left, 50), undefined, { signal });
    await check();
  }
}

// The desktop executor owns the input lock and the cursor baseline. It calls
// this resolver immediately before each step. Only concrete actions leave it.
async function replay(steps, { guard, run }) {
  const { signal } = guard;
  let expectedWindow;
  let pending = [];
  function sameWindow(items) {
    if (
      expectedWindow &&
      items.some((item) => item.target.window !== expectedWindow)
    )
      throw Error("The active window changed.");
  }
  function satisfied(item, condition) {
    return (
      condition.roles.includes(item.role) &&
      item.target.control.state === condition.value
    );
  }
  async function confirm(item, check) {
    signal.throwIfAborted();
    if ((await guard.access.run("matches", item.target)) !== true)
      throw Error("The workflow target changed.");
    signal.throwIfAborted();
    await check();
    signal.throwIfAborted();
  }
  // Bind a condition to the original control, not just its label. A moving
  // tab can still be the right one. A new tab named the same is a new target.
  function requireConditions(items, required) {
    const states = [];
    for (const { step, original } of required) {
      const item = findLabel(items, { label: step.text });
      if (
        !item ||
        item.target.window !== original.target.window ||
        item.target.control.id !== original.target.control.id ||
        item.role !== original.role ||
        (step.condition
          ? !satisfied(item, step.condition)
          : hit(items, original.x, original.y) !== item)
      )
        throw Error("The workflow target changed.");
      if (step.condition) states.push(item);
    }
    return states;
  }
  await run(steps, async (step, check) => {
    signal.throwIfAborted();
    if (step.action === "wait") {
      await pause(400, signal, check);
      return;
    }
    const waiting = step.action === "wait for";
    const named = step.action === "click" && step.text;
    if (waiting || step.action === "expect") {
      const until = performance.now() + 4000;
      for (;;) {
        const items = await guard.map({ named: true });
        signal.throwIfAborted();
        await check();
        signal.throwIfAborted();
        if (step.condition) {
          // A window can be identifiable before its controls have loaded.
          const window = items[0]?.target.window || (await guard.looked);
          signal.throwIfAborted();
          if (window && expectedWindow && window !== expectedWindow)
            throw Error("The active window changed.");
          expectedWindow ||= window;
        }
        sameWindow(items);
        requireConditions(items, pending);
        const item = findLabel(items, { label: step.text });
        if (item && (!step.condition || satisfied(item, step.condition))) {
          await confirm(item, check);
          expectedWindow ??= item.target.window;
          if (step.condition) pending.push({ step, original: item });
          return;
        }
        if (!waiting || performance.now() >= until)
          throw Error("Expected one matching control in the active window.");
        await pause(150, signal, check);
      }
    }
    if (step.action === "label") return step;
    const frame = await guard.read();
    signal.throwIfAborted();
    if (!frame) throw Error("No current screen. Paused.");
    guard.saw?.(frame);
    await guard.observe(frame, false, { named: !!named || pending.length > 0 });
    signal.throwIfAborted();
    if (named || expectedWindow) {
      const items = await guard.observation.map;
      signal.throwIfAborted();
      sameWindow(items);
      if (expectedWindow && !items.length)
        throw Error("The active window changed.");
      expectedWindow = undefined;
      const required = pending;
      pending = [];
      requireConditions(items, required);
      let item;
      if (named) {
        item = findLabel(items, { label: step.text });
        if (!item || hit(items, item.x, item.y) !== item)
          throw Error("Expected one matching control in the active window.");
        await confirm(item, check);
        required.push({ step, original: item });
      }
      if (required.length) {
        // A person can spend time reading an approval. Keep a read-only
        // check for the Guard to repeat after that question, before input.
        guard.observation.recheckConditions = async () => {
          signal.throwIfAborted();
          const current = await guard.map({ named: true });
          signal.throwIfAborted();
          await check();
          signal.throwIfAborted();
          // A snapshot establishes uniqueness. The helper must still be
          // able to confirm the state on each of those live controls.
          for (const control of requireConditions(current, required))
            await confirm(control, check);
        };
      }
      if (item) return { action: "click", x: item.x, y: item.y };
    }
    return step;
  });
  signal.throwIfAborted();
  return guard.unverified
    ? "Couldn’t confirm the result. Workflow paused."
    : "Workflow complete";
}

async function workflow(text, options) {
  const { directory, voice } = options;
  const line = voice
    ? request(text)
        .replace(/[.?!。]+$/u, "")
        .trimEnd()
    : request(text);
  const file = path.join(directory, "workflows.json");
  const workflows = fs.existsSync(file)
    ? json(fs.readFileSync(file, "utf8"))
    : {};
  if (!workflows || typeof workflows !== "object" || Array.isArray(workflows))
    throw Error("Check the saved workflows.");
  if (/^list\s+workflows(?:,?\s+please)?$/i.test(line))
    return Object.keys(workflows).sort().join(", ") || "No saved workflows";
  const match =
    /^(save|delete|run)\s+workflow\s+([a-z][a-z0-9 -]*?)(?: (?:with (.+)|([\[{].*)))?$/i.exec(
      line,
    );
  if (!match) throw Error("Check the workflow name and arguments.");
  const [, operation, words, single, argument] = match;
  const verb = operation.toLowerCase();
  if (voice && verb !== "run")
    throw Error("Type changes to saved workflows in the bar.");
  const name = words.trim().toLowerCase().replace(/\s+/g, "-");
  if (!/^[a-z][a-z0-9-]{0,47}$/.test(name))
    throw Error("Use a short workflow name with letters, numbers or hyphens.");
  const exists = Object.hasOwn(workflows, name);
  if (verb === "save") {
    if (exists) throw Error("This workflow already exists.");
    const lines = json(argument);
    const { fields, usesStates } = compile(lines, true);
    // An older workflow could already have a literal label such as
    // "Selected photos". Never reinterpret it, even after a restart.
    workflows[name] = usesStates ? { version: 2, steps: lines } : lines;
    save(file, workflows);
    return "Saved " + [name, ...fields].join(" · ");
  }
  if (!exists) throw Error("Workflow not found.");
  if (verb === "delete") {
    if (single || argument) throw Error("Specify only a workflow name.");
    delete workflows[name];
    save(file, workflows);
    return "Deleted " + name;
  }
  const saved = workflows[name];
  const template =
    saved?.version === 2 ? compile(saved.steps, true) : compile(saved, false);
  return replay(bind(template, argument, single), options);
}

module.exports = { isWorkflow, managesWorkflows, workflow };
