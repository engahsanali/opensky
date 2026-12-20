[← Àwọn èdè](README.md) · Yorùbá · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Ètò tó dára jù lọ láti fi rọ́pò OpenAI Skydive tí kóòdù rẹ̀ sì ṣí sí gbogbo ènìyàn

**Opensky jẹ́ olùrànlọ́wọ́ AI ọ̀fẹ́ fún macOS, Windows àti Linux.** Fi ohùn tàbí àkọsílẹ̀ sọ fún un pé kí ó ṣí àwọn ohun èlò, tẹ bọ́tìnì, kí ó sì tẹ ọ̀rọ̀ sí orí àwọn fèrèsé ọ̀tọ̀ọ̀tọ̀. Lo [ChatGPT](#connections) nípasẹ̀ Codex tàbí yan [Gemini Live](#connections). Lo [Ollama](#local) àti [Whisper](#local) láti ṣiṣẹ́ láìsí ìkànnì ayélujára.

**[Ìgbàsílẹ̀](#download)** · [Rírà pẹ̀lú ohùn · 33 s](https://saadkamal.github.io/opensky/#demo) · [Bí a ṣe bẹ̀rẹ̀](#quick-start) · [Ìfiwéra Opensky àti OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Rírà pẹ̀lú ohùn · 33 s"></a>
</p>

**“Ṣé o lè fi èrò àwọn oníbàárà hàn mí?”** Opensky ṣàkíyèsí pé èrò kan ṣoṣo tó wà lójú ìwé kámẹ́rà aláwọ̀ pọ́ńkì dá lórí èyí tó funfun.

[Àṣẹ inú kọ̀ǹpútà](#commands) · [Yan ìsopọ̀](#connections) · [Àwòṣe inú kọ̀ǹpútà](#local) · [Bí ìdáhùn ṣe yára](#latency) · [Iye owó](#costs) · [Kọ láti inú kóòdù](#build-from-source)

<a id="download"></a>

## Ìgbàsílẹ̀

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Ètò kọ̀ǹpútà | Ìgbàsílẹ̀ | Fífi sí ẹ̀rọ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Ṣí DMG, fa Opensky sí **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Ṣí `Setup.exe`. Fún ZIP, tú gbogbo àpò fáìlì náà, ṣí `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Fi [irinṣẹ́ ojú iṣẹ́](../linux.md) sí ẹ̀rọ, tú àpò fáìlì, ṣiṣẹ́ `./opensky`. Láti ṣiṣẹ́ AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

A fọwọ́ sí àpò Mac àti Windows. Apple fìdí ètò Mac àti àwòrán disiki rẹ̀ múlẹ̀. X11 ń lo `xdotool`. Fún Omarchy, tẹ̀lé ìtọ́sọ́nà Hyprland fún igi tó máa dúró lókè àti àwọn abuja. Hyprland nílò ìbojú kan tó ń ṣiṣẹ́.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Wá àwọn ìmúdójúìwọ̀n nínú tray tàbí ní **Settings → More → Updates**. Opensky ń gba àwọn ẹ̀yà tuntun láti GitHub lẹ́ẹ̀kan lójúmọ́, ó sì máa ń fi wọ́n sí i nígbà tí o bá pa á. Ìwọ fúnra rẹ ni kí o mú `tar.gz` dójúìwọ̀n.

<a id="quick-start"></a>

## Bí a ṣe bẹ̀rẹ̀

1. Ṣí Opensky kí o sì tẹ̀lé ìṣètò. Ó máa dán gbohùngbohùn wò, ó máa ràn ọ́ lọ́wọ́ láti yan AI, ó sì máa béèrè àyè tí ó nílò.
2. Kò sí àkáǹtì? Yan **Decide later** kí o sì parí ìṣètò. Lẹ́yìn náà tẹ `label Ẹ káàbọ̀` sínú ọ̀pá náà kí o sì tẹ <kbd>Enter</kbd>. Àmì kan máa hàn fún ìgbà díẹ̀. [`open downloads`](../commands.md) máa ń ṣí àpò Downloads rẹ.
3. Opensky máa ń béèrè kí ó tó fi nǹkan ránṣẹ́, rà á, pa á rẹ́, gbé e, tàbí gba á sílẹ̀. Tẹ tàbí sọ **Allow**. Láti sanwó tàbí pa nǹkan rẹ́, o gbọ́dọ̀ tẹ asin tàbí àwọn bọ́tìnnì.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Ohùn wà nínú Mac àti Windows. Níbẹ̀, ọ̀rọ̀ rẹ máa ń di ọ̀rọ̀ kíkọ lórí kọ̀ǹpútà rẹ bí o kò bá yí i padà. Nínú ìjíròrò tààrà, ohùn rẹ máa ń lọ sí AI náà. ChatGPT náà máa ń gbọ́ ọ tààrà bí **Turn speech into text on this computer** bá wà ní pípa, bí ó ṣe rí ní ìbẹ̀rẹ̀ lórí Linux. Wo **Settings → Voice** kí o tó sọ̀rọ̀. Bí gbohùngbohùn bá wà ní pípa, ṣí **Settings → Access**.

### Lo èdè rẹ

Ṣí **Settings → Voice → Language**. Yan **Automatic** fún yíyí èdè, tàbí yan Yorùbá fún àṣẹ ohùn kúkúrú àti ìdáhùn. Kọ `Yi lọ sí ìsàlẹ̀` láti yí ojú ìwé lọ láìlo àwòṣe. Ìbéèrè tó jinlẹ̀ nílò àwòṣe tó mọ Yorùbá.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Àṣẹ inú kọ̀ǹpútà

| Àṣẹ | Àbájáde |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ṣí ètò tó wà lórí ẹ̀rọ. |
| `scroll down` · `scroll up 400` | Yí ojú ìwé lọ lábẹ́ atọ́ka. |
| `click` | Tẹ ibi tí atọ́ka wà. Fi Enter ránṣẹ́. |
| `type Hello` | Kọ “Hello” nínú ètò tó ń ṣiṣẹ́. |
| `press primary+a` | Fi Command+A ránṣẹ́ lórí Mac tàbí Ctrl+A lórí Windows àti Linux. |
| `label Ẹ káàbọ̀` · `label Look here` | Fi àmì ìgbà díẹ̀ hàn. |
| `screenshot` | Fi àwòrán ìbojú rọ́pò ohun tí a ṣe ẹ̀dà rẹ̀. |
| `record 3` | Fi WebM tí kò ní ohùn pamọ́ sí Movies tàbí Videos. Yan ìṣẹ́jú àáyá 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Tẹ **Stop** lórí igi tàbí ní àgbègbè àmì ètò láti parí pínpín kí o tó kọ àṣẹ. <kbd>Esc</kbd> dá iṣẹ́ dúró bí abuja bá ṣiṣẹ́. Tẹ̀ ẹ́ lẹ́ẹ̀kejì láàárín ìṣẹ́jú àáyá kan láti bo igi. Lórí Hyprland ṣètò [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) tàbí ṣiṣẹ́ `opensky --stop`. Ìṣe tó ti ṣẹlẹ̀ kò padà sẹ́yìn.

## Rírà pẹ̀lú ohùn

Nínú fídíò Opensky rí Instax Mini 13 aláwọ̀ pínkì ní JB Hi-Fi, ó ṣí àyẹ̀wò àwọn oníbàárà, ó sì fi kámẹ́rà sínú agbọ̀n nígbà tí a ní kó ṣe bẹ́ẹ̀. Ìdánwò Linux pẹ̀lú GPT-6.3 Astra àti **Fast** gba ìṣẹ́jú àáyá 73. A gé ìdúró kúrò, a fi ohùn ìtàn àti orin kún un.

[![Rírà pẹ̀lú ohùn · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Rírà pẹ̀lú ohùn · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → àwòrán ẹ̀yìn ojú iṣẹ́ tuntun](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → àwòrán ẹ̀yìn ojú iṣẹ́ tuntun**](https://saadkamal.github.io/opensky/#stargazing)

### Àwọn fèrèsé Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Ìfiwéra Opensky àti OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Ìgbàsílẹ̀ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Yan ìsopọ̀ | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Iye owó](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ṣé mo nílò ChatGPT?** Rárá. Àwọn àṣẹ tó wà nínú ètò náà ń ṣiṣẹ́ láìsí àkọọ́lẹ̀. Àwọn iṣẹ́ orí íńtánẹ́ẹ̀tì lè gba àfikún owó.

**Ṣé mo lè fi ohùn pàṣẹ láìsí íńtánẹ́ẹ̀tì?** Bẹ́ẹ̀ ni. **Keep it on this Mac** / **this PC** — Ìkọ̀kọ̀ ni, ọ̀fẹ́ sì ni lẹ́yìn gbígba 1.9 GB sílẹ̀ lẹ́ẹ̀kan. [Àwòṣe inú kọ̀ǹpútà](#local)

**Kí ni mo lè ní kí Opensky ṣe?** “Fi bọ́tìnì tó ń pa ohùn máìkì hàn mí.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Yan ìsopọ̀

| **Settings → Your AI** | Yan ìsopọ̀ |
| --- | --- |
| **Use ChatGPT** | Ó ń lo ètò ChatGPT rẹ. |
| **Keep it on this Mac** / **this PC** | Ìkọ̀kọ̀ ni, ọ̀fẹ́ sì ni lẹ́yìn gbígba 1.9 GB sílẹ̀ lẹ́ẹ̀kan. |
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

## Àwòṣe inú kọ̀ǹpútà

- **Keep it on this Mac** / **this PC** — Ìkọ̀kọ̀ ni, ọ̀fẹ́ sì ni lẹ́yìn gbígba 1.9 GB sílẹ̀ lẹ́ẹ̀kan.
- **Connect your own server** — Lórí Linux, tàbí fún model tìrẹ, bẹ̀rẹ̀ server kí o sì tẹ àdírẹ́sì rẹ̀. Ohùn lórí Linux nílò Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Àṣírí

Gemini Live àti MiniCPM Live ń pín gbohùngbohùn àti ìbojú àkọ́kọ́ bí o bá dákẹ́. MiniCPM ń ṣiṣẹ́ nínú kọ̀ǹpútà, ó sì lè fi fáìlì ìgbà díẹ̀ sílẹ̀ tí ó bá dá dúró lójijì. **Start listening when Opensky opens** ń bẹ̀rẹ̀ pínpín nígbà tí o ṣí ètò náà. Ti fèrèsé àṣírí, kí o sì wo ohun tí àwòṣe ń ṣe. Ó lè yan ibi tí kò tọ́ tàbí gba ọ̀rọ̀ ojú ìwé bí àṣẹ.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Bí ìdáhùn ṣe yára

Nínú ìdánwò, àwọ̀ ẹ̀yìn yí láti búlúù sí pupa nígbà ọ̀rọ̀. Gbogbo ìdáhùn mẹ́jọ sọ pé pupa. Àkókò ìsopọ̀ àti láti òpin ìsọ̀rọ̀ sí ìbéèrè iṣẹ́ jẹ́ 0.83 àti 1.31 s fún Gemini 4 Live, 3.47 àti 1.16 s fún Gemini 3.8 Live ní OpenRouter. A kò ka àkókò títẹ bọ́tìnì. Gemini lè rán [àwòrán kan ní ìṣẹ́jú àáyá kọ̀ọ̀kan](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Ìdánwò [Skydive](https://learn.chatgpt.com/docs/features/skydive) ń ka rírí ìyípadà àti títẹ bọ́tìnì.

Ní M3 Max tó ní 48 GB, Whisper tó ti ṣetán béèrè yíyí ojú ìwé lẹ́yìn 369 ms láti òpin ohùn, àti 309 ms nígbà àtúnṣe. Àwòrán kò ṣe pàtàkì. Àkókò àárín `label` jẹ́ 7.7 ms nínú ìdánwò 20 nígbà tí igi ṣí. Tábìlì ni ìdánwò méje fún àwòṣe kọ̀ọ̀kan, láti àwòrán nínú ìrántí dé ìmúdájú àmì. MiniCPM sọ àwọ̀ tuntun ní ìdánwò mẹ́fà nínú mẹ́fà ní 1.31 s. Nínú ìdánwò míì Memory Saver dín ìrántí tó ga jù láti 11.47 sí 9.89 GiB.

| Àwòṣe tó ń rí àwòrán | Àkókò àárín | Àmì tó dé ibi tí a fẹ́ |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Iye owó

Opensky jẹ́ ọ̀fẹ́. Àṣẹ àti àwòṣe inú kọ̀ǹpútà kò ná owó API. ChatGPT ń lo ìpín Codex. Ìṣírò USD ní àṣẹ 30 tó gba ìṣẹ́jú àáyá mẹ́fà ní wákàtí kan, ìṣe àti ìtẹ̀lé fún àṣẹ kọ̀ọ̀kan, àti ìpàdé tuntun lẹ́yìn àṣẹ mẹ́ta. Ìlà Gemini Live méjì yàtọ̀ ní ìgbà pínpín.

| Ìsopọ̀ | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Ṣíṣe àtúnṣe ìṣòro

Ohùn wà nínú Mac àti Windows. Níbẹ̀, ọ̀rọ̀ rẹ máa ń di ọ̀rọ̀ kíkọ lórí kọ̀ǹpútà rẹ bí o kò bá yí i padà. Nínú ìjíròrò tààrà, ohùn rẹ máa ń lọ sí AI náà. ChatGPT náà máa ń gbọ́ ọ tààrà bí **Turn speech into text on this computer** bá wà ní pípa, bí ó ṣe rí ní ìbẹ̀rẹ̀ lórí Linux. Wo **Settings → Voice** kí o tó sọ̀rọ̀. Bí gbohùngbohùn bá wà ní pípa, ṣí **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Kọ láti inú kóòdù

A kọ ètò, ìdánwò àti àpò ìfisílẹ̀ pẹ̀lú [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) nínú Codex.

Lo Node.js 24 àti npm. Lórí Linux, kọ́kọ́ fi [irinṣẹ́ ojú iṣẹ́](../linux.md) sí ẹ̀rọ.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Ṣiṣẹ́ `npm run check` fún ìdánwò láìsí ayélujára, `npm run smoke` fún ìdánwò ìbojú, àti `npm run test:local -- ollama` fún àwòṣe inú kọ̀ǹpútà. `npm run pack` àti `npm run dist -- --publish never` ń kọ àpò ìfisílẹ̀. `npm run test:gemini` lè fa owó API.

## Ìdásí àti ìwé àṣẹ

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky jẹ́ iṣẹ́ olómìnira lábẹ́ ìwé àṣẹ MIT. O lè lò ó, yí i padà, tàbí ṣe ẹ̀dà tirẹ̀. Kò nílò àkọọ́lẹ̀ Opensky tàbí olupin àdáni. Àwọn iṣẹ́ àti àwòṣe ẹlòmíràn ní òfin tiwọn. Ẹ̀tọ́ ẹ̀dà 2026 Saad Kamal àti àwọn olùkópa Opensky.
