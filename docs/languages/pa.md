[← ਭਾਸ਼ਾਵਾਂ](README.md) · ਪੰਜਾਬੀ · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਓਪਨ ਸੋਰਸ ਬਦਲ

**Opensky macOS, Windows ਅਤੇ Linux ਲਈ ਇੱਕ ਮੁਫ਼ਤ AI ਡੈਸਕਟਾਪ ਸਹਾਇਕ ਹੈ।** ਇਸ ਨੂੰ ਬੋਲ ਕੇ ਜਾਂ ਲਿਖ ਕੇ ਐਪਾਂ ਖੋਲ੍ਹਣ, ਵੱਖ-ਵੱਖ ਵਿੰਡੋਆਂ ਵਿੱਚ ਕਲਿੱਕ ਕਰਨ ਅਤੇ ਟਾਈਪ ਕਰਨ ਲਈ ਕਹੋ। Codex ਰਾਹੀਂ [ChatGPT](#connections) ਵਰਤੋ ਜਾਂ [Gemini Live](#connections) ਚੁਣੋ। ਇੰਟਰਨੈੱਟ ਤੋਂ ਬਿਨਾਂ ਕੰਮ ਕਰਨ ਲਈ [Ollama](#local) ਅਤੇ [Whisper](#local) ਵਰਤੋ।

**[ਡਾਊਨਲੋਡ](#download)** · [ਬੋਲ ਕੇ ਖ਼ਰੀਦਦਾਰੀ · 33 s](https://saadkamal.github.io/opensky/#demo) · [ਛੇਤੀ ਸ਼ੁਰੂ ਕਰੋ](#quick-start) · [Opensky ਅਤੇ OpenAI Skydive ਦੀ ਤੁਲਨਾ](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="ਬੋਲ ਕੇ ਖ਼ਰੀਦਦਾਰੀ · 33 s"></a>
</p>

**“ਕੀ ਤੁਸੀਂ ਮੈਨੂੰ ਰਿਵਿਊ ਦਿਖਾ ਸਕਦੇ ਹੋ?”** ਗੁਲਾਬੀ ਕੈਮਰੇ ਦੇ ਪੰਨੇ ਉੱਤੇ ਇੱਕੋ ਰਿਵਿਊ ਹੈ। Opensky ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਚਿੱਟੇ ਮਾਡਲ ਬਾਰੇ ਹੈ।

[ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ](#connections) · [ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਚਲਾਓ](#local) · [ਜਵਾਬ ਦੀ ਰਫ਼ਤਾਰ](#latency) · [ਖ਼ਰਚਾ](#costs) · [ਸਰੋਤ ਕੋਡ ਤੋਂ ਬਣਾਓ](#build-from-source)

<a id="download"></a>

## ਡਾਊਨਲੋਡ

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ਟ੍ਰੇ ਤੋਂ ਜਾਂ **Settings → More → Updates** ਵਿੱਚ ਅੱਪਡੇਟ ਲੱਭੋ। Opensky ਦਿਨ ਵਿੱਚ ਇੱਕ ਵਾਰ GitHub ਤੋਂ ਨਵੇਂ ਸੰਸਕਰਣ ਲਿਆਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬੰਦ ਕਰਨ ’ਤੇ ਇੰਸਟਾਲ ਕਰਦਾ ਹੈ। `tar.gz` ਨੂੰ ਖੁਦ ਅੱਪਡੇਟ ਕਰੋ।

| OS | ਡਾਊਨਲੋਡ | ਇੰਸਟਾਲ ਕਰੋ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG ਖੋਲ੍ਹ ਕੇ Opensky ਨੂੰ **Applications** ਫੋਲਡਰ ਵਿੱਚ ਖਿੱਚੋ। |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | ਇੰਸਟਾਲਰ ਚਲਾਓ। ZIP ਹੋਵੇ ਤਾਂ ਪੂਰਾ ਫੋਲਡਰ ਕੱਢ ਕੇ `Opensky.exe` ਚਲਾਓ। |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage ਲਈ `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [ਡੈਸਕਟਾਪ ਟੂਲ](../linux.md) ਇੰਸਟਾਲ ਕਰੋ, ਆਰਕਾਈਵ ਕੱਢੋ ਅਤੇ `./opensky` ਚਲਾਓ। |

Mac ਅਤੇ Windows ਦੇ ਡਾਊਨਲੋਡ ਡਿਜ਼ਿਟਲ ਤੌਰ ਉੱਤੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਹੋਏ ਹਨ। Apple ਨੇ Mac ਐਪ ਅਤੇ ਡਿਸਕ ਇਮੇਜ ਨੂੰ ਨੋਟਰੀ ਪ੍ਰਮਾਣਿਤ ਕੀਤਾ ਹੈ। Omarchy / Hyprland ਵਿੱਚ ਸਿਰਫ਼ ਇੱਕ ਡਿਸਪਲੇਅ ਚਾਲੂ ਰੱਖੋ। X11 ਵਿੱਚ `xdotool` ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## ਬੋਲ ਕੇ ਖ਼ਰੀਦਦਾਰੀ

ਮੈਂ Opensky ਨੂੰ JB Hi-Fi ਉੱਤੇ ਗੁਲਾਬੀ Instax Mini 13 ਲੱਭਣ, ਸਮੀਖਿਆਵਾਂ ਖੋਲ੍ਹਣ ਅਤੇ ਕੈਮਰਾ ਕਾਰਟ ਵਿੱਚ ਪਾਉਣ ਲਈ ਕਿਹਾ। ਕੰਮ ਖ਼ਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਰੁਕਿਆ। ਕੈਪਸ਼ਨ ਵਾਲਾ ਵੀਡੀਓ 33 ਸਕਿੰਟ ਦਾ ਹੈ। Linux ਉੱਤੇ ChatGPT ਅਤੇ GPT-6.3 Astra **Fast** ਨਾਲ ਕੰਮ ਨੂੰ 73 ਸਕਿੰਟ ਲੱਗੇ। ਮੈਂ ਵੀਡੀਓ ਵਿੱਚ ਉਡੀਕ ਘਟਾਈ ਅਤੇ ਬਣਾਵਟੀ ਆਵਾਜ਼ ਤੇ ਸੰਗੀਤ ਜੋੜਿਆ। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![ਬੋਲ ਕੇ ਖ਼ਰੀਦਦਾਰੀ](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![ਡੈਸਕਟਾਪ ਡੈਮੋ · 3 ਮਿੰਟ 40 ਸਕਿੰਟ · 2048 → LibreOffice → Excalidraw → ਵਾਲਪੇਪਰ](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[ਡੈਸਕਟਾਪ ਡੈਮੋ · 3 ਮਿੰਟ 40 ਸਕਿੰਟ · 2048 → LibreOffice → Excalidraw → ਵਾਲਪੇਪਰ](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## ਛੇਤੀ ਸ਼ੁਰੂ ਕਰੋ

1. Opensky ਖੋਲ੍ਹੋ ਅਤੇ ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰੋ। ਇਹ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਅਜ਼ਮਾਉਂਦਾ ਹੈ, AI ਚੁਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ ਅਤੇ ਲੋੜੀਂਦੀ ਇਜਾਜ਼ਤ ਮੰਗਦਾ ਹੈ।
2. ਖਾਤਾ ਨਹੀਂ ਹੈ? **Decide later** ਚੁਣੋ ਅਤੇ ਸੈੱਟਅੱਪ ਪੂਰਾ ਕਰੋ। ਫਿਰ ਬਾਰ ਵਿੱਚ `label ਸਤ ਸ੍ਰੀ ਅਕਾਲ` ਲਿਖੋ ਅਤੇ <kbd>Enter</kbd> ਦਬਾਓ। ਥੋੜ੍ਹੀ ਦੇਰ ਲਈ ਇੱਕ ਲੇਬਲ ਦਿਸੇਗਾ। [`open downloads`](../commands.md) ਤੁਹਾਡਾ ਡਾਊਨਲੋਡ ਫੋਲਡਰ ਖੋਲ੍ਹਦਾ ਹੈ।
3. ਕੁਝ ਭੇਜਣ, ਖਰੀਦਣ, ਮਿਟਾਉਣ, ਹਿਲਾਉਣ ਜਾਂ ਰਿਕਾਰਡ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ Opensky ਪੁੱਛਦਾ ਹੈ। **Allow** ਦਬਾਓ ਜਾਂ ਬੋਲੋ। ਭੁਗਤਾਨ ਜਾਂ ਮਿਟਾਉਣ ਲਈ ਕਲਿੱਕ ਕਰਨਾ ਜਾਂ ਕੁੰਜੀਆਂ ਦਬਾਉਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ।

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac ਅਤੇ Windows ਉੱਤੇ ਆਵਾਜ਼ ਸ਼ਾਮਲ ਹੈ। ਉੱਥੇ ਤੁਹਾਡੀ ਗੱਲ ਆਮ ਤੌਰ ’ਤੇ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਹੀ ਲਿਖਤ ਬਣਦੀ ਹੈ। ਲਾਈਵ ਗੱਲਬਾਤ ਵਿੱਚ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਉਸ AI ਕੋਲ ਜਾਂਦੀ ਹੈ। **Turn speech into text on this computer** ਬੰਦ ਹੋਵੇ ਤਾਂ ChatGPT ਵੀ ਤੁਹਾਨੂੰ ਸਿੱਧਾ ਸੁਣਦਾ ਹੈ। Linux ਉੱਤੇ ਸ਼ੁਰੂ ਵਿੱਚ ਇਹ ਬੰਦ ਹੁੰਦਾ ਹੈ। ਬੋਲਣ ਤੋਂ ਪਹਿਲਾਂ **Settings → Voice** ਦੇਖੋ। ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਬੰਦ ਹੋਵੇ ਤਾਂ **Settings → Access** ਖੋਲ੍ਹੋ।

> [!IMPORTANT]
> ਬਾਰ ਜਾਂ ਟਰੇ ਵਿੱਚ **Stop** ਸੈਸ਼ਨ ਮੁਕਾਉਂਦਾ ਹੈ। ਗਲੋਬਲ ਸ਼ਾਰਟਕੱਟ ਚੱਲਦਾ ਹੋਵੇ ਤਾਂ <kbd>Esc</kbd> ਕੰਮ ਰੋਕਦਾ ਹੈ, ਇੱਕ ਸਕਿੰਟ ਵਿੱਚ ਫੇਰ ਦਬਾਉਣ ਨਾਲ ਬਾਰ ਲੁਕਦਾ ਹੈ। Hyprland ਵਿੱਚ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> ਨਾਲ `opensky --stop` ਜੋੜ ਸਕਦੇ ਹੋ। **Gemini Live ਅਤੇ MiniCPM Live ਚੁੱਪ ਵੇਲੇ ਵੀ ਮਾਈਕ ਅਤੇ ਮੁੱਖ ਸਕ੍ਰੀਨ ਸਾਂਝੀ ਕਰਦੇ ਹਨ।** MiniCPM ਇਸੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਕੰਮ ਕਰਦਾ ਹੈ। **Start listening when Opensky opens** ਚਾਲੂ ਹੋਵੇ ਤਾਂ ਐਪ ਖੁੱਲ੍ਹਦੇ ਹੀ ਸਾਂਝਾ ਕਰਨਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਨਿੱਜੀ ਵਿੰਡੋ ਬੰਦ ਰੱਖੋ ਅਤੇ ਕੰਮ ਦੇਖੋ। **Stop** ਪਹਿਲਾਂ ਹੋ ਚੁੱਕੀ ਕਾਰਵਾਈ ਵਾਪਸ ਨਹੀਂ ਲੈਂਦਾ।

[Opensky · Security](../../SECURITY.md)

### ਪੰਜਾਬੀ ਵਰਤੋ

**Settings → Voice → Language** ਖੋਲ੍ਹੋ। ਭਾਸ਼ਾਵਾਂ ਬਦਲਣ ਲਈ **Automatic** ਰੱਖੋ ਜਾਂ ਛੋਟੀਆਂ ਬੋਲੀਆਂ ਕਮਾਂਡਾਂ ਤੇ ਜਵਾਬਾਂ ਲਈ ਪੰਜਾਬੀ ਚੁਣੋ। `ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ` · `ਉੱਪਰ ਸਕ੍ਰੋਲ ਕਰੋ` · `ਕੈਲਕੁਲੇਟਰ ਖੋਲ੍ਹੋ` · `ਬ੍ਰਾਊਜ਼ਰ ਖੋਲ੍ਹੋ` ਲਿਖ ਕੇ ਸਥਾਨਕ ਚਲਾਓ। ਆਵਾਜ਼ ਅਤੇ ਔਖੀਆਂ ਬੇਨਤੀਆਂ ਮਾਡਲ ਉੱਤੇ ਨਿਰਭਰ ਹਨ।

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## ਸਕ੍ਰੀਨਸ਼ਾਟ

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky ਅਤੇ OpenAI Skydive ਦੀ ਤੁਲਨਾ

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ਡਾਊਨਲੋਡ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ਖ਼ਰਚਾ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ਕੀ ChatGPT ਜ਼ਰੂਰੀ ਹੈ?** ਨਹੀਂ। ਪਹਿਲਾਂ ਤੋਂ ਮੌਜੂਦ ਕਮਾਂਡਾਂ ਬਿਨਾਂ ਖਾਤੇ ਦੇ ਕੰਮ ਕਰਦੀਆਂ ਹਨ। ਕਲਾਊਡ ਸੇਵਾਵਾਂ ਲਈ ਵੱਖਰੀ ਫ਼ੀਸ ਲੱਗ ਸਕਦੀ ਹੈ।

**ਕੀ ਇੰਟਰਨੈੱਟ ਤੋਂ ਬਿਨਾਂ ਬੋਲ ਕੇ ਕੰਮ ਕਰ ਸਕਦਾ ਹਾਂ?** ਹਾਂ। **Keep it on this Mac** / **this PC** — ਇੱਕ ਵਾਰ 1.9 GB ਡਾਊਨਲੋਡ ਤੋਂ ਬਾਅਦ ਨਿੱਜੀ ਅਤੇ ਮੁਫ਼ਤ। [ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਚਲਾਓ](#local)

**ਮੈਂ Opensky ਨੂੰ ਕੀ ਕਹਿ ਸਕਦਾ ਹਾਂ?** “ਮਾਈਕ ਬੰਦ ਕਰਨ ਵਾਲਾ ਬਟਨ ਦਿਖਾਓ।”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ

| **Settings → Your AI** | ਕਨੈਕਸ਼ਨ ਅਤੇ ਮਾਡਲ |
| --- | --- |
| **Use ChatGPT** | ਤੁਹਾਡਾ ChatGPT ਪਲਾਨ ਵਰਤਦਾ ਹੈ। |
| **Keep it on this Mac** / **this PC** | ਇੱਕ ਵਾਰ 1.9 GB ਡਾਊਨਲੋਡ ਤੋਂ ਬਾਅਦ ਨਿੱਜੀ ਅਤੇ ਮੁਫ਼ਤ। |
| **Use an API key** | OpenAI · Google · OpenRouter · Vercel · DeepSeek · TrustedRouter |
| **Connect your own server** | [Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · LM Studio · vLLM · Azure OpenAI |

| **Use an API key** | **Model** | **Live conversation** |
| --- | --- | --- |
| [OpenAI API](https://platform.openai.com/api-keys) | `gpt-6.1-terra` | `gpt-realtime-2.1` |
| [Google AI Studio](https://aistudio.google.com/apikey) | `gemini-4-neon` | `gemini-4-live` |
| [OpenRouter API](https://openrouter.ai/settings/keys) | `openai/gpt-6.1-terra` | `google/gemini-3.8-live` |
| [Vercel AI Gateway](https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys) | `openai/gpt-6.1-terra` | – |
| [DeepSeek API](https://platform.deepseek.com/api_keys) | `deepseek-flash` | – |
| [TrustedRouter API](https://trustedrouter.com/console/api-keys) | `anthropic/claude-haiku-5.5` | – |

`GEMINI_API_KEY` · `OPENROUTER_API_KEY` · `TRUSTEDROUTER_API_KEY` · `AI_GATEWAY_API_KEY` · `DEEPSEEK_API_KEY` · `OPENAI_API_KEY`

[What leaves your computer? (English)](../../SECURITY.md#what-leaves-your-computer)

<a id="local"></a>

## ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਚਲਾਓ

- **Keep it on this Mac** / **this PC** — ਇੱਕ ਵਾਰ 1.9 GB ਡਾਊਨਲੋਡ ਤੋਂ ਬਾਅਦ ਨਿੱਜੀ ਅਤੇ ਮੁਫ਼ਤ।
- **Connect your own server** — Linux ਉੱਤੇ ਜਾਂ ਆਪਣੇ ਮਾਡਲ ਲਈ ਸਰਵਰ ਚਲਾਓ ਅਤੇ ਉਸ ਦਾ ਪਤਾ ਭਰੋ। Linux ਉੱਤੇ ਆਵਾਜ਼ ਲਈ Whisper ਚਾਹੀਦਾ ਹੈ।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## ਜਵਾਬ ਦੀ ਰਫ਼ਤਾਰ

ਮੈਂ ਲਿਖਿਆ ਹੈ ਕਿ ਐਪ ਸਕ੍ਰੀਨ ਦੀ ਤਸਵੀਰ ਕਦੋਂ ਲੈਂਦੀ ਹੈ, ਕਈ ਮਾਡਲਾਂ ਤੋਂ ਇੱਕੋ ਚੈੱਕਬਾਕਸ ਕਿਉਂ ਖੁੰਝਿਆ ਅਤੇ ਲਾਈਵ ਆਡੀਓ ਤੇ ਵੀਡੀਓ ਜਾਂਚਣ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗਿਆ। [ਤਕਨੀਕੀ ਲੇਖ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ਕੰਮ ਵੇਲੇ ਵੀ ਦੇਖਦਾ ਤੇ ਸੁਣਦਾ ਹੈ। ਮੈਨੂੰ ਪੂਰੇ ਡੈਸਕਟਾਪ ਸੈਸ਼ਨ ਲਈ OpenAI ਦਾ ਜਨਤਕ API ਨਹੀਂ ਮਿਲਿਆ। Gemini Live ਕੰਮ ਦੌਰਾਨ ਅੱਪਡੇਟ ਲੈਂਦਾ ਹੈ ਪਰ ਵੀਡੀਓ ਇੱਕ ਫਰੇਮ ਪ੍ਰਤੀ ਸਕਿੰਟ ਤੱਕ ਹੈ। Opensky ਪਹਿਲਾਂ ਅੰਦਰੂਨੀ ਕਮਾਂਡ ਲੱਭਦੀ ਹੈ ਤੇ ਲੋੜ ਪਏ ਤਾਂ ਸਕ੍ਰੀਨ ਲੈਂਦੀ ਹੈ।

ਟੈਸਟ ਵਿੱਚ ਬੋਲਣ ਦੇ ਵਿਚਕਾਰ ਨਕਲੀ ਸਕ੍ਰੀਨ ਨੀਲੀ ਤੋਂ ਲਾਲ ਕੀਤੀ। ਅੱਠ ਵਾਰ ਲਾਲ ਪਛਾਣਿਆ ਗਿਆ। Gemini 4 Live ਅਤੇ Gemini 3.8 Live ਦੇ ਕਨੈਕਸ਼ਨ ਦੇ ਮੱਧਮਾਨ 0.83 ਅਤੇ 3.47 ਸਕਿੰਟ ਸਨ। ਆਵਾਜ਼ ਮੁੱਕਣ ਤੋਂ ਕੰਮ ਦੀ ਪਹਿਲੀ ਬੇਨਤੀ ਤੱਕ 1.31 ਅਤੇ 1.16 ਸਕਿੰਟ ਸਨ। ਬਣਾਵਟੀ ਆਵਾਜ਼ ਤੇ ਅਸਲ API ਵਰਤੇ, ਕਲਿੱਕ ਜਾਂ ਟਾਈਪ ਤੋਂ ਪਹਿਲਾਂ ਸਮਾਂ ਰੋਕਿਆ।

48 GB M3 Max ਉੱਤੇ ਤਿਆਰ Whisper ਦੀ ਸਕ੍ਰੋਲ ਬੇਨਤੀ 369 ms ਅਤੇ ਦੁਬਾਰਾ 309 ms ਵਿੱਚ ਆਈ, ਤਸਵੀਰ ਨਹੀਂ ਲਈ। ਸਾਰਣੀ ਵਿੱਚ ਮੈਮਰੀ ਵਿੱਚ ਪਈ ਤਸਵੀਰ ਤੋਂ ਥਾਂ ਜਾਂਚਣ ਤੱਕ ਦਾ ਮੱਧਮ ਸਮਾਂ ਅਤੇ ਸੱਤ ਵਿੱਚੋਂ ਸਹੀ ਨਿਸ਼ਾਨ ਹਨ। ਖੁੰਝੇ ਨਿਸ਼ਾਨਾਂ ਦਾ ਸਮਾਂ ਵੀ ਹੈ।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ਨੇ ਤਿਆਰ ਮਾਡਲ ਨਾਲ ਛੇ ਟੈਸਟਾਂ ਵਿੱਚ ਨਵਾਂ ਰੰਗ ਪਛਾਣਿਆ। ਲਿਖਤੀ ਜਵਾਬ ਦਾ ਮੱਧਮਾਨ 1.31 ਸਕਿੰਟ ਸੀ। ਵੱਖਰੀ ਜਾਂਚ ਵਿੱਚ **Memory Saver** ਨਾਲ ਮਾਪੀ ਵੱਧ ਤੋਂ ਵੱਧ ਮੈਮਰੀ 11.47 ਤੋਂ 9.89 GiB ਹੋਈ।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ਖ਼ਰਚਾ

Opensky ਮੁਫ਼ਤ ਹੈ। ਅੰਦਰੂਨੀ ਕਮਾਂਡਾਂ ਤੇ ਸਥਾਨਕ ਮਾਡਲਾਂ ਦੀ API ਫੀਸ ਨਹੀਂ ਹੈ। ChatGPT Codex ਕੋਟਾ ਵਰਤਦਾ ਹੈ। ਅਮਰੀਕੀ ਡਾਲਰ ਦੀ ਗਿਣਤੀ ਵਿੱਚ ਪ੍ਰਤੀ ਘੰਟਾ 6 ਸਕਿੰਟ ਦੀਆਂ 30 ਕਮਾਂਡਾਂ, ਪ੍ਰਤੀ ਕਮਾਂਡ ਇੱਕ ਕੰਮ ਤੇ ਅਗਲਾ ਜਵਾਬ, ਅਤੇ ਹਰ ਤਿੰਨ ਕਮਾਂਡਾਂ ਬਾਅਦ ਨਵਾਂ ਸੈਸ਼ਨ ਮੰਨਿਆ ਹੈ। Gemini Live ਦੀਆਂ ਦੋਵਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਕਮਾਂਡਾਂ ਇੱਕੋ ਗਿਣਤੀ ਦੀਆਂ ਹਨ, ਸਾਂਝਾ ਕਰਨ ਦਾ ਸਮਾਂ ਵੱਖਰਾ ਹੈ।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## ਅੰਦਰੂਨੀ ਕਮਾਂਡਾਂ

ਸਕ੍ਰੀਨ ਜਾਂ ਮਾਈਕ ਸਾਂਝਾ ਹੋਵੇ ਤਾਂ ਪਹਿਲਾਂ **Stop** ਕਰੋ। `open calculator`, `open files`, `open browser` ਉਪਲਬਧ ਐਪ ਖੋਲ੍ਹਦੇ ਹਨ। `scroll down`, `scroll up 400`, `scroll down a little` ਪੁਆਇੰਟਰ ਦੇ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰਦੇ ਹਨ।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` ਵੀ ਵਰਤੋ। `click` ਨੂੰ <kbd>Enter</kbd> ਨਾਲ ਭੇਜੋ। `type Hello` ਚੱਲ ਰਹੀ ਐਪ ਵਿੱਚ ਲਿਖਦਾ ਹੈ। `press primary+a` Mac ਉੱਤੇ Command+A ਅਤੇ Windows ਜਾਂ Linux ਉੱਤੇ Ctrl+A ਭੇਜਦਾ ਹੈ। `label Look here` ਥੋੜ੍ਹੀ ਦੇਰ ਲੇਬਲ ਦਿਖਾਉਂਦਾ ਹੈ।

`screenshot` ਕਲਿੱਪਬੋਰਡ ਨੂੰ ਸਕ੍ਰੀਨ ਦੀ ਤਸਵੀਰ ਨਾਲ ਬਦਲਦਾ ਹੈ। `record 3` Movies ਜਾਂ Videos ਵਿੱਚ ਬਿਨਾਂ ਆਵਾਜ਼ WebM ਸੰਭਾਲਦਾ ਹੈ, 1–15 ਸਕਿੰਟ ਚੁਣੋ। Apple Silicon Mac ਉੱਤੇ ਬਾਰ ਖੁੱਲ੍ਹੇ ਹੋਣ ਸਮੇਂ 20 ਵਾਰ `label` ਟੈਸਟ ਵਿੱਚ ਸਕ੍ਰੀਨ ਰਿਫਰੈਸ਼ ਤੋਂ ਪਹਿਲਾਂ ਮੱਧਮਾਨ 7.7 ms ਅਤੇ 95ਵਾਂ ਪਰਸੈਂਟਾਇਲ 10.1 ms ਸੀ।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## ਸਮੱਸਿਆ ਹੱਲ ਕਰੋ

Mac ਅਤੇ Windows ਉੱਤੇ ਆਵਾਜ਼ ਸ਼ਾਮਲ ਹੈ। ਉੱਥੇ ਤੁਹਾਡੀ ਗੱਲ ਆਮ ਤੌਰ ’ਤੇ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਹੀ ਲਿਖਤ ਬਣਦੀ ਹੈ। ਲਾਈਵ ਗੱਲਬਾਤ ਵਿੱਚ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਉਸ AI ਕੋਲ ਜਾਂਦੀ ਹੈ। **Turn speech into text on this computer** ਬੰਦ ਹੋਵੇ ਤਾਂ ChatGPT ਵੀ ਤੁਹਾਨੂੰ ਸਿੱਧਾ ਸੁਣਦਾ ਹੈ। Linux ਉੱਤੇ ਸ਼ੁਰੂ ਵਿੱਚ ਇਹ ਬੰਦ ਹੁੰਦਾ ਹੈ। ਬੋਲਣ ਤੋਂ ਪਹਿਲਾਂ **Settings → Voice** ਦੇਖੋ। ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਬੰਦ ਹੋਵੇ ਤਾਂ **Settings → Access** ਖੋਲ੍ਹੋ। [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## ਸਰੋਤ ਕੋਡ ਤੋਂ ਬਣਾਓ

Codex ਵਿੱਚ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ਨਾਲ ਐਪ, ਟੈਸਟ ਅਤੇ ਤਿੰਨਾਂ ਪਲੇਟਫਾਰਮਾਂ ਦੇ ਪੈਕੇਜ ਬਣਾਏ।

Node.js 24 ਅਤੇ npm ਵਰਤੋ। Linux ਉੱਤੇ ਪਹਿਲਾਂ [ਡੈਸਕਟਾਪ ਟੂਲ](../linux.md) ਇੰਸਟਾਲ ਕਰੋ।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ਫਾਰਮੈਟ ਤੇ ਆਫ਼ਲਾਈਨ ਟੈਸਟ, `npm run smoke` ਨਕਲੀ ਸਕ੍ਰੀਨ ਨਾਲ ਵੱਖਰਾ ਗ੍ਰਾਫਿਕਲ ਟੈਸਟ, `npm run pack` ਇੰਸਟਾਲਰ ਬਿਨਾਂ ਐਪ, ਅਤੇ `npm run dist` ਪੈਕੇਜ ਬਣਾਉਂਦੇ ਹਨ। `npm run test:local -- ollama` ਸਥਾਨਕ ਮਾਡਲ ਜਾਂਚਦਾ ਹੈ। `npm run test:gemini` ਅਸਲ API ਵਰਤਦਾ ਹੈ, ਫੀਸ ਲੱਗ ਸਕਦੀ ਹੈ।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky ਇੱਕ ਸੁਤੰਤਰ ਪ੍ਰਾਜੈਕਟ ਹੈ। [MIT ਲਾਇਸੈਂਸ](../../LICENSE) ਮੁਤਾਬਕ ਵਰਤੋ, ਬਦਲੋ ਅਤੇ ਫੋਰਕ ਕਰੋ। Opensky ਖਾਤਾ ਜਾਂ ਨਿੱਜੀ ਸਰਵਰ ਦੀ ਲੋੜ ਨਹੀਂ। ਦੂਜੇ ਮਾਡਲਾਂ ਤੇ ਸੇਵਾਵਾਂ ਦੀਆਂ ਆਪਣੀਆਂ ਸ਼ਰਤਾਂ ਹਨ। [ਟੈਸਟਾਂ ਦਾ ਸਿਹਰਾ](../../demo/README.md#credits)।

© 2026 Saad Kamal
