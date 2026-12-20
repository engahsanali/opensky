const { readMessage } = require("./chat-stream");

// A profile is a request preset, never evidence that this server can see a
// picture or that its output is safe to execute.
function profileFor(id, mode = "balanced") {
  if (typeof id !== "string" || /(?:^|[-:/.])cloud(?:$|[-:/.])/i.test(id))
    return null;
  const name = id.split("/").at(-1).toLowerCase();
  let family;
  if (/^muse[-_]glimmer(?:[-_: .]|$)/.test(name)) family = "muse";
  else if (/^qwen3[-_]vl(?:[-_: .]|$)/.test(name)) family = "qwen";
  else if (
    /^gemma-?[34](?:[-_: .]|$)/.test(name) &&
    !/[-:]1b\b|text-only/.test(name)
  )
    family = "gemma";
  else return null;
  const options = { stream: true, max_tokens: 8192 };
  if (family === "muse") {
    options.reasoning_effort =
      mode === "accurate" ? "high" : mode === "balanced" ? "medium" : "low";
    if (mode === "accurate") options.max_tokens = 16384;
  }
  return { family, vision: true, tools: true, maxSide: 1024, options };
}

// Only retry a rejected parameter before a completion starts. Never replay
// an interrupted generation, a tool result or any desktop input.
async function completion(request, url, init, payload) {
  const send = (body) => request(url, { ...init, body: JSON.stringify(body) });
  const response = await send(payload);
  if (payload.reasoning_effort && [400, 422].includes(response.status)) {
    const error = await response.text().catch(() => "");
    if (
      /\breasoning_effort\b/i.test(error) &&
      /unsupported|not supported|unknown|unrecognized|not permitted|extra_forbidden|unexpected/i.test(
        error,
      )
    ) {
      init.signal?.throwIfAborted();
      const { reasoning_effort, ...rest } = payload;
      return send(rest);
    }
  }
  return response;
}

function cleanReply(text) {
  if (typeof text !== "string") throw Error("Invalid local model response.");
  text = text.trim();
  while (/^<think>/i.test(text)) {
    const end = text.search(/<\/think>/i);
    if (end < 0 || /<think>/i.test(text.slice(7, end)))
      throw Error("Invalid local model response.");
    text = text.slice(end + 8).trimStart();
  }
  return text;
}
function unfence(text) {
  const clean = cleanReply(text);
  return /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(clean)?.[1] ?? clean;
}
async function localMessage(response, signal) {
  // Don't publish partial reasoning. A tag may straddle any two SSE events.
  const message = await readMessage(
    response,
    signal,
    undefined,
    "the local model",
    unfence,
  );
  if (!message) return;
  const { tool_calls, content } = message;
  const text = content == null ? null : cleanReply(content);
  if (text && /<\/?think>/i.test(text))
    throw Error("Invalid local model response.");
  return {
    role: "assistant",
    content: text,
    ...(tool_calls ? { tool_calls } : {}),
  };
}

// Never infer units from magnitude. Screen pixels and normalized points
// overlap for most images. Only the bound full screenshot supplies dimensions.
function parseReply(text, geometry) {
  const reply = JSON.parse(unfence(text));
  const invalid = () => {
    throw Error("Invalid local model response.");
  };
  if (
    !reply ||
    typeof reply !== "object" ||
    Array.isArray(reply) ||
    Object.keys(reply).some(
      (k) => !["steps", "answer", "coordinate_space"].includes(k),
    )
  )
    invalid();
  const { steps, answer, coordinate_space: space } = reply;
  if (
    (answer !== undefined && typeof answer !== "string") ||
    (steps !== undefined && !Array.isArray(steps)) ||
    (steps?.length && answer?.trim())
  )
    invalid();
  for (const step of steps ?? []) {
    if (!step || typeof step !== "object" || Array.isArray(step)) invalid();
    const unit =
      step.coordinate_space === undefined ? space : step.coordinate_space;
    if (
      (space !== undefined && unit !== space) ||
      ![undefined, "normalized", "pixels"].includes(unit)
    )
      invalid();
    delete step.coordinate_space;
    if (
      ["click", "double_click", "right_click"].includes(step.action) &&
      ![step.x, step.y].every(Number.isFinite)
    )
      invalid();
    if (step.action === "type" && (step.x != null || step.y != null)) invalid();
    if (unit !== "pixels") continue;
    for (const key of ["x", "y", "w", "h"]) {
      if (!Object.hasOwn(step, key)) continue;
      const size =
        key === "x" || key === "w"
          ? geometry?.imageWidth
          : geometry?.imageHeight;
      const n = step[key];
      if (
        !Number.isFinite(size) ||
        size <= 0 ||
        !Number.isFinite(n) ||
        n < 0 ||
        n > size ||
        (n === size && (key === "x" || key === "y"))
      )
        invalid();
      step[key] = (n * 1000) / size;
    }
  }
  return { answer: answer ?? "", steps: steps ?? [] };
}
module.exports = {
  profileFor,
  completion,
  localMessage,
  cleanReply,
  parseReply,
};
