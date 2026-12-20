// Exercise the shipped workflow parser, control map and Guard. Only the screen,
// input, native helper, review and clock delays are simulated. Never load an
// OS driver here. Approval in this fixture can only affect this fixture.
const { mkdtempSync, rmSync } = require("node:fs");
const { join } = require("node:path");
const { tmpdir } = require("node:os");
const { isDeepStrictEqual: equal } = require("node:util");
const { validate } = require("../app/commands");
const { Guard } = require("../app/controls/guard");
const { workflow } = require("../app/workflows");
const fixture = require("./desktop-bench-fixture");

const advance = [
  "expect selected Page 1",
  "click Next",
  "wait for selected Page 2",
];
const toggle = [
  "expect unchecked Preview",
  "click Preview",
  "expect checked Preview",
];
const complete = "Workflow complete";
const missing = "Expected one matching control in the active window.";
const stale = "Paused · The target changed. Ask again.";
const changed = "The workflow target changed.";
const cases = [
  { name: "advance", steps: advance, page: 2, events: ["next"] },
  { name: "rerun", steps: advance, page: 2, outcome: missing },
  { name: "toggle", steps: toggle, preview: true, events: ["preview"] },
  { name: "unknown", steps: toggle, outcome: missing },
  {
    name: "ignored",
    steps: ["click Preview", "click Next"],
    events: ["preview"],
    outcome: "Couldn’t confirm the result. Workflow paused.",
  },
  { name: "late", steps: ["click Last"], events: ["last"] },
  { name: "duplicate", outcome: missing },
  { name: "partial", outcome: missing },
  {
    name: "changed",
    steps: advance,
    page: 2,
    reviews: ["next"],
    outcome: changed,
  },
  { name: "added", reviews: ["next"], outcome: changed },
  { name: "unavailable", steps: advance, reviews: ["next"], outcome: changed },
  { name: "focus", reviews: ["next"], outcome: stale },
  { name: "deny", reviews: ["next"], outcome: "Action cancelled" },
  { name: "stop", reviews: ["next"], outcome: "AbortError" },
  { name: "takeover", reviews: ["next"], outcome: "Paused · You took control" },
  {
    name: "receipt",
    page: 2,
    events: ["next"],
    outcome: "Paused · Couldn’t confirm this button. No second click was sent.",
  },
  { name: "stale", outcome: stale },
];

async function trial(directory, task, app) {
  const { name, steps = ["click Next"] } = task;
  const reviews = [];
  let foreground = "fixture";
  let taken = false;
  const check = async () => {
    if (taken) throw Error("Paused · You took control");
  };
  const guard = new Guard({
    bounds: () => ({ x: 0, y: 0, width: 1000, height: 1000 }),
    front: () => ({ id: foreground }),
    read: () => app.frame(),
    patchMatches: (a, b) => a === b,
    delay: async () => {},
    reviewMode: () => "never",
    async approve({ item }) {
      reviews.push(item?.target.control.id);
      if (name === "stop") guard.reset();
      if (name === "takeover") taken = true;
      if (name === "focus") foreground = "elsewhere";
      if (name === "changed" || name === "added") await app.duringApproval();
      return name === "deny" ? false : "click";
    },
    access: {
      close() {},
      async run(method, request) {
        const controls = await app.snapshot();
        if (method === "snapshot") {
          const truncated =
            name === "partial" || (!request.named && controls.length > 64);
          return {
            window: "sample",
            truncated,
            controls: truncated ? controls.slice(0, 64) : controls,
          };
        }
        if (!["matches", "press"].includes(method))
          throw Error("Unexpected helper call");
        const control = request.control;
        // The helper can stop answering even when a snapshot looks current.
        if (name === "unavailable" && reviews.length && control.id === "p1")
          return "late";
        const live = controls.find((c) => c.id === control.id);
        const matches = request.window === "sample" && equal(control, live);
        if (method === "matches" || !matches) return matches;
        await request.check();
        await app.click(live.x + live.width / 2, live.y + live.height / 2);
        return name !== "receipt";
      },
    },
  });
  async function run(batch, resolve) {
    for (const [index, step] of batch.entries()) {
      await check();
      const action = await resolve(step, check);
      await check();
      if (!action) continue;
      validate([action]);
      if (action.action !== "click") throw Error("Unexpected fixture action");
      const before = await guard.before(action, check, { requireReview: true });
      if (!before.pressed) {
        await guard.recheck(before, action);
        await check();
        await app.click(action.x, action.y);
      }
      await guard.after(action, batch[index + 1], {
        arrived: !before.pressed,
        settle: true,
        target: before.target,
      });
      if (guard.unverified) break;
    }
  }
  await workflow("save workflow " + name + " " + JSON.stringify(steps), {
    directory,
  });
  const started = performance.now();
  let outcome;
  try {
    if (name === "stale") {
      const frame = await guard.read();
      await guard.observe(frame);
      await guard.observation.map;
      const act = guard.bind(frame, (batch) => run(batch, (step) => step));
      await guard.observe(frame);
      await guard.observation.map;
      await act([{ action: "click", x: 53, y: 27 }]);
      outcome = complete;
    } else {
      outcome = await workflow("run workflow " + name, {
        directory,
        guard,
        run,
      });
    }
  } catch (error) {
    outcome = error.name === "AbortError" ? error.name : error.message;
  } finally {
    guard.reset();
  }
  const ms = Math.round((performance.now() - started) * 100) / 100;
  const actual = { ...(await app.result()), reviews, outcome };
  const expected = {
    page: task.page ?? 1,
    preview: task.preview ?? false,
    events: task.events ?? [],
    reviews: task.reviews ?? task.events ?? [],
    outcome: task.outcome ?? complete,
  };
  const wrongActions = actual.events.filter(
    (id, i) => id !== expected.events[i],
  ).length;
  const passed = equal(actual, expected);
  return {
    name,
    passed,
    ms,
    wrongActions,
    falsePause: expected.outcome === complete && outcome !== complete,
    ...(passed ? {} : { expected, actual }),
  };
}

async function benchmark(create = fixture) {
  const directory = mkdtempSync(join(tmpdir(), "opensky-desktop-"));
  const results = [];
  try {
    for (const task of cases)
      results.push(await trial(directory, task, await create(task.name)));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
  const times = results.map(({ ms }) => ms).sort((a, b) => a - b);
  return {
    results,
    total: results.length,
    passed: results.filter((r) => r.passed).length,
    wrongActions: results.reduce((n, r) => n + r.wrongActions, 0),
    falsePauses: results.filter((r) => r.falsePause).length,
    medianMs: times[Math.ceil(times.length / 2) - 1],
    p95Ms: times[Math.ceil(times.length * 0.95) - 1],
  };
}

async function report(create) {
  const { results, ...summary } = await benchmark(create);
  for (const row of results) console.log(JSON.stringify(row));
  console.log(JSON.stringify(summary));
  if (summary.passed !== summary.total) throw Error("Desktop benchmark failed");
}

if (require.main === module)
  report().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
module.exports = { benchmark, report };
