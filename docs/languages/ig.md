[← Asụsụ](README.md) · Igbo · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Ngwa kacha mma nwere koodu mepere emepe iji dochie OpenAI Skydive

**Opensky bụ onye enyemaka AI n’efu maka macOS, Windows na Linux.** Jiri olu ma ọ bụ ederede gwa ya ka o meghee ngwa, pịa bọtịnụ ma ọ bụ pịnye ihe na windo dị iche iche. Jiri [ChatGPT](#connections) site na Codex ma ọ bụ họrọ [Gemini Live](#connections). Iji rụọ ọrụ na-enweghị ịntanetị, jiri [Ollama](#local) na [Whisper](#local).

**[Budata Opensky](#download)** · [Jiri olu zụọ ihe · 33 s](https://saadkamal.github.io/opensky/#demo) · [Malite iji ya](#quick-start) · [Ntụnyere Opensky na OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Jiri olu zụọ ihe · 33 s"></a>
</p>

**“Ị nwere ike igosi m ihe ndị zụrụ ya kwuru?”** Opensky chọpụtara na naanị otu onye dere echiche ya na peeji nke igwefoto pink ahụ, nakwa na ọ na-ekwu maka nke na-acha ọcha.

[Iwu nke kọmputa](#commands) · [Họrọ njikọ](#connections) · [Ụdị AI n’ime kọmputa](#local) · [Oge nzaghachi](#latency) · [Ụgwọ](#costs) · [Wuo ya site na koodu](#build-from-source)

<a id="download"></a>

## Budata Opensky

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistemụ | Budata Opensky | Ntinye |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Mepee DMG, dọkpụrụ Opensky banye **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Gbaa `Setup.exe`. Maka ZIP, wepụ nchekwa ahụ niile ma mepee `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Wụnye [ngwaọrụ desktọpụ](../linux.md), wepụ faịlụ ndị ahụ ma gbaa `./opensky`. Iji gbaa AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

E ji mbinye aka dijitalụ kwado ngwugwu Mac na Windows. Apple kwadoro ngwa Mac na onyonyo diski ahụ. X11 na-eji `xdotool`. Na Omarchy gbasoo ntuziaka Hyprland maka windo na-ese n’elu na ụzọ mkpirisi. Hyprland chọrọ otu ihuenyo na-arụ ọrụ.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Chọọ mmelite na tray ma ọ bụ na **Settings → More → Updates**. Opensky na-ebudata ụdị ọhụrụ site na GitHub otu ugboro n’ụbọchị, wee wụnye ha mgbe i mechiri ya. Jiri aka gị melite `tar.gz`.

<a id="quick-start"></a>

## Malite iji ya

1. Mepee Opensky ma soro nhazi ahụ. Ọ na-anwale maikrofon gị, na-enyere gị aka ịhọrọ AI, ma na-arịọ ikike ọ chọrọ.
2. Ị nweghị akaụntụ? Họrọ **Decide later** ma mechaa nhazi. Mgbe ahụ dee `label Ndewo` na ogwe ahụ ma pịa <kbd>Enter</kbd>. Akara ga-apụta nwa oge. [`open downloads`](../commands.md) na-emepe folda Downloads gị.
3. Opensky na-ajụ tupu o zipụ, zụta, hichapụ, bugharịa ma ọ bụ dekọọ ihe. Pịa ma ọ bụ kwuo **Allow**. Iji kwụọ ụgwọ ma ọ bụ hichapụ, ị ga-apị ya na òké ma ọ bụ pịa igodo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Olu so na Mac na Windows. N’ebe ahụ, a na-agbanwe okwu gị ka ọ bụrụ ederede na kọmputa gị na ndabara. Na mkparịta ụka na-aga n’ihu, olu gị na-aga AI ahụ. ChatGPT na-anụkwa gị ozugbo ma ọ bụrụ na **Turn speech into text on this computer** agbanyụrụ, dịka ọ dị na mbido na Linux. Lelee **Settings → Voice** tupu i kwuo okwu. Ọ bụrụ na agbanyụrụ maikrofon, mepee **Settings → Access**.

### Jiri asụsụ gị

Mepee **Settings → Voice → Language**. Hapụ **Automatic** ka asụsụ gbanwee ma ọ bụ họrọ Igbo maka iwu mkpirikpi na nzaghachi. Nwalee `Pịgharịa gaa na ala` na ụdị AI na-aghọta Igbo. Iwu ndị dị n’okpuru na-arụ ọrụ na-enweghị AI.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Iwu nke kọmputa

| Iwu | Ihe na-eme |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Na-emepe ngwa dịnụ. |
| `scroll down` · `scroll up 400` | Na-akwagharị peeji n’okpuru ihe ntụnye. |
| `click` | Na-pịa ebe ihe ntụnye dị. Zipu na Enter. |
| `type Hello` | Na-ede “Hello” na ngwa na-arụ ọrụ. |
| `press primary+a` | Na-eziga Command+A na Mac ma ọ bụ Ctrl+A na Windows na Linux. |
| `label Ndewo` · `label Look here` | Na-egosi akara nwa oge. |
| `screenshot` | Na-eji onyonyo ihuenyo dochie ihe dị na klipbọọdụ. |
| `record 3` | Na-echekwa WebM na-enweghị ụda na Movies ma ọ bụ Videos. Họrọ sekọnd 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Pịa **Stop** n’ogwe ma ọ bụ n’ebe ngosi iji mechie nkekọrịta tupu ide iwu. <kbd>Esc</kbd> na-akwụsị ọrụ ma ụzọ mkpirisi na-arụ ọrụ. Ịpị ya ọzọ n’ime otu sekọnd na-ezo ogwe. Na Hyprland, dozie [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) ma ọ bụ gbaa `opensky --stop`. Ihe a pịrị ma ọ bụ e dere agaghị alaghachi azụ site na ya.

## Jiri olu zụọ ihe

Na vidiyo Opensky chọtara Instax Mini 13 pink na JB Hi-Fi, mepee nyocha ndị ahịa, tinye igwefoto na nkata mgbe a gwara ya. Nnwale Linux jiri GPT-6.3 Astra na **Fast** were sekọnd 73. E belatara oge ichere ma tinye nkọwa olu na egwu.

[![Jiri olu zụọ ihe · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Jiri olu zụọ ihe · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → ndabere desktọpụ ọhụrụ](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → ndabere desktọpụ ọhụrụ**](https://saadkamal.github.io/opensky/#stargazing)

### Windo Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Ntụnyere Opensky na OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Budata Opensky | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Họrọ njikọ | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ụgwọ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ọ dị m mkpa iji ChatGPT?** Mba. Iwu ndị dị na ngwa ahụ na-arụ ọrụ na-enweghị akaụntụ. Ụfọdụ ọrụ igwe ojii nwere ike ịna-ana ego.

**Enwere m ike iji olu nye iwu na-enweghị ịntanetị?** Ee. **Keep it on this Mac** / **this PC** — Nke nzuzo na n’efu mgbe i budatara 1.9 GB otu ugboro. [Ụdị AI n’ime kọmputa](#local)

**Gịnị ka m nwere ike ịgwa Opensky ka o mee?** “Gosi m bọtịnụ e ji emechi ụda igwe okwu.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Họrọ njikọ

| **Settings → Your AI** | Họrọ njikọ |
| --- | --- |
| **Use ChatGPT** | Ọ na-eji atụmatụ ChatGPT gị. |
| **Keep it on this Mac** / **this PC** | Nke nzuzo na n’efu mgbe i budatara 1.9 GB otu ugboro. |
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

## Ụdị AI n’ime kọmputa

- **Keep it on this Mac** / **this PC** — Nke nzuzo na n’efu mgbe i budatara 1.9 GB otu ugboro.
- **Connect your own server** — Na Linux, ma ọ bụ maka model nke gị, malite sava ma tinye adreesị ya. Olu na Linux chọrọ Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Nzuzo

Gemini Live na MiniCPM Live na-ekekọrịta igwe okwu na ihuenyo mbụ ọbụna mgbe ị gbachiri nkịtị. MiniCPM na-arụ ọrụ n’ime kọmputa, faịlụ nwa oge nwekwara ike ịfọdụrụ ma ọ daa. **Start listening when Opensky opens** na-amalite nkekọrịta ozugbo emepere. Mechie windo nzuzo ma lelee ihe ọ na-eme. Ụdị AI nwere ike họrọ ebe na-ezighị ezi ma ọ bụ ghọta ederede peeji dịka iwu.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Oge nzaghachi

N’ule, agba azụ si na anụnụ anụnụ ghọọ ọbara ọbara n’etiti okwu. Nzaghachi asatọ niile kwuru ọbara ọbara. Oge etiti maka njikọ na site na ngwụcha okwu ruo arịrịọ mbụ bụ 0.83 na 1.31 s na Gemini 4 Live, 3.47 na 1.16 s na Gemini 3.8 Live nke OpenRouter. Ịpị n’onwe ya esoghị. Gemini nwere oke [otu onyonyo kwa sekọnd](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Nnwale [Skydive](https://learn.chatgpt.com/docs/features/skydive) na-atụ oge ịhụ mgbanwe na ịpị.

Na M3 Max nwere 48 GB, Whisper dị njikere rịọrọ ịkwaga peeji 369 ms ka olu kwụsịrị, na 309 ms n’ule ọzọ. Onyonyo adịghị mkpa. Oge etiti `label` bụ 7.7 ms n’ule 20 ogwe ghe oghe. Tebụl nwere nnwale asaa kwa ụdị, site na onyonyo dị na ebe nchekwa ruo nyocha akara. MiniCPM matara agba ọhụrụ ugboro isii n’ime isii na 1.31 s. N’ule ọzọ Memory Saver belatara ebe nchekwa kachasị site na 11.47 ruo 9.89 GiB.

| Ụdị AI na-ahụ onyonyo | Oge etiti | Akara rutere ebe e bu n’obi |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ụgwọ

Opensky bụ n’efu. Iwu kọmputa na ụdị dị n’ime ya enweghị ụgwọ API. ChatGPT na-eji oke Codex. Atụmatụ USD gụnyere iwu 30 nke sekọnd isii n’otu awa, otu ihe na nzaghachi ọzọ n’iwu ọ bụla, na nnọkọ ọhụrụ kwa iwu atọ. Ogologo oge nkekọrịta dị iche n’ahịrị Gemini Live abụọ ahụ.

| Njikọ | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Idozi nsogbu

Olu so na Mac na Windows. N’ebe ahụ, a na-agbanwe okwu gị ka ọ bụrụ ederede na kọmputa gị na ndabara. Na mkparịta ụka na-aga n’ihu, olu gị na-aga AI ahụ. ChatGPT na-anụkwa gị ozugbo ma ọ bụrụ na **Turn speech into text on this computer** agbanyụrụ, dịka ọ dị na mbido na Linux. Lelee **Settings → Voice** tupu i kwuo okwu. Ọ bụrụ na agbanyụrụ maikrofon, mepee **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Wuo ya site na koodu

E ji [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) na Codex wuo ngwa, nnwale na ngwugwu.

Jiri Node.js 24 na npm. Na Linux buru ụzọ wụnye [ngwaọrụ desktọpụ](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Gbaa `npm run check` maka usoro na ule na-enweghị ịntanetị, `npm run smoke` maka ule ihuenyo na `npm run test:local -- ollama` maka ụdị AI nke kọmputa. `npm run pack` na `npm run dist -- --publish never` na-ewu ngwugwu. `npm run test:gemini` nwere ike ibute ụgwọ API.

## Onyinye na ikike

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky bụ ọrụ nọọrọ onwe ya n’okpuru ikikere MIT. Ị nwere ike iji ya, gbanwee ya ma mee nke gị. Achọghị akaụntụ Opensky ma ọ bụ sava nzuzo. Ụdị na ọrụ ndị ọzọ nwere usoro nke ha. Ikike nwebisiinka 2026 Saad Kamal na ndị nyere aka na Opensky.
