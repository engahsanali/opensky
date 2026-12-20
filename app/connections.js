const { serviceName } = require("./ai");
const { wholeMessage } = require("./chat-stream");
const { completion, profileFor, localMessage } = require("./local-profile");
const {
  normalizeBaseUrl,
  chatCompletionsPath,
  isLoopback,
} = require("./gateway-url");

// Prove that a key works before replacing the connection someone already has.
// These reads cost nothing and carry no voice, screen or request.
const checks = {
  openai: (model) => ["https://api.openai.com/v1/models/" + model],
  gemini: (model) => [
    "https://generativelanguage.googleapis.com/v1beta/models/" + model,
    "x-goog-api-key",
  ],
  openrouter: () => ["https://openrouter.ai/api/v1/key"],
  vercel: () => ["https://ai-gateway.vercel.sh/v1/credits"],
  deepseek: () => ["https://api.deepseek.com/models"],
};
checks.api = checks.openai;
checks.google = checks.gemini;
checks.routerlive = checks.openrouter;

class Refused extends Error {
  constructor(text, values) {
    super(text.replace(/\{(\w+)\}/g, (match, name) => values?.[name] ?? match));
    Object.assign(this, { text, values });
  }
}
class Unusable extends Error {}
async function checkKey(id, model, key, request = fetch) {
  const service = serviceName(id);
  const values = { service };
  // TrustedRouter lists its models to anyone, so only a real request can tell.
  const [url, header] = checks[id]?.(encodeURIComponent(model)) || [
    "https://api.trustedrouter.com/v1/chat/completions",
  ];
  const init = checks[id]
    ? {}
    : {
        method: "POST",
        body: JSON.stringify({
          model,
          max_tokens: 1,
          messages: [{ role: "user", content: "Hi" }],
        }),
      };
  const response = await request(url, {
    ...init,
    headers: {
      ...(header ? { [header]: key } : { Authorization: "Bearer " + key }),
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  }).catch(() => {
    throw new Refused(
      "Couldn’t reach {service}. Check your internet connection, then try again.",
      values,
    );
  });
  response.body?.cancel().catch(() => {});
  const { status } = response;
  if (status === 401 || status === 403 || (header && status === 400))
    throw new Refused(
      "{service} didn’t accept this key. Copy the whole key and try again.",
      values,
    );
  if (status === 404)
    throw new Refused(
      "This key can’t use that model. Choose another one.",
      values,
    );
  if (status === 402 || status === 429)
    throw new Refused(
      "{service} accepted the key, but the account is out of credit or over its limit.",
      values,
    );
  if (status >= 500)
    throw new Refused("{service} isn’t answering. Try again soon.", values);
  if (!(status >= 200 && status < 300))
    throw new Refused(
      "{service} didn’t accept the request. Check your access or try again.",
      values,
    );
}

// Red on the left, blue on the right. Only a model that sees can say so.
const testPicture =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAgCAIAAAAt/+nTAAAAO0lEQVR42u3PMQ0AAAgDMKRMCv5VIAUNHHxNaqA1yav0vCoBAQEBAQEBAQEBAQEBAQEBAQEBAQEBgasFzfqAiJsnL68AAAAASUVORK5CYII=";
const likelySighted = (id) =>
  /muse[-_]glimmer|vl|vision|llava|gemma|pixtral|mini-?cpm|gpt-|claude|gemini|moondream|internvl|glm.*v|llama-?4|qwen3\.5|omni/i.test(
    id,
  );
const unlikely = (id) =>
  /embed|whisper|tts|rerank|moderation|dall-e|speech|guard/i.test(id);

const modelId = /^[^\p{Cc}]{1,256}$/u;
const cloudModel = /(?:^|[-:/.])cloud(?:$|[-:/.])/i;

async function serverRequest(root, path, key, request, data, ms = 8000) {
  const init = {
    ...(data ? { method: "POST" } : {}),
    headers: {
      ...(key ? { Authorization: "Bearer " + key } : {}),
      ...(data ? { "Content-Type": "application/json" } : {}),
    },
    redirect: "error",
    signal: AbortSignal.timeout(ms),
  };
  const response = data
    ? await completion(request, root + path, init, data)
    : await request(root + path, init);
  if (response.status === 401 || response.status === 403)
    throw new Refused(
      "This server needs a key, or didn’t accept the one you entered.",
    );
  if (!response.ok)
    throw Object.assign(Error("The server returned " + response.status), {
      status: response.status,
    });
  if (data?.stream) {
    const message = await localMessage(response, init.signal).catch(() => {
      throw new Unusable();
    });
    return { choices: [{ message }] };
  }
  return response.json().catch(() => {
    throw new Unusable();
  });
}
// Discovery is user-initiated. Probe only model lists on fixed loopback
// ports, never a saved address, credentials, or the user's screen.
async function discoverServers(request = fetch) {
  const runtimes = [
    [11434, "Ollama"],
    [1234, "LM Studio"],
    [8080, "llama.cpp"],
    [8000, "Muse Inference / vLLM"],
    [30000, "SGLang"],
  ];
  const found = await Promise.all(
    runtimes.map(async ([port, title]) => {
      const root = `http://127.0.0.1:${port}/v1`;
      const list = await serverRequest(
        root,
        "/models",
        "",
        request,
        null,
        1200,
      ).catch(() => null);
      if (
        Array.isArray(list?.data) &&
        list.data.some(
          (m) =>
            typeof m?.id === "string" &&
            modelId.test(m.id.trim()) &&
            !unlikely(m.id) &&
            !cloudModel.test(m.id),
        )
      )
        return { root, title };
    }),
  );
  return found.filter(Boolean);
}
async function look(root, model, key, request) {
  const preset = profileFor(model, "fast");
  const ask = (limit) =>
    serverRequest(
      root,
      chatCompletionsPath(root),
      key,
      request,
      {
        model,
        ...limit,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "This picture has two colors side by side. Name the color on the left, then the color on the right. Answer with two words.",
              },
              { type: "image_url", image_url: { url: testPicture } },
            ],
          },
        ],
      },
      preset ? 300000 : 60000,
    );
  if (preset)
    return /red\b[\s\S]*\bblue/i.test(answer(await ask(preset.options)));
  // Newer OpenAI and Azure models refuse this way of limiting a reply.
  let limited = true;
  let reply = await ask({ max_tokens: 300 }).catch((error) => {
    if (error.status !== 400) throw error;
    limited = false;
    return ask();
  });
  // A model that thinks before it answers may need more room than that.
  if (limited && reply?.choices?.[0]?.finish_reason === "length")
    reply = await ask({ max_tokens: 4000 });
  const text = answer(reply);
  return /red\b[\s\S]*\bblue/i.test(text);
}
// The same rules as for a real request. Anything else would fail later, after
// replacing a connection that worked.
function answer(reply) {
  let message;
  try {
    message = wholeMessage(reply);
  } catch {}
  const text = message?.content;
  if (typeof text !== "string" || !text.trim() || message.tool_calls?.length)
    throw new Unusable();
  return text;
}
async function sees(root, model, key, request) {
  try {
    return await look(root, model, key, request);
  } catch (error) {
    if (error instanceof Refused) throw error;
    return false;
  }
}
// Find out what a server has and which models can see. Sends only a tiny test
// picture, one model at a time, since loading one can fill the memory.
// Azure lists its base models, not the names people gave their own copies, so
// a typed name is tested by itself.
async function inspectServer(address, key, request = fetch, name = "") {
  const root = normalizeBaseUrl(address);
  const open = root.startsWith("http:") && !isLoopback(new URL(root).hostname);
  if (name) {
    if (typeof name !== "string" || !modelId.test(name.trim()))
      throw new Refused("That model name can’t be used.");
    const id = name.trim();
    try {
      const passed = await look(root, id, key, request);
      return {
        root,
        open,
        models: [{ id, sees: passed || null, named: true }],
      };
    } catch (error) {
      if (error instanceof Refused) throw error;
      throw new Refused(
        error instanceof Unusable
          ? "“{name}” didn’t give a usable answer. Check the name, or try another model."
          : error.status
            ? "The server didn’t accept “{name}”. Check the name."
            : "No answer from this address.",
        { name: id },
      );
    }
  }
  const listPath = chatCompletionsPath(root).replace(
    "/chat/completions",
    "/models",
  );
  const list = await serverRequest(root, listPath, key, request).catch(
    (error) => {
      if (error instanceof Refused) throw error;
      if ([404, 405, 501].includes(error.status)) return {};
      throw new Refused("No answer from this address.");
    },
  );
  const local = isLoopback(new URL(root).hostname);
  const listed = (Array.isArray(list?.data) ? list.data : [])
    .map((m) => m?.id)
    .filter((id) => typeof id === "string" && modelId.test(id))
    .filter((id) => !unlikely(id) && !(local && cloudModel.test(id)));
  const ids = [...new Set(listed)];
  if (!ids.length)
    throw new Refused(
      "This server didn’t list any models. Load one, or type its name.",
    );
  const priority = (id) => (profileFor(id) ? 2 : Number(likelySighted(id)));
  ids.sort((a, b) => priority(b) - priority(a));
  // A hosted catalogue can have hundreds. Test a few and leave the rest open.
  const test = ids.slice(0, 4);
  const models = [];
  for (const id of test)
    models.push({ id, sees: await sees(root, id, key, request) });
  for (const id of ids.slice(4, 200)) models.push({ id, sees: null });
  models.sort(
    (a, b) =>
      Number(b.sees ?? 0.5) - Number(a.sees ?? 0.5) || a.id.localeCompare(b.id),
  );
  return { root, models, open };
}
module.exports = {
  checkKey,
  inspectServer,
  discoverServers,
  Refused,
  testPicture,
};
