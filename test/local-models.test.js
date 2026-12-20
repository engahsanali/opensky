const test = require("node:test");
const assert = require("node:assert/strict");
const { CustomGateway } = require("../app/vercel");
const LocalVision = require("../app/local-vision");
const { inspectServer, discoverServers } = require("../app/connections");
const { saveConfig } = require("../app/providers");
const { remember, metadata } = require("../app/coordinates");
const { profileFor, parseReply } = require("../app/local-profile");

const model = "muse-glimmer-1.5:30b";
const baseUrl = "http://127.0.0.1:8000/v1";
const stream = (...choices) =>
  new Response(
    choices
      .map((choice) => `data: ${JSON.stringify({ choices: [choice] })}\n\n`)
      .join(""),
    { headers: { "Content-Type": "text/event-stream" } },
  );
const answer = (content) =>
  stream({ delta: { content }, finish_reason: "stop" });
const tool = (args) =>
  stream(
    { delta: { content: "<thi", reasoning_content: "hidden" } },
    {
      delta: {
        content: "nk>private</think>",
        tool_calls: [
          {
            id: "first",
            function: { name: "desktop", arguments: "```json\n" },
          },
        ],
      },
    },
    {
      delta: { tool_calls: [{ function: { arguments: args + "\n```" } }] },
      finish_reason: "tool_calls",
    },
  );

test("local profiles recognize vision families and map speed to reasoning effort", () => {
  for (const id of [
    model,
    "muse-glimmer",
    "meta/Muse-Glimmer-1.5",
    "muse-glimmer:30b",
    "muse-glimmer-1.0",
  ]) {
    for (const [mode, effort] of Object.entries({
      fast: "low",
      balanced: "medium",
      accurate: "high",
    })) {
      const p = profileFor(id, mode);
      assert.ok(
        p.vision && p.tools && p.options.stream && p.options.max_tokens >= 8192,
      );
      assert.equal(p.options.reasoning_effort, effort);
      assert.equal(p.maxSide, 1024);
    }
  }
  for (const id of [
    "Qwen/Qwen3-VL-8B-Instruct",
    "gemma3:4b",
    "google/gemma-4-12B",
  ])
    assert.ok(profileFor(id).vision);
  for (const id of [
    "fake-muse-glimmer",
    "gemma3:1b",
    "gemma-2",
    "qwen3",
    "muse-glimmer:cloud",
  ])
    assert.equal(profileFor(id), null);
});

test("only a whole plan is decoded; pixel space requires the actual bound image", () => {
  const geo = { imageWidth: 1024, imageHeight: 576 };
  const steps = [{ action: "click", x: 512, y: 144 }];
  const text = JSON.stringify({ coordinate_space: "pixels", steps });
  assert.deepEqual(
    parseReply("<think>ignore</think>\n```json\n" + text + "\n```", geo).steps,
    [{ action: "click", x: 500, y: 250 }],
  );
  assert.deepEqual(parseReply(JSON.stringify({ steps }), geo).steps, steps);
  assert.throws(() => parseReply(text));
  for (const bad of [
    "here: " + text,
    text + text,
    "<think>" + text,
    text.replace("512", "1024"),
    text.replace("pixels", "points"),
    '{"steps":[{"action":"click"}]}',
    '{"answer":"ok","steps":[{"action":"click","x":5,"y":3}]}',
  ])
    assert.throws(() => parseReply(bad, geo));
});

test("keyless discovery checks only fixed loopback model lists concurrently and ignores failures", async () => {
  const requests = [];
  const found = await discoverServers(async (url, init) => {
    requests.push([url, init]);
    await Promise.resolve();
    if (url.includes(":1234/")) throw Error("offline");
    if (url.includes(":11434/"))
      return Response.json({ data: [{ id: "muse-glimmer:cloud" }] });
    return Response.json({ data: [{ id: model }] });
  });
  assert.deepEqual(requests.map(([u]) => new URL(u).port).sort(), [
    "11434",
    "1234",
    "30000",
    "8000",
    "8080",
  ]);
  for (const [url, init] of requests) {
    assert.match(url, /^http:\/\/127\.0\.0\.1:\d+\/v1\/models$/);
    assert.equal(init.redirect, "error");
    assert.ok(init.signal && !init.body && !init.headers.Authorization);
  }
  assert.deepEqual(found.map((r) => new URL(r.root).port).sort(), [
    "30000",
    "8000",
    "8080",
  ]);
});

test("loopback inspection prioritizes presets and never probes advertised cloud models", async () => {
  const checked = [];
  const ids = [
    "muse-glimmer:cloud",
    "vision1",
    "vision2",
    "vision3",
    "vision4",
    model,
  ];
  const result = await inspectServer(baseUrl, "", async (_, init) => {
    if (!init.body) return Response.json({ data: ids.map((id) => ({ id })) });
    checked.push(JSON.parse(init.body).model);
    return Response.json({ choices: [{ message: { content: "red blue" } }] });
  });
  assert.deepEqual(checked, [model, "vision1", "vision2", "vision3"]);
  assert.ok(!result.models.some(({ id }) => id.includes(":cloud")));
});

