const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { isWorkflow, workflow } = require("../app/workflows");
const { maxSteps } = require("../app/commands");
const ChatCompletions = require("../app/chat-completions");
const LocalVision = require("../app/local-vision");
const { Guard } = require("../app/controls/guard");

function setup(t, check = async () => {}) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "workflows-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const controller = new AbortController();
  const actions = [];
  let frame = 0;
  const guard = {
    signal: controller.signal,
    read: async () => String(++frame),
    map: async () => [],
    access: { run: async (method) => method === "matches" },
    async observe(frame) {
      this.observation = { frame, map: this.map() };
    },
  };
  const options = {
    directory,
    guard,
    async run(steps, resolveStep) {
      for (const step of steps) {
        const action = await resolveStep(step, check);
        if (action) actions.push(action);
        if (options.guard.unverified) break;
      }
    },
  };
  return {
    file: path.join(directory, "workflows.json"),
    actions,
    controller,
    guard,
    options,
    run: (text, voice = false) => workflow(text, { ...options, voice }),
  };
}

test("definitions survive a reload without persisting replay inputs", async (t) => {
  const { run, actions, file } = setup(t);
  assert.equal(await run("list workflows"), "No saved workflows");
  await run('save workflow find-text ["find on page","type {{query}}"]');
  const before = fs.readFileSync(file, "utf8");
  if (process.platform !== "win32")
    assert.equal(fs.statSync(file).mode & 0o077, 0);
  assert.equal(actions.length, 0);
  assert.equal(await run("List workflows.", true), "find-text");
  await run("Run workflow find text with Apples then press Enter.", true);
  assert.deepEqual(actions, [
    { action: "press", text: "primary+f" },
    { action: "type", text: "Apples then press Enter" },
  ]);
  assert.equal(fs.readFileSync(file, "utf8"), before);
  await assert.rejects(
    run('save workflow find-text ["scroll down"]'),
    /exists/,
  );
  await assert.rejects(run("delete workflow find-text", true), /Type changes/);
  await run("delete workflow find-text");
  await assert.rejects(run("run workflow find-text"), /not found/);
});

test("bad definitions and missing or extra inputs fail before the first action", async (t) => {
  const { run, actions, file } = setup(t);
  for (const text of [
    "save workflow ../notes []",
    "save workflow sample [",
    'save workflow sample ["zoom in","unknown"]',
    'save workflow sample ["type store me"]',
    'save workflow sample ["type {{bad name}}"]',
    'save workflow sample ["press {{key}}"]',
    'save workflow sample ["scroll down 4000"]',
    "save workflow sample " + JSON.stringify(Array(maxSteps + 1).fill("wait")),
  ]) {
    assert(isWorkflow(text));
    await assert.rejects(run(text));
  }
  assert(!isWorkflow("Explain how to run workflow examples"));
  assert(!fs.existsSync(file));
  await run('save workflow sample ["new tab","type {{one}}","type {{two}}"]');
  for (const suffix of [
    "",
    " with yes",
    ' {"one":"x","two":3}',
    ' {"one":"x","two":"y","z":"a"}',
    ' {"one":"x","__proto__":"z"}',
  ]) {
    await assert.rejects(run("run workflow sample" + suffix));
  }
  assert.equal(actions.length, 0);
  await run('run workflow sample {"one":"{{two}}","two":"click"}');
  assert.deepEqual(actions.slice(1), [
    { action: "type", text: "{{two}}" },
    { action: "type", text: "click" },
  ]);
  fs.writeFileSync(file, "{");
  await assert.rejects(run("delete workflow sample"), /JSON/);
  assert.equal(fs.readFileSync(file, "utf8"), "{");
});

function button(x) {
  return {
    name: "Reports",
    role: "button",
    left: x - 4,
    top: 30,
    w: 8,
    h: 20,
    x,
    y: 40,
    target: { window: "main", control: { id: String(x) } },
  };
}

