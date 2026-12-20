const ChatCompletions = require("./chat-completions");
const { complete } = require("./complete");
const { ready, useWhisper } = require("./local-services");
const {
  normalizeBaseUrl,
  chatCompletionsPath,
  isLoopback,
} = require("./gateway-url");
const { profileFor } = require("./local-profile");
const { validModel, hasCapability } = require("./providers");

const base = "https://ai-gateway.vercel.sh/v1";
async function gatewayModels(request = fetch) {
  const response = await request(base + "/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("Vercel AI Gateway model list unavailable.");
  const { data } = await response.json();
  return data
    .filter(
      (m) =>
        validModel("vercel", m?.id) &&
        m.type === "language" &&
        hasCapability(m.modalities?.input, "image") &&
        hasCapability(m.modalities?.output, "text") &&
        (m.supported_parameters == null
          ? hasCapability(m.tags, "tool-use")
          : hasCapability(m.supported_parameters, "tools")) &&
        !/(?:-|:|\/)batch$/.test(m.id),
    )
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

class WhisperGateway extends ChatCompletions {
  static rate = 16000;

  constructor(...args) {
    super(...args);
    useWhisper(this, (text) => complete(text, this.shortcuts, this.language));
  }
  voiceReady() {
    return ready("whisper", this.request);
  }
}
class Vercel extends WhisperGateway {
  static stream = true;
  static label = "Vercel AI Gateway";
  static endpoint = base + "/chat/completions";
}

class CustomGateway extends WhisperGateway {
  static label = "Custom gateway";

  constructor(key, options, request) {
    super(key, options, request);
    const root = normalizeBaseUrl(options.baseUrl);
    this.endpoint = root + chatCompletionsPath(root);
    const preset = profileFor(this.model, this.profile);
    // A keyed, unrecognized loopback gateway may be a proxy for a hosted
    // model. Keep its provider protocol and live draft previews intact.
    if (preset || (!key && isLoopback(new URL(root).hostname))) {
      this.localCompletion = true;
      this.options = () => preset?.options ?? { stream: true };
    }
  }
}

module.exports = { Vercel, CustomGateway, WhisperGateway, gatewayModels };
