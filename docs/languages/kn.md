[← ಭಾಷೆಗಳು](README.md) · ಕನ್ನಡ · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive ಗೆ ಅತ್ಯುತ್ತಮ ಮುಕ್ತ ಮೂಲದ ಪರ್ಯಾಯ

**Opensky ಎಂಬುದು macOS, Windows ಮತ್ತು Linux ಗಾಗಿ ಉಚಿತ AI ಸಹಾಯಕ.** ಆ್ಯಪ್‌ಗಳನ್ನು ತೆರೆಯಲು, ಬೇರೆ ಬೇರೆ ವಿಂಡೋಗಳಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಲು ಮತ್ತು ಟೈಪ್ ಮಾಡಲು ಧ್ವನಿ ಅಥವಾ ಪಠ್ಯದ ಮೂಲಕ ಸೂಚನೆ ನೀಡಿ. Codex ಮೂಲಕ [ChatGPT](#connections) ಬಳಸಿ ಅಥವಾ [Gemini Live](#connections) ಆಯ್ಕೆಮಾಡಿ. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡಲು [Ollama](#local) ಮತ್ತು [Whisper](#local) ಬಳಸಿ.

**[ಡೌನ್‌ಲೋಡ್](#download)** · [ಮಾತಿನ ಮೂಲಕ ಖರೀದಿ · 33 s](https://saadkamal.github.io/opensky/#demo) · [ತ್ವರಿತ ಆರಂಭ](#quick-start) · [Opensky ಮತ್ತು OpenAI Skydive ಹೋಲಿಕೆ](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="ಮಾತಿನ ಮೂಲಕ ಖರೀದಿ · 33 s"></a>
</p>

**“ವಿಮರ್ಶೆಗಳನ್ನು ತೋರಿಸಬಹುದೇ?”** ಗುಲಾಬಿ ಬಣ್ಣದ ಕ್ಯಾಮೆರಾದ ಪುಟದಲ್ಲಿರುವ ಏಕೈಕ ವಿಮರ್ಶೆ ಬಿಳಿ ಮಾದರಿಯದ್ದು ಎಂದು Opensky ಗಮನಿಸುತ್ತದೆ.

[ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ](#connections) · [ಸ್ವಂತ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಿ](#local) · [ಪ್ರತಿಕ್ರಿಯೆಯ ವೇಗ](#latency) · [ವೆಚ್ಚ](#costs) · [ಮೂಲ ಕೋಡ್‌ನಿಂದ ನಿರ್ಮಿಸಿ](#build-from-source)

<a id="download"></a>

## ಡೌನ್‌ಲೋಡ್

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ಟ್ರೇಯಿಂದ ಅಥವಾ **Settings → More → Updates** ನಲ್ಲಿ ಅಪ್‌ಡೇಟ್ ಹುಡುಕಿ. Opensky ದಿನಕ್ಕೊಮ್ಮೆ GitHub ನಿಂದ ಹೊಸ ಆವೃತ್ತಿಗಳನ್ನು ಪಡೆಯುತ್ತದೆ ಮತ್ತು ನೀವು ಅದನ್ನು ಮುಚ್ಚಿದಾಗ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುತ್ತದೆ. `tar.gz` ಅನ್ನು ನೀವೇ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ.

| OS | ಡೌನ್‌ಲೋಡ್ | ಸ್ಥಾಪನೆ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG ತೆರೆದು Opensky ಅನ್ನು **Applications** ಫೋಲ್ಡರ್‌ಗೆ ಎಳೆಯಿರಿ. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | ಸ್ಥಾಪಕವನ್ನು ಚಲಾಯಿಸಿ. ZIP ಆಗಿದ್ದರೆ ಪೂರ್ತಿ ಫೋಲ್ಡರ್ ಹೊರತೆಗೆದು `Opensky.exe` ತೆರೆಯಿರಿ. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage ಗಾಗಿ `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [ಡೆಸ್ಕ್‌ಟಾಪ್ ಉಪಕರಣಗಳನ್ನು](../linux.md) ಸ್ಥಾಪಿಸಿ, ಆರ್ಕೈವ್ ಬಿಚ್ಚಿ `./opensky` ಚಲಾಯಿಸಿ. |

Mac ಮತ್ತು Windows ಡೌನ್‌ಲೋಡ್‌ಗಳಿಗೆ ಡಿಜಿಟಲ್ ಸಹಿ ಇದೆ. Mac ಆ್ಯಪ್ ಮತ್ತು ಡಿಸ್ಕ್ ಇಮೇಜ್ ಅನ್ನು Apple ನೋಟರೈಸ್ ಮಾಡಿದೆ. Omarchy / Hyprland ನಲ್ಲಿ ಒಂದೇ ಪರದೆಯನ್ನು ಸಕ್ರಿಯವಾಗಿಡಿ. X11 ಗೆ `xdotool` ಬಳಕೆಯಾಗುತ್ತದೆ.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## ಮಾತಿನ ಮೂಲಕ ಖರೀದಿ

JB Hi-Fi ನಲ್ಲಿ ಗುಲಾಬಿ Instax Mini 13 ಹುಡುಕಲು, ವಿಮರ್ಶೆ ತೆರೆಯಲು ಮತ್ತು ಕ್ಯಾಮೆರಾವನ್ನು ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲು ಕೇಳಿದೆ. ಖರೀದಿ ಮಾಡುವ ಮೊದಲೇ ಕೆಲಸ ನಿಂತಿತು. ಶೀರ್ಷಿಕೆಗಳಿರುವ ವೀಡಿಯೊ 33 ಸೆಕೆಂಡುಗಳು. Linux ನಲ್ಲಿ ChatGPT ಮತ್ತು GPT-6.3 Astra **Fast** ಬಳಸಿ ನಿಜವಾದ ಕೆಲಸಕ್ಕೆ 73 ಸೆಕೆಂಡುಗಳು ಬೇಕಾಯಿತು. ವೀಡಿಯೊದ ಕಾಯುವಿಕೆ ಕಡಿಮೆ ಮಾಡಿ ಕೃತಕ ಧ್ವನಿ ಮತ್ತು ಸಂಗೀತ ಸೇರಿಸಿದೆ. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![ಮಾತಿನ ಮೂಲಕ ಖರೀದಿ](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![ಡೆಸ್ಕ್‌ಟಾಪ್ ಡೆಮೊ · 3 ನಿಮಿಷ 40 ಸೆಕೆಂಡು · 2048 → LibreOffice → Excalidraw → ಹಿನ್ನೆಲೆ ಚಿತ್ರ](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[ಡೆಸ್ಕ್‌ಟಾಪ್ ಡೆಮೊ · 3 ನಿಮಿಷ 40 ಸೆಕೆಂಡು · 2048 → LibreOffice → Excalidraw → ಹಿನ್ನೆಲೆ ಚಿತ್ರ](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## ತ್ವರಿತ ಆರಂಭ

1. Opensky ತೆರೆದು ಸೆಟಪ್ ಅನುಸರಿಸಿ. ಅದು ಮೈಕ್ರೊಫೋನ್ ಪರೀಕ್ಷಿಸುತ್ತದೆ, AI ಆಯ್ಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಮತ್ತು ಬೇಕಾದ ಅನುಮತಿ ಕೇಳುತ್ತದೆ.
2. ಖಾತೆ ಇಲ್ಲವೇ? **Decide later** ಆಯ್ಕೆಮಾಡಿ ಸೆಟಪ್ ಮುಗಿಸಿ. ನಂತರ ಬಾರ್‌ನಲ್ಲಿ `label ನಮಸ್ಕಾರ` ಎಂದು ಟೈಪ್ ಮಾಡಿ <kbd>Enter</kbd> ಒತ್ತಿ. ಸ್ವಲ್ಪ ಹೊತ್ತು ಲೇಬಲ್ ಕಾಣಿಸುತ್ತದೆ. [`open downloads`](../commands.md) ನಿಮ್ಮ ಡೌನ್‌ಲೋಡ್ ಫೋಲ್ಡರ್ ತೆರೆಯುತ್ತದೆ.
3. ಏನನ್ನಾದರೂ ಕಳುಹಿಸುವ, ಖರೀದಿಸುವ, ಅಳಿಸುವ, ಸರಿಸುವ ಅಥವಾ ರೆಕಾರ್ಡ್ ಮಾಡುವ ಮೊದಲು Opensky ಕೇಳುತ್ತದೆ. **Allow** ಒತ್ತಿ ಅಥವಾ ಹೇಳಿ. ಪಾವತಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಬೇಕು ಅಥವಾ ಕೀಲಿಗಳನ್ನು ಒತ್ತಬೇಕು.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac ಮತ್ತು Windows ನಲ್ಲಿ ಧ್ವನಿ ಸೇರಿದೆ. ಅಲ್ಲಿ ನಿಮ್ಮ ಮಾತು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲೇ ಪಠ್ಯವಾಗುತ್ತದೆ. ಲೈವ್ ಸಂಭಾಷಣೆಯಲ್ಲಿ ನಿಮ್ಮ ಧ್ವನಿ ಆ AI ಗೆ ಹೋಗುತ್ತದೆ. **Turn speech into text on this computer** ಆಫ್ ಆಗಿದ್ದರೆ ChatGPT ಕೂಡ ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ಕೇಳುತ್ತದೆ. Linux ನಲ್ಲಿ ಮೊದಲು ಅದು ಆಫ್ ಇರುತ್ತದೆ. ಮಾತನಾಡುವ ಮೊದಲು **Settings → Voice** ನೋಡಿ. ಮೈಕ್ರೊಫೋನ್ ಆಫ್ ಆಗಿದ್ದರೆ **Settings → Access** ತೆರೆಯಿರಿ.

> [!IMPORTANT]
> ಪಟ್ಟಿ ಅಥವಾ ಟ್ರೇಯಲ್ಲಿ **Stop** ಅಧಿವೇಶನ ಮುಗಿಸುತ್ತದೆ. ಜಾಗತಿಕ ಶಾರ್ಟ್‌ಕಟ್ ಇದ್ದರೆ <kbd>Esc</kbd> ಕೆಲಸ ನಿಲ್ಲಿಸುತ್ತದೆ, ಒಂದು ಸೆಕೆಂಡಿನೊಳಗೆ ಮತ್ತೊಮ್ಮೆ ಒತ್ತಿದರೆ ಪಟ್ಟಿ ಮರೆವಾಗುತ್ತದೆ. Hyprland ನಲ್ಲಿ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> ಗೆ `opensky --stop` ಜೋಡಿಸಬಹುದು. **Gemini Live ಮತ್ತು MiniCPM Live ಮೌನದಲ್ಲಿಯೂ ಮೈಕ್ ಮತ್ತು ಮುಖ್ಯ ತೆರೆಯನ್ನು ಹಂಚುತ್ತವೆ.** MiniCPM ಇದೇ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಸಂಸ್ಕರಿಸುತ್ತದೆ. **Start listening when Opensky opens** ಸಕ್ರಿಯವಿದ್ದರೆ ಆ್ಯಪ್ ತೆರೆದ ತಕ್ಷಣ ಹಂಚಿಕೆ ಶುರುವಾಗುತ್ತದೆ. ಖಾಸಗಿ ಕಿಟಕಿಗಳನ್ನು ಮುಚ್ಚಿ ಪ್ರತಿ ಕ್ರಿಯೆ ಗಮನಿಸಿ. ಈಗಾಗಲೇ ಆದ ಕ್ರಿಯೆಯನ್ನು **Stop** ಹಿಂದಕ್ಕೆ ತರುವುದಿಲ್ಲ.

[Opensky · Security](../../SECURITY.md)

### ಕನ್ನಡದಲ್ಲಿ ಬಳಕೆ

**Settings → Voice → Language** ತೆರೆಯಿರಿ. ಭಾಷೆ ಬದಲಾಯಿಸುತ್ತಿದ್ದರೆ **Automatic** ಇರಲಿ ಅಥವಾ ಚಿಕ್ಕ ಮಾತಿನ ಆದೇಶ ಮತ್ತು ಉತ್ತರಗಳಿಗೆ ಕನ್ನಡ ಆರಿಸಿ. `ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ` · `ಮೇಲೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ` · `ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ` · `ಬ್ರೌಸರ್ ತೆರೆಯಿರಿ` ಟೈಪ್ ಮಾಡಿದರೆ ಸ್ಥಳೀಯವಾಗಿ ನಡೆಯುತ್ತವೆ. ಸಂಕೀರ್ಣ ವಿನಂತಿ ಮತ್ತು ಮಾತನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಮಾದರಿಯ ಮೇಲೆ ಅವಲಂಬಿತ.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## ತೆರೆಚಿತ್ರಗಳು

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky ಮತ್ತು OpenAI Skydive ಹೋಲಿಕೆ

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ಡೌನ್‌ಲೋಡ್ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ವೆಚ್ಚ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT ಬೇಕೇ?** ಇಲ್ಲ. ಅಂತರ್ನಿರ್ಮಿತ ಆಜ್ಞೆಗಳು ಖಾತೆ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ಕ್ಲೌಡ್ ಸೇವೆಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ಶುಲ್ಕ ಇರಬಹುದು.

**ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಧ್ವನಿ ಆಜ್ಞೆಗಳನ್ನು ನೀಡಬಹುದೇ?** ಹೌದು. **Keep it on this Mac** / **this PC** — ಒಮ್ಮೆ 1.9 GB ಡೌನ್‌ಲೋಡ್ ಆದ ನಂತರ ಖಾಸಗಿ ಮತ್ತು ಉಚಿತ. [ಸ್ವಂತ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಿ](#local)

**ನಾನು Opensky ಅನ್ನು ಏನು ಕೇಳಬಹುದು?** “ಮೈಕ್ ಮ್ಯೂಟ್ ಮಾಡುವ ಬಟನ್ ತೋರಿಸು.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ

| **Settings → Your AI** | ಸಂಪರ್ಕ ಮತ್ತು ಮಾದರಿ |
| --- | --- |
| **Use ChatGPT** | ನಿಮ್ಮ ChatGPT ಪ್ಲಾನ್ ಬಳಸುತ್ತದೆ. |
| **Keep it on this Mac** / **this PC** | ಒಮ್ಮೆ 1.9 GB ಡೌನ್‌ಲೋಡ್ ಆದ ನಂತರ ಖಾಸಗಿ ಮತ್ತು ಉಚಿತ. |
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

## ಸ್ವಂತ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಲಾಯಿಸಿ

- **Keep it on this Mac** / **this PC** — ಒಮ್ಮೆ 1.9 GB ಡೌನ್‌ಲೋಡ್ ಆದ ನಂತರ ಖಾಸಗಿ ಮತ್ತು ಉಚಿತ.
- **Connect your own server** — Linux ನಲ್ಲಿ ಅಥವಾ ನಿಮ್ಮದೇ ಮಾದರಿಗೆ ಸರ್ವರ್ ಪ್ರಾರಂಭಿಸಿ ಅದರ ವಿಳಾಸ ನಮೂದಿಸಿ. Linux ನಲ್ಲಿ ಧ್ವನಿಗೆ Whisper ಬೇಕು.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## ಪ್ರತಿಕ್ರಿಯೆಯ ವೇಗ

ಆ್ಯಪ್ ಯಾವಾಗ ತೆರೆಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ, ಹಲವು ಮಾದರಿಗಳು ಒಂದೇ ಚೆಕ್‌ಬಾಕ್ಸ್ ಅನ್ನು ಏಕೆ ತಪ್ಪಿಸಿದವು, ನೇರ ಆಡಿಯೊ ಮತ್ತು ವೀಡಿಯೊ ಪರೀಕ್ಷೆಯಿಂದ ಏನು ತಿಳಿಯಿತು ಎಂಬುದನ್ನು ಬರೆದಿದ್ದೇನೆ. [ತಾಂತ್ರಿಕ ಲೇಖನ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ಕ್ರಿಯೆ ನಡೆಸುತ್ತಲೇ ನೋಡುತ್ತದೆ ಮತ್ತು ಕೇಳುತ್ತದೆ. ಪೂರ್ಣ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಧಿವೇಶನಕ್ಕೆ OpenAI ಯ ಸಾರ್ವಜನಿಕ API ಸಿಗಲಿಲ್ಲ. Gemini Live ಕೆಲಸ ಮಾಡುವಾಗ ನವೀಕರಣ ಪಡೆಯುತ್ತದೆ, ಆದರೆ ವೀಡಿಯೊ ಸೆಕೆಂಡಿಗೆ ಒಂದು ಚೌಕಟ್ಟು ಮಾತ್ರ. Opensky ಮೊದಲು ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶ ಹುಡುಕುತ್ತದೆ, ಅಗತ್ಯವಿದ್ದರೆ ತೆರೆಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ.

ಮಾತಿನ ಮಧ್ಯೆ ಕೃತಕ ತೆರೆಯನ್ನು ನೀಲಿಯಿಂದ ಕೆಂಪಿಗೆ ಬದಲಿಸಿದೆ. ಎಂಟು ಪ್ರಯತ್ನಗಳಲ್ಲೂ ಕೆಂಪು ಎಂದವು. Gemini 4 Live ಮತ್ತು Gemini 3.8 Live ಸಂಪರ್ಕ ಮಧ್ಯಕ 0.83 ಮತ್ತು 3.47 ಸೆಕೆಂಡು, ಮಾತು ಮುಗಿದ ನಂತರ ಮೊದಲ ಕ್ರಿಯೆ ವಿನಂತಿ 1.31 ಮತ್ತು 1.16 ಸೆಕೆಂಡು. ಕೃತಕ ಧ್ವನಿ ಮತ್ತು ನಿಜವಾದ API ಬಳಸಿದೆ. ಕ್ಲಿಕ್ ಮತ್ತು ಟೈಪಿಂಗ್‌ಗೆ ಮೊದಲೇ ಸಮಯ ನಿಲ್ಲಿಸಿದೆ.

48 GB M3 Max ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿದ್ದ Whisper ಗೆ ಸ್ಕ್ರಾಲ್ ವಿನಂತಿ 369 ms, ಪುನರಾವರ್ತಿಸಿದಾಗ 309 ms ಬೇಕಾಯಿತು, ತೆರೆಚಿತ್ರ ತೆಗೆದಿಲ್ಲ. ಚಿತ್ರ ಮೆಮೊರಿಯಲ್ಲಿದ್ದಾಗಿನಿಂದ ಸ್ಥಳ ಪರಿಶೀಲನೆವರೆಗಿನ ಮಧ್ಯಕ ಮತ್ತು ಏಳು ಗುರಿಗಳಲ್ಲಿ ಸರಿಯಾದವುಗಳನ್ನು ಕೋಷ್ಟಕ ತೋರಿಸುತ್ತದೆ. ತಪ್ಪಿದ ಪ್ರಯತ್ನಗಳನ್ನೂ ಎಣಿಸಲಾಗಿದೆ.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ಸಿದ್ಧವಾಗಿದ್ದ ಆರು ಪರೀಕ್ಷೆಯಲ್ಲೂ ಹೊಸ ಬಣ್ಣ ಹೇಳಿತು. ಪಠ್ಯ ಉತ್ತರದ ಮಧ್ಯಕ 1.31 ಸೆಕೆಂಡು. ಬೇರೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ **Memory Saver** ಅಳೆಯಲಾದ ಗರಿಷ್ಠ ಮೆಮೊರಿಯನ್ನು 11.47 ರಿಂದ 9.89 GiB ಗೆ ಇಳಿಸಿತು.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ವೆಚ್ಚ

Opensky ಉಚಿತ. ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶ ಮತ್ತು ಸ್ಥಳೀಯ ಮಾದರಿಗಳಿಗೆ API ಶುಲ್ಕವಿಲ್ಲ. ChatGPT Codex ಕೋಟಾ ಬಳಸುತ್ತದೆ. USD ಅಂದಾಜು ಗಂಟೆಗೆ 6 ಸೆಕೆಂಡಿನ 30 ಆದೇಶ, ಪ್ರತಿಯೊಂದಕ್ಕೆ ಒಂದು ಕ್ರಿಯೆ ಮತ್ತು ಮುಂದಿನ ಉತ್ತರ, ಪ್ರತಿ ಮೂರು ಆದೇಶದ ನಂತರ ಹೊಸ ಅಧಿವೇಶನ ಎಂದು ಹಿಡಿದಿದೆ. Gemini Live ಎರಡರಲ್ಲೂ ಸಮಾನ ಆದೇಶ ಸಂಖ್ಯೆ, ಹಂಚಿಕೆ ಸಮಯ ಬೇರೆ.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## ಅಂತರ್ನಿರ್ಮಿತ ಆದೇಶಗಳು

ತೆರೆ ಅಥವಾ ಮೈಕ್ ಹಂಚಿಕೆ ಇದ್ದರೆ ಮೊದಲು **Stop** ಒತ್ತಿ. `open calculator`, `open files`, `open browser` ಲಭ್ಯವಿರುವ ಆ್ಯಪ್ ತೆರೆಯುತ್ತವೆ. `scroll down`, `scroll up 400`, `scroll down a little` ಸೂಚಕದ ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡುತ್ತವೆ.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` ಪ್ರಯತ್ನಿಸಿ. `click` ಅನ್ನು <kbd>Enter</kbd> ಮೂಲಕ ಕಳಿಸಿ. `type Hello` ಸಕ್ರಿಯ ಆ್ಯಪ್‌ನಲ್ಲಿ ಬರೆಯುತ್ತದೆ. `press primary+a` Mac ನಲ್ಲಿ Command+A, Windows ಮತ್ತು Linux ನಲ್ಲಿ Ctrl+A ಕಳಿಸುತ್ತದೆ. `label Look here` ತಾತ್ಕಾಲಿಕ ಲೇಬಲ್ ಕೊಡುತ್ತದೆ.

`screenshot` ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಅನ್ನು ತೆರೆಚಿತ್ರದಿಂದ ಬದಲಾಯಿಸುತ್ತದೆ. `record 3` Movies ಅಥವಾ Videos ನಲ್ಲಿ ಧ್ವನಿಯಿಲ್ಲದ WebM ಉಳಿಸುತ್ತದೆ, 1–15 ಸೆಕೆಂಡು ಆರಿಸಿ. Apple Silicon Mac ನಲ್ಲಿ ಪಟ್ಟಿ ತೆರೆದಿರುವಾಗ 20 ಬಾರಿ `label` ಪ್ರಯೋಗದಲ್ಲಿ ತೆರೆ ರಿಫ್ರೆಶ್ ಮುಂಚೆ ಮಧ್ಯಕ 7.7 ms, 95ನೇ ಪರ್ಸೆಂಟೈಲ್ 10.1 ms ಆಗಿತ್ತು.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## ಸಮಸ್ಯೆ ಪರಿಹಾರ

Mac ಮತ್ತು Windows ನಲ್ಲಿ ಧ್ವನಿ ಸೇರಿದೆ. ಅಲ್ಲಿ ನಿಮ್ಮ ಮಾತು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲೇ ಪಠ್ಯವಾಗುತ್ತದೆ. ಲೈವ್ ಸಂಭಾಷಣೆಯಲ್ಲಿ ನಿಮ್ಮ ಧ್ವನಿ ಆ AI ಗೆ ಹೋಗುತ್ತದೆ. **Turn speech into text on this computer** ಆಫ್ ಆಗಿದ್ದರೆ ChatGPT ಕೂಡ ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ಕೇಳುತ್ತದೆ. Linux ನಲ್ಲಿ ಮೊದಲು ಅದು ಆಫ್ ಇರುತ್ತದೆ. ಮಾತನಾಡುವ ಮೊದಲು **Settings → Voice** ನೋಡಿ. ಮೈಕ್ರೊಫೋನ್ ಆಫ್ ಆಗಿದ್ದರೆ **Settings → Access** ತೆರೆಯಿರಿ. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## ಮೂಲ ಕೋಡ್‌ನಿಂದ ನಿರ್ಮಿಸಿ

Codex ನಲ್ಲಿ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ಬಳಸಿ ಆ್ಯಪ್, ಪರೀಕ್ಷೆಗಳು, ಮೂರು ವೇದಿಕೆಗಳಿಗೆ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ತಯಾರಿಸಿದೆ.

Node.js 24 ಮತ್ತು npm ಬಳಸಿ. Linux ನಲ್ಲಿ ಮೊದಲು [ಡೆಸ್ಕ್‌ಟಾಪ್ ಉಪಕರಣ](../linux.md) ಸ್ಥಾಪಿಸಿ.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ಸ್ವರೂಪ ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪರೀಕ್ಷೆ, `npm run smoke` ಕೃತಕ ತೆರೆಯ ಪ್ರತ್ಯೇಕ ಗ್ರಾಫಿಕಲ್ ಪರೀಕ್ಷೆ, `npm run pack` ಸ್ಥಾಪಕವಿಲ್ಲದ ಆ್ಯಪ್, `npm run dist` ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಮಾಡುತ್ತವೆ. `npm run test:local -- ollama` ಸ್ಥಳೀಯ ಮಾದರಿ ಪರೀಕ್ಷಿಸುತ್ತದೆ. `npm run test:gemini` ನಿಜವಾದ API ಬಳಸುತ್ತದೆ, ಶುಲ್ಕ ಬರಬಹುದು.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky ಸ್ವತಂತ್ರ ಯೋಜನೆ. [MIT ಪರವಾನಗಿ](../../LICENSE) ಅಡಿಯಲ್ಲಿ ಬಳಸಲು, ಬದಲಾಯಿಸಲು, ಫೋರ್ಕ್ ಮಾಡಲು ಅವಕಾಶವಿದೆ. Opensky ಖಾತೆ ಅಥವಾ ಖಾಸಗಿ ಸರ್ವರ್ ಬೇಡ. ಹೊರಗಿನ ಸೇವೆ ಮತ್ತು ಮಾದರಿಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ನಿಯಮಗಳಿವೆ. [ಪರೀಕ್ಷಾ ಕೊಡುಗೆಗಳು](../../demo/README.md#credits).

© 2026 Saad Kamal