function named(name, role, state, x) {
  const item = { ...button(x), name, role };
  Object.assign(item.target.control, { role, state });
  return item;
}

test("a fresh run after a manual Next cannot advance past the selected page", async (t) => {
  const { run, actions, guard } = setup(t);
  // Every tab remains visible, including both the starting and ending labels.
  // Simulate only the click that the workflow hands to the desktop executor.
  let page = 1;
  guard.map = async () => [
    ...[1, 2, 3].map((n) =>
      named("Page " + n, "tab", n === page + actions.length, 100 * n),
    ),
    named("Next", "button", undefined, 400),
  ];
  await run(
    'save workflow advance ["expect selected Page 1","click Next","expect selected Page 2"]',
  );
  assert.equal(await run("run workflow advance"), "Workflow complete");
  assert.deepEqual(actions.splice(0), [{ action: "click", x: 400, y: 40 }]);
  page = 2;
  await assert.rejects(run("run workflow advance"));
  assert.deepEqual(actions, []);
});

test("each state requires one control of the right kind with an explicit boolean", async (t) => {
  const { run, actions, guard } = setup(t);
  for (const [role, yes, no] of [
    ["tab", "selected", "unselected"],
    ["radio", "selected", "unselected"],
    ["checkbox", "checked", "unchecked"],
    ["switch", "checked", "unchecked"],
    ["menuitem", "expanded", "collapsed"],
  ]) {
    for (const [word, expected] of [
      [yes, true],
      [no, false],
    ]) {
      await run(
        'save workflow sample ["expect ' + word + ' Preview","scroll down"]',
      );
      const right = named("Preview", role, expected, 100);
      for (const list of [
        [named("Preview", role, !expected, 100)],
        [named("Preview", role, undefined, 100)],
        [named("Preview", role, 0, 100)],
        [named("Preview", "button", expected, 100)],
        [right, named("Preview", role, !expected, 200)],
        [right, named("Preview", "button", undefined, 200)],
        [named(word + " Preview", role, expected, 100)],
      ]) {
        guard.map = async () => list;
        await assert.rejects(
          run("run workflow sample"),
          /one matching control/,
        );
        assert.deepEqual(actions, []);
      }
      guard.map = async () => [right];
      assert.equal(await run("run workflow sample"), "Workflow complete");
      assert.equal(actions.splice(0).length, 1);
      await run("delete workflow sample");
    }
  }
});

test("existing labels, explicit names and input values keep their literal meaning", async (t) => {
  const { run, actions, guard, file } = setup(t);
  fs.writeFileSync(file, JSON.stringify({ old: ["expect Selected photos"] }));
  await run('save workflow literal ["expect named Selected photos"]');
  await run('save workflow parameter ["expect {{label}}"]');
  await run('save workflow selected ["expect selected {{label}}"]');
  await run('save workflow click ["click Selected photos"]');
  const before = fs.readFileSync(file, "utf8");
  guard.map = async () => [named("Selected photos", "button", undefined, 200)];
  for (const command of [
    "old",
    "literal",
    "parameter with Selected photos",
    "click",
  ])
    assert.equal(await run("run workflow " + command), "Workflow complete");
  assert.deepEqual(actions, [{ action: "click", x: 200, y: 40 }]);
  guard.map = async () => [named("Travel", "tab", true, 120)];
  await assert.rejects(
    run("run workflow parameter with selected Travel"),
    /one matching control/,
  );
  assert.equal(
    await run("run workflow selected with Travel", true),
    "Workflow complete",
  );
  assert.equal(fs.readFileSync(file, "utf8"), before);
  guard.map = async () => [named("photos", "tab", true, 120)];
  await assert.rejects(run("run workflow old"), /one matching control/);
  await assert.rejects(run("run workflow literal"), /one matching control/);
});

