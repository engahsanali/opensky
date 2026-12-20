const test = require("node:test");
const assert = require("node:assert/strict");
const { setImmediate: tick } = require("node:timers/promises");
const { OpenRouterText } = require("../app/openrouter");
const { saveConfig, reviewLevel, askLess } = require("../app/providers");

test("model and profile changes retain the selected approval level", () => {
  const prefs = { provider: "chatgpt", model: "one", preferences: "" };
  assert.equal(reviewLevel({}), "never");
  const chosen = saveConfig({}, { ...prefs, reviewMode: "all" }, {}, {});
  assert.equal(askLess(chosen).reviewMode, "all");
  for (const reviewMode of ["never", "all", "matters"]) {
    const first = saveConfig({ reviewMode }, prefs, {}, {});
    const second = saveConfig(first, { ...prefs, model: "two" }, {}, {});
    assert.equal(second.reviewMode, reviewMode);
    assert.equal(
      saveConfig(second, { ...prefs, model: "two", profile: "fast" }, {}, {})
        .reviewMode,
      reviewMode,
    );
  }
});

function desktop(replies, profile = "balanced") {
  const calls = [],
    actions = [];
  const client = new OpenRouterText(
    null,
    {
      singleDecoder: true,
      language: "auto",
      profile,
      model: "openai/gpt-6.1-terra",
      arm() {},
      cancel() {},
      partial() {},
      done() {},
      status() {},
      missed() {},
      error: assert.fail,
      act: async (steps) => {
        actions.push(...steps);
      },
      frame: assert.fail,
    },
    async (_, { body }) => {
      calls.push(body.get("language"));
      assert.equal(
        body.get("response_format"),
        body.get("language") === "auto" ? "verbose_json" : "json",
      );
      return Response.json(replies.shift());
    },
  );
  const push = (n, loud = false) => {
    for (let i = 0; i < n; i++) client.audio(Buffer.alloc(640, loud ? 20 : 0));
  };
  return { calls, actions, push, client };
}
test("desktop Whisper decodes once per pause, reuses language briefly and detects Urdu", async () => {
  const en = { text: "Scroll down", language: "english" };
  const ur = {
    ...en,
    detected_language: "urdu",
    detected_language_probability: 0.95,
  };
  const { push, calls, actions } = desktop([en, en, en, ur, ur]);
  for (let i = 0; i < 5; i++) {
    push(80, true);
    await tick();
    assert.equal(calls.length, i);
    push(12);
    assert.equal(calls.length, i);
    push(1);
    await tick();
    assert.equal(actions.length, i + 1);
  }
  assert.deepEqual(calls, ["auto", "en", "en", "auto", "ur"]);
});
test("desktop silence and uncertain results clear the hint without a duplicate decode", async () => {
  const en = { text: "Scroll down", language: "en" };
  const { push, calls } = desktop([
    en,
    { ...en, text: "" },
    { ...en, segments: [{ avg_logprob: -2 }] },
    en,
  ]);
  for (let i = 0; i < 4; i++) {
    push(15, true);
    push(60);
    await tick();
  }
  assert.deepEqual(calls, ["auto", "en", "auto", "auto"]);
});

test("fast starts decoding at 220 ms but resumed speech cancels the candidate", async () => {
  const en = { text: "Scroll down", language: "en" };
  const { push, calls, actions } = desktop([en, en], "fast");
  push(15, true);
  push(11);
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(actions.length, 0);
  push(10, true);
  push(20);
  push(10, true);
  push(59);
  await tick();
  assert.equal(actions.length, 0);
  assert.equal(calls.length, 1);
  push(1);
  await tick();
  assert.equal(actions.length, 1);
  assert.equal(calls.length, 2);
});
test("uncertain detection and unknown language names never pin a language", async () => {
  const en = { text: "Scroll down", language: "english" };
  const { push, calls } = desktop([
    { ...en, detected_language_probability: 0.3 },
    { ...en, language: "unknown" },
    en,
  ]);
  for (let i = 0; i < 3; i++) {
    push(20, true);
    push(60);
    await tick();
  }
  assert.deepEqual(calls, ["auto", "auto", "auto"]);
});
test("simple streamed OpenRouter follow-ups stay low and replace the previous frame", async () => {
  for (const profile of ["balanced", "fast"]) {
    const { client } = desktop([], profile);
    const requests = [];
    client.preferences = "";
    client.frame = async () =>
      "data:image/jpeg;base64," + (requests.length ? "Qg==" : "QQ==");
    client.request = async (_, options) => {
      requests.push(JSON.parse(options.body));
      const message =
        requests.length === 1
          ? {
              role: "assistant",
              tool_calls: [
                {
                  id: "first",
                  type: "function",
                  function: {
                    name: "desktop",
                    arguments: JSON.stringify({
                      steps: [{ action: "scroll", dy: 90 }],
                    }),
                  },
                },
              ],
            }
          : { role: "assistant", content: "Done" };
      return Response.json({
        choices: [
          {
            finish_reason: message.tool_calls ? "tool_calls" : "stop",
            message,
          },
        ],
      });
    };
    await client.ask("Look at the screen");
    assert.equal(requests.length, 2);
    for (const request of requests) {
      assert.equal(request.stream, true);
      assert.equal(request.reasoning.effort, "low");
      assert.equal(
        request.messages
          .flatMap((m) => m.content)
          .filter((c) => c?.type === "image_url").length,
        1,
      );
    }
  }
});