test("vision check ignores hidden colors and uses streaming for Muse", async () => {
  for (const [reply, sees] of [
    ["<think>red blue</think>green", false],
    ["<think>secret</think>Red blue", true],
  ]) {
    const calls = [];
    const server = await inspectServer(baseUrl, "", async (url, init) => {
      if (!init.body) return Response.json({ data: [{ id: model }] });
      calls.push(JSON.parse(init.body));
      return answer(reply);
    });
    assert.equal(calls[0].stream, true);
    assert.equal(server.models[0].sees, sees);
  }
});

async function ask(responses) {
  const events = [],
    calls = [];
  const image = "data:image/jpeg;base64,AAAA";
  remember(
    image,
    metadata({
      x: 0,
      y: 0,
      width: 2048,
      height: 1152,
      imageWidth: 1024,
      imageHeight: 576,
    }),
  );
  const client = new CustomGateway(
    "",
    {
      baseUrl,
      model,
      profile: "fast",
      preferences: "",
      arm() {},
      status: (s) => events.push(s),
      frame: async () => image,
      act: async (steps) => {
        events.push(steps);
      },
      done: (s) => events.push(s),
      error: (error) => events.push({ error }),
    },
    async (url, init) => {
      calls.push({ url, headers: init.headers, ...JSON.parse(init.body) });
      return responses.shift();
    },
  );
  await client.ask("Click the visible button");
  return { events, calls };
}

test("keyless Muse stream strips split thoughts and runs only the finished native call", async () => {
  const { events, calls } = await ask([
    tool(
      '{"coordinate_space":"pixels","steps":[{"action":"click","x":512,"y":144}]}',
    ),
    answer("<think>private</think>Done"),
  ]);
  assert.deepEqual(events.filter(Array.isArray), [
    [{ action: "click", x: 500, y: 250 }],
  ]);
  assert.equal(events.at(-1), "Done");
  assert.doesNotMatch(JSON.stringify([events, calls]), /hidden|private|<thi/);
  for (const call of calls) {
    assert.equal(call.url, baseUrl + "/chat/completions");
    assert.equal(call.headers.Authorization, undefined);
    assert.equal(call.stream, true);
    assert.equal(call.reasoning_effort, "low");
  }
});

test("unsupported effort retries only the request, never input or a failed stream", async () => {
  const { calls, events } = await ask([
    new Response("unsupported parameter reasoning_effort", { status: 422 }),
    answer("OK"),
  ]);
  assert.equal(events.at(-1), "OK");
  assert.equal(calls.length, 2);
  assert.equal(calls[1].reasoning_effort, undefined);
  assert.equal(calls[1].stream, true);
  for (const reply of [
    tool('{"steps":[{"action":"scroll","dy":10},{"action":"click"}]}'),
    stream({ delta: { content: "<think>private" } }),
    new Response("invalid model", { status: 400 }),
    answer('{"steps":[{"action":"click","x":1,"y":1}]}'),
  ]) {
    const run = await ask([reply]);
    assert.equal(run.calls.length, 1);
    assert.ok(!run.events.some(Array.isArray));
    assert.doesNotMatch(JSON.stringify(run.events), /private/);
  }
});

test("legacy Ollama verifies Muse locally before sending streamed image requests", async () => {
  for (const remote of [false, true]) {
    const requests = [],
      events = [];
    const client = new LocalVision(
      null,
      {
        provider: "ollama",
        model,
        preferences: "",
        arm() {},
        status() {},
        frame: async () => "data:image/jpeg;base64,YWJj",
        done: (s) => events.push(s),
        error: (s) => events.push(s),
      },
      async (url, init) => {
        requests.push({ url, body: JSON.parse(init.body) });
        if (url.endsWith("/api/show"))
          return Response.json({
            capabilities: ["vision"],
            remote_host: remote ? "remote" : "",
          });
        return answer('<think>secret</think>```json\n{"answer":"OK"}\n```');
      },
    );
    await client.ask("Describe the visible button");
    assert.equal(requests.length, remote ? 1 : 2);
    if (remote) assert.match(events[0], /cloud/);
    else {
      assert.match(requests[1].url, /11434\/v1\/chat\/completions$/);
      assert.equal(requests[1].body.stream, true);
      assert.equal(
        requests[1].body.messages.at(-1).content[0].type,
        "image_url",
      );
      assert.deepEqual(events, ["OK"]);
    }
  }
});

test("ChatGPT, keyless local and OpenRouter switches preserve review, voice and profile", () => {
  let config = {
    reviewMode: "never",
    profile: "accurate",
    localVoice: true,
    language: "en",
  };
  for (const [provider, id] of [
    ["chatgpt", "gpt-6.3-astra"],
    ["custom", model],
    ["openrouter", "openai/gpt-6.1-terra"],
    ["chatgpt", "gpt-6.3-astra"],
  ]) {
    config = saveConfig(
      config,
      { provider, model: id, baseUrl, preferences: "" },
      {},
      { OPENROUTER_API_KEY: "synthetic" },
    );
    assert.equal(config.reviewMode, "never");
    assert.equal(config.profile, "accurate");
    assert.equal(config.localVoice, true);
    assert.equal(config.language, "en");
    assert.equal(config.customSecret, undefined);
  }
  assert.equal(config.models.custom, model);
});