test("a broken condition later in a workflow fails before the first step", async (t) => {
  const { run, actions, file } = setup(t);
  for (const condition of [
    "expect selected",
    "expect named",
    "wait for expanded {{bad key}}",
    "expect checked " + "a".repeat(97),
  ]) {
    await assert.rejects(
      run("save workflow bad " + JSON.stringify(["scroll down", condition])),
    );
  }
  await run('save workflow bound ["scroll down","expect checked {{item}}"]');
  await assert.rejects(
    run("run workflow bound with " + "a".repeat(97)),
    /control name/,
  );
  fs.writeFileSync(
    file,
    JSON.stringify({ bad: { version: 3, steps: ["scroll down"] } }),
  );
  await assert.rejects(run("run workflow bad"));
  assert.deepEqual(actions, []);
});

test("wait for a state follows the original window and checks the fresh target", async (t) => {
  const { run, guard, actions } = setup(t);
  const off = named("Wi-Fi", "switch", false, 130);
  const on = named("Wi-Fi", "switch", true, 130);
  const replacement = named("Wi-Fi", "switch", true, 130);
  replacement.target.window = "other";
  await run('save workflow connect ["wait for checked Wi-Fi","scroll down"]');
  const seen = [];
  guard.access.run = async (method, target) => {
    seen.push([method, target.control.state]);
    return true;
  };
  const snapshots = [[off], [replacement], [off], [on], [on]];
  guard.map = async () => snapshots.shift();
  await assert.rejects(run("run workflow connect"), /window changed/);
  assert.deepEqual(actions, []);
  assert.equal(await run("run workflow connect"), "Workflow complete");
  assert.deepEqual(seen, [["matches", true]]);
  assert.equal(actions.length, 1);
});

test("a stale, replaced or lost prerequisite blocks the following step", async (t) => {
  const { run, actions, guard } = setup(t);
  const preview = named("Preview", "checkbox", true, 200);
  const exportButton = named("Export", "button", undefined, 320);
  await run('save workflow publish ["expect checked Preview","click Export"]');
  for (const list of [
    [],
    [named("Preview", "checkbox", false, 200)],
    [named("Preview", "checkbox", true, 240)],
    [named("Preview", "switch", true, 200)],
    [preview, named("Preview", "checkbox", false, 240)],
  ]) {
    const snapshots = [
      [preview, exportButton],
      [...list, exportButton],
    ];
    guard.map = async () => snapshots.shift();
    await assert.rejects(run("run workflow publish"), /target changed/);
  }
  guard.map = async () => [preview, exportButton];
  guard.access.run = async () => "late";
  await assert.rejects(run("run workflow publish"), /target changed/);
  assert.deepEqual(actions, []);
});

test("an empty first scan still binds a state wait to the active window", async (t) => {
  const { run, actions, guard } = setup(t);
  const replacement = named("Preview", "checkbox", false, 240);
  replacement.target.window = "replacement";
  let count = 0;
  guard.map = async () => {
    guard.looked = Promise.resolve(count ? "replacement" : "main");
    return count++ ? [replacement] : [];
  };
  await run(
    'save workflow inspect ["wait for unchecked Preview","scroll down"]',
  );
  await assert.rejects(run("run workflow inspect"), /window changed/);
  assert.deepEqual(actions, []);
});

test("a state change after resolution blocks even an action without review", async (t) => {
  const { run, options, actions } = setup(t);
  let selected = true;
  const guard = new Guard({
    bounds: () => ({ x: 0, y: 0, width: 1000, height: 1000 }),
    read: async () => "same pixels",
    approve: assert.fail,
    access: {
      close() {},
      async run(method) {
        if (method === "matches") return true;
        assert.equal(method, "snapshot");
        return {
          window: "sample",
          controls: [
            {
              id: "one",
              name: "Page 1",
              role: "tab",
              state: selected,
              x: 40,
              y: 40,
              width: 80,
              height: 40,
            },
          ],
        };
      },
    },
  });
  options.guard = guard;
  const execute = options.run;
  options.run = (steps, resolve) =>
    execute(steps, async (step, check) => {
      const action = await resolve(step, check);
      if (action) {
        selected = false;
        await guard.before(action, check, { requireReview: true });
      }
      return action;
    });
  await run('save workflow review ["expect selected Page 1","scroll down"]');
  await assert.rejects(run("run workflow review"), /target changed/);
  assert.deepEqual(actions, []);
});

