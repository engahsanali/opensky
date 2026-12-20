[← Indimi](README.md) · Ikinyarwanda · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Porogaramu ifite kode ifunguye irusha izindi gusimbura OpenAI Skydive

**Opensky ni umufasha wa AI w’ubuntu kuri macOS, Windows na Linux.** Ukoresheje ijwi cyangwa inyandiko, musabe gufungura porogaramu, gukanda kuri buto no kwandika mu madirishya atandukanye. Koresha [ChatGPT](#connections) unyuze kuri Codex cyangwa uhitemo [Gemini Live](#connections). Ukoresheje [Ollama](#local) na [Whisper](#local) ushobora gukora udafite interineti.

**[Kumanura](#download)** · [Kugura ukoresheje ijwi · 33 s](https://saadkamal.github.io/opensky/#demo) · [Gutangiza](#quick-start) · [Itandukaniro rya Opensky na OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Kugura ukoresheje ijwi · 33 s"></a>
</p>

**“Wanyereka ibyo abaguzi bavuze?”** Opensky ibona ko igitekerezo cyonyine kiri ku rupapuro rwa kamera y’iroza kivuga kuri kamera y’umweru.

[Amabwiriza ya mudasobwa](#commands) · [Guhitamo ihuriro](#connections) · [Moderi zikora kuri mudasobwa](#local) · [Umuvuduko w’igisubizo](#latency) · [Ibiciro](#costs) · [Kubaka ukoresheje kode](#build-from-source)

<a id="download"></a>

## Kumanura

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sisitemu | Kumanura | Gushyiramo |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Fungura DMG ukurure Opensky uyishyire muri **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Koresha `Setup.exe`. Kuri ZIP, pakurura ububiko bwose ukore `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Shyiramo [ibikoresho bya mudasobwa](../linux.md), upakurure dosiye ukore `./opensky`. Gutangira AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Amadosiye ya Mac na Windows yashyizweho umukono wa mudasobwa. Apple yemeje porogaramu ya Mac n’ishusho ya disiki. X11 ikoresha `xdotool`. Kuri Omarchy kurikiza amabwiriza ya Hyprland kugira ngo umurongo ugume hejuru kandi ushyireho amahinanzira. Hyprland ikenera ekara imwe ikora.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Shakira amavugurura muri tray cyangwa muri **Settings → More → Updates**. Opensky ikura verisiyo nshya kuri GitHub rimwe ku munsi, ikazishyiramo iyo uyifunze. Vugurura `tar.gz` wowe ubwawe.

<a id="quick-start"></a>

## Gutangiza

1. Fungura Opensky ukurikize igenamiterere. Igerageza mikoro yawe, igufasha guhitamo AI, kandi isaba uburenganzira ikeneye.
2. Nta konti ufite? Hitamo **Decide later** urangize igenamiterere. Hanyuma wandike `label Muraho` mu murongo ukande <kbd>Enter</kbd>. Akarango kagaragara akanya gato. [`open downloads`](../commands.md) ifungura ububiko bwa Downloads.
3. Opensky ibaza mbere yo kohereza, kugura, gusiba, kwimura cyangwa gufata amashusho y’ikintu. Kanda cyangwa uvuge **Allow**. Kwishyura cyangwa gusiba bisaba gukanda n’imbeba cyangwa ku mfunguzo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Ijwi ririmo kuri Mac na Windows. Aho, ibyo uvuga bisanzwe bihinduka inyandiko kuri mudasobwa yawe. Mu kiganiro cy’ako kanya, ijwi ryawe rijya kuri iyo AI. ChatGPT na yo irakumva mu buryo butaziguye iyo **Turn speech into text on this computer** izimije, nk’uko biba bimeze mu ntangiriro kuri Linux. Reba **Settings → Voice** mbere yo kuvuga. Niba mikoro izimije, fungura **Settings → Access**.

### Koresha ururimi rwawe

Fungura **Settings → Voice → Language**. Koresha **Automatic** guhindura indimi cyangwa uhitemo Ikinyarwanda. Gerageza `Ni iki kiri kuri ekara?` kuri moderi yumva Ikinyarwanda. Amabwiriza ari hasi akora nta moderi.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Amabwiriza ya mudasobwa

| Itegeko | Igikorwa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ifungura porogaramu ihari. |
| `scroll down` · `scroll up 400` | Izamura cyangwa imanura ahari akambi. |
| `click` | Ikanda aho akambi kari. Ohereza na Enter. |
| `type Hello` | Yandika “Hello” muri porogaramu ikora. |
| `press primary+a` | Yohereza Command+A kuri Mac cyangwa Ctrl+A kuri Windows na Linux. |
| `label Muraho` · `label Look here` | Yerekana inyandiko y’igihe gito. |
| `screenshot` | Ishyira ifoto mu bubiko bw’ibyakoporowe. |
| `record 3` | Ibika WebM itavuga muri Movies cyangwa Videos. Hitamo amasegonda 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kanda **Stop** ku murongo cyangwa mu gace ka sisitemu kugira ngo urangize gusangira mbere yo kwandika. <kbd>Esc</kbd> ihagarika umurimo niba ihinanzira rikora. Kuyikanda bwa kabiri mu isegonda bihisha umurongo. Kuri Hyprland koresha [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) cyangwa `opensky --stop`. Igikorwa cyabaye kigumaho.

## Kugura ukoresheje ijwi

Muri videwo Opensky yabonye Instax Mini 13 y’iroza kuri JB Hi-Fi, ifungura ibitekerezo by’abaguzi, ishyira kamera mu gatebo ibisabwe. Linux hamwe na GPT-6.3 Astra muri **Fast** byafashe amasegonda 73. Ibihe byo gutegereza byagabanyijwe, hongerwamo ijwi n’umuziki.

[![Kugura ukoresheje ijwi · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Kugura ukoresheje ijwi · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → ishusho nshya y’inyuma ya mudasobwa](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → ishusho nshya y’inyuma ya mudasobwa**](https://saadkamal.github.io/opensky/#stargazing)

### Amadirishya ya Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Itandukaniro rya Opensky na OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Kumanura | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Guhitamo ihuriro | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ibiciro](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Nkeneye ChatGPT?** Oya. Amabwiriza asanzwe muri porogaramu akora nta konti. Serivisi zo kuri interineti zishobora kwishyuza amafaranga y’inyongera.

**Nshobora gukoresha ijwi nta interineti?** Yego. **Keep it on this Mac** / **this PC** — Ni ibanga kandi ni ubuntu nyuma yo gukurura 1.9 GB inshuro imwe. [Moderi zikora kuri mudasobwa](#local)

**Ni iki nasaba Opensky?** “Nyereka buto yo kuzimya mikoro.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Guhitamo ihuriro

| **Settings → Your AI** | Guhitamo ihuriro |
| --- | --- |
| **Use ChatGPT** | Ikoresha ifatabuguzi ryawe rya ChatGPT. |
| **Keep it on this Mac** / **this PC** | Ni ibanga kandi ni ubuntu nyuma yo gukurura 1.9 GB inshuro imwe. |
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

## Moderi zikora kuri mudasobwa

- **Keep it on this Mac** / **this PC** — Ni ibanga kandi ni ubuntu nyuma yo gukurura 1.9 GB inshuro imwe.
- **Connect your own server** — Kuri Linux, cyangwa kuri moderi yawe bwite, tangiza seriveri wandike aderesi yayo. Ijwi kuri Linux rikenera Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Ibanga

Gemini Live na MiniCPM Live bisangira mikoro na ekara nkuru n’iyo ucecetse. MiniCPM ikorera kuri mudasobwa, ikaba yasiga amadosiye y’igihe gito iramutse ihagaze gitunguranye. **Start listening when Opensky opens** itangira gusangira porogaramu ifunguwe. Funga amadirishya y’ibanga kandi ukurikirane ibikorwa. Moderi ishobora kwibeshya kuri buto cyangwa gufata amagambo yo ku rupapuro nk’amabwiriza.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Umuvuduko w’igisubizo

Mu igerageza, inyuma yahindutse iva ku bururu iba umutuku mu gihe cy’ijwi. Ibisubizo umunani byose byavuze umutuku. Igihe cyo guhuza n’icyo kuva ijwi rirangiye kugeza ku cyifuzo cya mbere byari 0.83 na 1.31 s kuri Gemini 4 Live, 3.47 na 1.16 s kuri Gemini 3.8 Live ya OpenRouter. Gukanda ntibyabazwe. Gemini yohereza [ifoto imwe mu isegonda](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Igerageza rya [Skydive](https://learn.chatgpt.com/docs/features/skydive) ribara kubona impinduka no gukanda.

Kuri M3 Max ya 48 GB, Whisper yiteguye yasabye kumanura ekara nyuma ya 369 ms uhereye ku jwi rya nyuma, na 309 ms isubiwemo. Ifoto ntiyakenewe. `label` yagize hagati ya 7.7 ms mu magerageza 20 umurongo ufunguye. Imbonerahamwe irimo igerageza ririndwi kuri moderi, kuva ku ifoto mu bubiko bw’igihe gito kugeza kugenzura ikimenyetso. MiniCPM yatahuye ibara rishya inshuro esheshatu kuri esheshatu muri 1.31 s. Mu kindi igerageza Memory Saver yagabanyije ububiko bwakoreshejwe cyane kuva kuri 11.47 kugera kuri 9.89 GiB.

| Moderi y’amashusho | Igihe cyo hagati | Ibimenyetso byageze neza |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ibiciro

Opensky ni ubuntu. Amabwiriza na moderi bya mudasobwa nta kiguzi cya API. ChatGPT ikoresha umugabane wa Codex. Ikigereranyo cya USD gikoresha amabwiriza 30 y’amasegonda atandatu mu isaha, igikorwa no gukurikirana kuri buri bwiriza, n’isomo rishya nyuma y’amabwiriza atatu. Imirongo ya Gemini Live itandukaniye ku gihe cyo gusangira.

| Ihuriro | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Gukemura ibibazo

Ijwi ririmo kuri Mac na Windows. Aho, ibyo uvuga bisanzwe bihinduka inyandiko kuri mudasobwa yawe. Mu kiganiro cy’ako kanya, ijwi ryawe rijya kuri iyo AI. ChatGPT na yo irakumva mu buryo butaziguye iyo **Turn speech into text on this computer** izimije, nk’uko biba bimeze mu ntangiriro kuri Linux. Reba **Settings → Voice** mbere yo kuvuga. Niba mikoro izimije, fungura **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Kubaka ukoresheje kode

Porogaramu, ibizamini n’amapaki byakozwe muri Codex na [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Koresha Node.js 24 na npm. Kuri Linux banza ushyiremo [ibikoresho bya mudasobwa](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Koresha `npm run check` kugenzura kode no gukora ibizamini nta interineti, `npm run smoke` kugerageza ibishushanyo, na `npm run test:local -- ollama` kuri moderi ya mudasobwa. `npm run pack` na `npm run dist -- --publish never` byubaka amapaki. `npm run test:gemini` ishobora kwishyurwa kuri API.

## Uruhare n’uruhushya

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ni umushinga wigenga ufite uruhushya rwa MIT. Ushobora kuwukoresha, kuwuhindura cyangwa gukora kopi yawe. Nta konti ya Opensky cyangwa seriveri yihariye bisabwa. Serivisi na moderi by’abandi bifite amategeko yabyo. Uburenganzira 2026 Saad Kamal n’abaterankunga ba Opensky.
