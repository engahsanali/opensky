const test = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const fs = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { setImmediate: tick } = require("node:timers/promises");
const { WhisperServer, model } = require("../app/whisper");
const { transcribe, usePackagedWhisper } = require("../app/local-services");
const { turnLog } = require("../app/telemetry");
const { SpeechFrames } = require("../app/capture-optimizer");
const { StepLedger, classify } = require("../app/step-ledger");
const { Speech } = require("../app/speech");
const { OpenRouterText } = require("../app/openrouter");
const { reviewLevel, saveConfig } = require("../app/providers");
function temporary(t) {
  const dir = fs.mkdtempSync(join(tmpdir(), "opensky-p5-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function fixture(t, failure) {
  const root = temporary(t),
    gpuDir = join(root, "gpu"),
    calls = [];
  fs.mkdirSync(gpuDir);
  if (failure !== "missing")
    fs.writeFileSync(join(gpuDir, "whisper-server.exe"), "");
  const server = new WhisperServer(root, {
    platform: "win32",
    gpuDir,
    timeout: 100,
    spawn(file, args, options) {
      const child = Object.assign(new EventEmitter(), {
        kill() {
          this.killed = true;
        },
      });
      calls.push({ file, args, options, child });
      if (options.cwd === gpuDir) {
        if (failure === "spawn") throw Error("spawn");
        if (failure === "exit") queueMicrotask(() => child.emit("exit", 1));
      }
      return child;
    },
    request: async (url) =>
      Response.json(
        url.endsWith("/health")
          ? {
              status:
                failure === "health" && calls.length === 1 ? "loading" : "ok",
            }
          : { text: "" },
      ),
  });
  t.after(() => server.close());
  return { server, calls, root, gpuDir };
}
for (const failure of ["", "missing", "spawn", "exit", "health"])
  test(
    "Windows Whisper " + (failure || "GPU preference and runtime crash"),
    async (t) => {
      const { server, calls, root, gpuDir } = fixture(t, failure);
      await server.start();
      if (!failure) {
        const { file, args, options, child } = calls[0];
        assert.equal(file, join(gpuDir, "whisper-server.exe"));
        assert.equal(options.cwd, gpuDir);
        assert.equal(args[args.indexOf("-m") + 1], join(root, model));
        assert.equal(server.backend, "gpu");
        child.emit("exit", 1);
        await server.start();
      }
      assert.equal(server.backend, "cpu");
      assert.equal(calls.length, failure === "missing" ? 1 : 2);
      assert.equal(calls.at(-1).file, join(root, "whisper-server.exe"));
      assert.equal(calls.at(-1).options.cwd, root);
    },
  );
const wav = "data:audio/wav;base64,AAAA";
test("failed GPU inference retries the same clip once on CPU", async (t) => {
  const { server, calls } = fixture(t);
  usePackagedWhisper(server);
  t.after(() => usePackagedWhisper(null));
  const result = await transcribe(
    wav,
    async () =>
      server.backend === "gpu"
        ? new Response(null, { status: 500 })
        : Response.json({ text: "Done" }),
    new AbortController().signal,
    "en",
  );
  assert.equal(result, "Done");
  assert.equal(server.backend, "cpu");
  assert.equal(calls.length, 2);
  assert.ok(calls[0].child.killed);
});
test("bounded private timing rows omit unrelated data and survive reopening", async (t) => {
  const dir = temporary(t);
  const file = join(dir, "telemetry", "turns.jsonl");
  let begin = turnLog(dir, 3);
  for (let i = 0; i < 7; i++) {
    if (i === 3) begin = turnLog(dir, 3);
    const trace = begin({
      model: "model-" + i,
      provider: "chatgpt",
      image: "private",
      key: "private",
    });
    for (const stage of [
      "speech_start",
      "whisper_start",
      "whisper_end",
      "speech_end",
      "frame_ready",
      "model_start",
      "first_tool_call",
      "first_input",
      "private",
    ])
      trace.mark(stage);
    trace.hit();
    trace.barge("resume");
    trace.step();
    trace.endpoint(400);
    await trace.finish("gpu");
  }
  const raw = fs.readFileSync(file, "utf8");
  assert.ok(!raw.includes("private"));
  const rows = raw.trim().split("\n").map(JSON.parse);
  assert.ok(rows.length <= 3);
  const last = rows.at(-1);
  assert.equal(last.model, "model-6");
  assert.equal(last.step_count, 1);
  assert.equal(last.whisper_backend, "gpu");
  assert.equal(last.adaptive_endpoint_ms, 400);
  assert.ok(
    last.speech_start <= last.first_input && last.first_input <= last.turn_end,
  );
  assert.throws(() => turnLog(__dirname));
});
test("speech frames require fresh matching pixels, age and foreground title", async () => {
  const cache = new SpeechFrames();
  let key = "1 editor",
    frame = "A",
    hits = 0;
  const read = async () => frame,
    window = () => key;
  const take = () =>
    cache.take(read, window, {
      hit() {
        hits++;
      },
    });
  await cache.sample(read, window);
  frame = "B";
  assert.equal(await take(), "B");
  await cache.sample(read, window);
  key = "1 browser";
  assert.equal(await take(), "B");
  await cache.sample(read, window);
  cache.latest.time -= 1000;
  await take();
  assert.equal(hits, 0);
  await cache.sample(read, window);
  await take();
  assert.equal(hits, 1);
});
test("cached English and Urdu re-detect on script change or weak confidence", async () => {
  const session = { remaining: 0 },
    calls = [];
  const replies = [
    { text: "Open", language: "en" },
    { text: "کھولو" },
    { text: "کھولو", language: "ur" },
    { text: "Open", detected_language_probability: 0.2 },
    { text: "Open", language: "en" },
  ];
  const request = async (_, opts) => {
    calls.push(opts.body.get("language"));
    return Response.json(replies.shift());
  };
  for (let i = 0; i < 3; i++)
    await transcribe(
      wav,
      request,
      new AbortController().signal,
      "auto",
      null,
      session,
    );
  assert.deepEqual(calls, ["auto", "en", "auto", "ur", "auto"]);
  assert.equal(session.language, "en");
});
function push(speech, n, loud = false) {
  for (let i = 0; i < n; i++)
    speech.push(Buffer.alloc(speech.rate / 25, loud ? 20 : 0));
}
test("400 ms for a complete instruction and no early endpoint for thinking pauses", async () => {
  for (const tail of [
    "",
    "and",
    "then",
    "or",
    "but",
    "to",
    "for",
    "with",
    "the",
    "a",
    "an",
    "in",
    "on",
    "at",
    "of",
    "um",
    "uh",
    "so",
    "because",
    "if",
  ]) {
    let ends = 0;
    const speech = new Speech(
      () => {},
      () => ends++,
    );
    speech.useLocalTranscription(
      async () => "Summarize the page" + (tail ? " " + tail + "," : ""),
    );
    speech.decodeAt = 11;
    push(speech, 20, true);
    push(speech, 19);
    await tick();
    assert.equal(ends, 0);
    push(speech, 1);
    assert.equal(ends, tail ? 0 : 1, tail);
    if (tail) {
      push(speech, 24);
      assert.equal(ends, 0, tail);
      push(speech, 1);
      assert.equal(ends, 1);
    }
  }
});
test("a resumed sentence discards the candidate before the adaptive boundary", async () => {
  let ends = 0;
  const speech = new Speech(
    () => {},
    () => ends++,
  );
  speech.useLocalTranscription(async () => "Summarize the page");
  speech.decodeAt = 11;
  push(speech, 20, true);
  push(speech, 19);
  await tick();
  push(speech, 6, true);
  push(speech, 44);
  assert.equal(ends, 0);
  push(speech, 1);
  assert.equal(ends, 1);
});
test("voice interruption holds input, ignores coughs, stops or redirects with checkpoint", async () => {
  for (const [text, expected] of [
    ["", "resume"],
    ["[cough]", "resume"],
    ["um uh", "resume"],
    ["stop", "stop"],
    ["never mind", "stop"],
    ["use the second row", "steer"],
  ]) {
    const ledger = new StepLedger();
    ledger.record({ action: "click", x: 12, y: 13 }, "pixels");
    let cancelled = 0,
      decision,
      prompt;
    const client = new OpenRouterText(
      null,
      {
        singleDecoder: true,
        language: "en",
        status() {},
        error: assert.fail,
        cancel() {
          cancelled++;
        },
        pauseTask() {
          ledger.pause();
          return true;
        },
        steer(outcome, words) {
          decision = outcome;
          if (outcome === "steer")
            prompt = ledger.resume("Select a row", words);
          if (outcome !== "resume") client.interrupt();
          ledger.release();
        },
      },
      async () => Response.json({ text }),
    );
    push(client.speech, 4, true);
    assert.equal(cancelled, 0);
    let passed = false;
    const input = ledger.wait().then(() => (passed = true));
    await tick();
    assert.equal(passed, false);
    push(client.speech, 45);
    await tick();
    assert.equal(decision, expected, text);
    await input;
    assert.equal(cancelled, expected === "resume" ? 0 : 1);
    if (prompt) {
      assert.match(prompt, /click/);
      assert.ok(prompt.includes(text));
    }
    client.close();
  }
  for (const word of ["abort", "cancel", "nevermind", "quit", "halt"])
    assert.equal(classify(word), "stop");
});
test("Carry on skips completed prefix once and bounds in-memory summaries", () => {
  const ledger = new StepLedger();
  const first = { action: "type", text: "private" },
    next = { action: "press", text: "enter" };
  ledger.record(first, "frame");
  const prompt = ledger.resume("fill form");
  assert.ok(!prompt.includes("private"));
  assert.deepEqual(ledger.remaining([first, next]), [next]);
  assert.deepEqual(ledger.remaining([first]), [first]);
  for (let i = 0; i < 60; i++) ledger.record(next, "frame");
  assert.equal(ledger.entries.length, 48);
  assert.equal(ledger.entries.at(-1).index, 61);
});
test("Never remains the default and persists across provider settings saves", () => {
  assert.equal(reviewLevel({}), "never");
  let config = { reviewMode: "never" };
  for (const model of ["one", "two"])
    config = saveConfig(
      config,
      { provider: "chatgpt", model, preferences: "", profile: "fast" },
      {},
      {},
    );
  assert.equal(JSON.parse(JSON.stringify(config)).reviewMode, "never");
});

test("Codex prefetch stays local and a cough preserves the active server turn", async (t) => {
  const { Subscription } = require("../app/codex");
  const calls = [];
  class Transport {
    account() {
      return true;
    }
    async request(method) {
      calls.push(method);
      if (method === "model/list")
        return { data: [{ model: "mock", inputModalities: ["image"] }] };
      if (method === "thread/start") return { thread: { id: "thread" } };
      if (method === "turn/start") return { turn: { id: "original" } };
    }
    close() {}
  }
  let samples = 0,
    paused = false;
  const client = new Subscription(
    null,
    {
      localVoice: true,
      singleDecoder: true,
      language: "en",
      frame: async () => "sample",
      arm() {},
      cancel() {},
      status() {},
      error: assert.fail,
      prefetch() {
        samples++;
      },
      pauseTask() {
        return (paused = !!client.current);
      },
      steer(outcome) {
        assert.equal(outcome, "resume");
        paused = false;
      },
      request: async () => Response.json({ text: "[cough]" }),
    },
    Transport,
  );
  t.after(() => client.close());
  await client.ask("Inspect the page");
  push(client.speech, 40, true);
  assert.equal(samples, 2);
  assert.equal(paused, true);
  push(client.speech, 45);
  await tick();
  assert.equal(paused, false);
  assert.equal(client.current.id, "original");
  assert.deepEqual(calls, ["model/list", "thread/start", "turn/start"]);
});
test("empty desktop transcript keeps the full pause", async () => {
  let ends = 0;
  const speech = new Speech(
    () => {},
    () => ends++,
  );
  speech.useLocalTranscription(async () => "");
  speech.decodeAt = 13;
  push(speech, 20, true);
  push(speech, 44);
  await tick();
  assert.equal(ends, 0);
  push(speech, 1);
  assert.equal(ends, 1);
});