test("Stop or takeover during a state check prevents any later input", async (t) => {
  for (const stop of [true, false]) {
    let taken = false;
    const { run, guard, controller, actions } = setup(t, async () => {
      if (taken) throw Error("Paused · You took control");
    });
    await run('save workflow publish ["expect expanded File","scroll down"]');
    guard.map = async () => [named("File", "menuitem", true, 200)];
    guard.access.run = async () => {
      if (stop) controller.abort();
      else taken = true;
      return true;
    };
    await assert.rejects(
      run("run workflow publish"),
      stop ? { name: "AbortError" } : /took control/,
    );
    assert.deepEqual(actions, []);
  }
});

test("replay waits for a delayed control and resolves the click again after movement", async (t) => {
  const { run, actions, guard } = setup(t);
  const snapshots = [[], [button(80)], [button(100)]];
  guard.map = async () => snapshots.shift();
  await run('save workflow choose ["wait for {{label}}","click {{label}}"]');
  await run("run workflow choose with reports");
  assert.deepEqual(actions, [{ action: "click", x: 100, y: 40 }]);
  assert.equal(snapshots.length, 0);
});

test("a matching name in a replacement window cannot satisfy a checked click", async (t) => {
  const { run, actions, guard } = setup(t);
  const other = button(100);
  other.target.window = "second";
  const snapshots = [[button(80)], [other]];
  guard.map = async () => snapshots.shift();
  await run('save workflow select ["expect Reports","click Reports"]');
  await assert.rejects(run("run workflow select"), /window changed/);
  assert.equal(actions.length, 0);
});

test("a later condition cannot rebind the window selected by the first", async (t) => {
  const { run, actions, guard } = setup(t);
  const other = button(100);
  other.target.window = "replacement";
  const operations = [];
  guard.access.run = async (method, target) => {
    operations.push([method, target.window]);
    return true;
  };
  for (const condition of ["wait for Reports", "expect Reports"]) {
    const snapshots = [[button(80)], [other], [other]];
    guard.map = async () => snapshots.shift();
    await run(
      'save workflow select ["expect Reports","' +
        condition +
        '","click Reports"]',
    );
    await assert.rejects(run("run workflow select"), /window changed/);
    assert.deepEqual(operations.splice(0), [["matches", "main"]]);
    assert.deepEqual(actions, []);
    await run("delete workflow select");
  }
});

test("duplicate, overlapping, missing and stale targets stop the replay", async (t) => {
  const { run, actions, guard } = setup(t);
  await run('save workflow choose ["click Reports","next tab"]');
  for (const rows of [
    [],
    [button(50), button(90)],
    [button(50), { ...button(50), name: "Other" }],
  ]) {
    guard.map = async () => rows;
    await assert.rejects(run("run workflow choose"), /one matching control/);
  }
  guard.map = async () => [button(50)];
  guard.access.run = async () => false;
  await assert.rejects(run("run workflow choose"), /target changed/);
  assert.equal(actions.length, 0);
});

test("named workflow steps never infer uniqueness from a partial scan", async (t) => {
  const { run, options, actions } = setup(t);
  const controls = Array.from({ length: 130 }, (_, i) => ({
    id: String(i),
    role: "button",
    name: i === 129 ? "Save" : "Item " + i,
    x: (i % 20) * 50,
    y: Math.floor(i / 20) * 50,
    width: 40,
    height: 40,
  }));
  let truncated = true;
  const scans = [];
  options.guard = new Guard({
    access: {
      close() {},
      async run(method, request) {
        if (method === "matches") return true;
        assert.equal(method, "snapshot");
        scans.push(request.named);
        return {
          window: "main",
          controls: truncated ? controls.slice(0, 64) : controls,
          truncated,
        };
      },
    },
    bounds: () => ({ x: 0, y: 0, width: 1000, height: 1000 }),
    read: async () => "sample",
  });
  await run('save workflow choose ["expect Save","click Save"]');
  await run('save workflow direct ["click Save"]');
  controls[0].name = "Save";
  await assert.rejects(run("run workflow choose"), /one matching control/);
  await assert.rejects(run("run workflow direct"), /one matching control/);
  truncated = false;
  await assert.rejects(run("run workflow choose"), /one matching control/);
  assert.deepEqual(actions, []);
  controls[0].name = "Close";
  await run("run workflow choose");
  assert.deepEqual(actions, [{ action: "click", x: 470, y: 320 }]);
  assert.deepEqual(scans, [true, true, true, true, true]);
});

test("a stopped workflow cannot resume when its pending observation resolves", async (t) => {
  const { run, guard, controller, actions } = setup(t);
  await run('save workflow inspect ["click Reports","new tab"]');
  const pending = Promise.withResolvers();
  const started = Promise.withResolvers();
  guard.map = () => {
    started.resolve();
    return pending.promise;
  };
  const result = run("run workflow inspect");
  await started.promise;
  controller.abort();
  pending.resolve([button(20)]);
  await assert.rejects(result, { name: "AbortError" });
  assert.equal(actions.length, 0);
});

test("takeover during a pause or control lookup prevents later steps", async (t) => {
  for (const step of ["wait", "wait for Reports", "expect Reports"]) {
    const { run, actions, guard } = setup(t, async () => {
      throw Error("Paused · You took control");
    });
    guard.map = async () => [button(100)];
    await run('save workflow guarded ["' + step + '","scroll down"]');
    await assert.rejects(run("run workflow guarded"), /You took control/);
    assert.deepEqual(actions, []);
  }
});

test("a failed check or unverified action skips remaining inputs", async (t) => {
  const { run, guard, actions, options } = setup(t);
  await run('save workflow inspect ["expect Reports","next tab","zoom in"]');
  await assert.rejects(run("run workflow inspect"), /matching control/);
  assert.equal(actions.length, 0);
  guard.map = async () => [button(20)];
  const execute = options.run;
  options.run = (steps, resolve) => {
    return execute(steps, async (...args) => {
      const action = await resolve(...args);
      if (action) guard.unverified = true;
      return action;
    });
  };
  assert.match(await run("run workflow inspect"), /paused/);
  assert.deepEqual(actions, [{ action: "press", text: "ctrl+tab" }]);
});

test("locally transcribed workflows stay out of provider requests and history", async (t) => {
  const { run, actions } = setup(t);
  await run('save workflow sample ["type {{value}}"]');
  for (const Client of [ChatCompletions, LocalVision]) {
    const results = [];
    const client = new Client(
      null,
      {
        status() {},
        arm() {},
        cancel() {},
        frame: assert.fail,
        error: assert.fail,
        workflow: (text) =>
          isWorkflow(text)
            ? run(text, true).catch((e) => e.message)
            : undefined,
        done: (text) => results.push(text),
      },
      assert.fail,
    );
    for (const text of [
      "Hey Opensky, please list workflows.",
      "Could you run workflow sample with Apples?",
      "Hey, Open Sky, can you please run workflow sample with My  File?",
      "Please run workflow missing with private input.",
      "Opensky, please delete workflow sample.",
      "Hey Opensky, could you save workflow test []?",
    ]) {
      client.speech.recognize = client.speech.transcript = async () => text;
      await client.ask(null, "audio");
    }
    assert.deepEqual(results, [
      "sample",
      "Workflow complete",
      "Workflow complete",
      "Workflow not found.",
      "Type changes to saved workflows in the bar.",
      "Type changes to saved workflows in the bar.",
    ]);
    assert.deepEqual(actions.splice(0), [
      { action: "type", text: "Apples" },
      { action: "type", text: "My  File" },
    ]);
    assert.deepEqual(client.history, []);
    client.close();
  }
});
