[← Iilwimi](README.md) · isiXhosa · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Eyona nkqubo ivulelekileyo inokuthatha indawo ye-OpenAI Skydive

**IOpensky ngumncedisi we-AI wasimahla we-macOS, Windows ne-Linux.** Mcele ngelizwi okanye ngokubhala ukuba avule ii-app, acofe amaqhosha aze achwetheze kwiifestile ezahlukeneyo. Sebenzisa i[ChatGPT](#connections) ngeCodex okanye ukhethe i[Gemini Live](#connections). Ukuba awunayo i-intanethi, sebenzisa i[Ollama](#local) ne[Whisper](#local).

**[Khuphela](#download)** · [Thenga ngelizwi · 33 s](https://saadkamal.github.io/opensky/#demo) · [Qalisa ukusebenzisa](#quick-start) · [Umahluko phakathi kweOpensky neOpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Thenga ngelizwi · 33 s"></a>
</p>

**“Ungandibonisa izimvo zabathengi?”** I-Opensky iphawula ukuba ekuphela koluvo olukwiphepha lekhamera epinki lumalunga nekhamera emhlophe.

[Imiyalelo yasekhompyutheni](#commands) · [Khetha uqhagamshelwano](#connections) · [Iimodeli zasekhompyutheni](#local) · [Isantya sokuphendula](#latency) · [Iindleko](#costs) · [Yakha ngekhowudi yemvelaphi](#build-from-source)

<a id="download"></a>

## Khuphela

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Inkqubo | Khuphela | Ufakelo |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Vula i-DMG, utsalele i-Opensky kwifolda ethi **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Qalisa i-`Setup.exe`. Ukuba ukhethe i-ZIP, khupha yonke ifolda uze uvule i-`Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Faka [izixhobo zedesktop](../linux.md), khupha iifayile uze usebenzise `./opensky`. Ukuqalisa i-AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Iipakethe zeMac neWindows zisayiniwe. I-Apple iqinisekise usetyenziso lweMac nomfanekiso wediski. I-X11 isebenzisa `xdotool`. Kwi-Omarchy landela isikhokelo seHyprland sokwenza ibha idade nokuseta iindlela ezimfutshane. IHyprland ifuna isikrini esinye esisebenzayo.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Khangela uhlaziyo kwi-tray okanye ku-**Settings → More → Updates**. I-Opensky ithatha iinguqulelo ezintsha kwiGitHub kanye ngosuku, izifake xa uyivala. Zihlaziyele ngokwakho i-`tar.gz`.

<a id="quick-start"></a>

## Qalisa ukusebenzisa

1. Vula i-Opensky ulandele ukuseta. Ivavanya imakrofoni yakho, ikuncede ukhethe i-AI, ize icele imvume eyifunayo.
2. Awunayo iakhawunti? Khetha **Decide later** uze ugqibe ukuseta. Emva koko chwetheza `label Molo` kwibha ucofe u-<kbd>Enter</kbd>. Ileyibhile ivela okomzuzwana. [`open downloads`](../commands.md) ivula ifolda yeDownloads.
3. I-Opensky iyabuza phambi kokuba ithumele, ithenge, icime, ihambise okanye irekhode into. Cofa okanye uthi **Allow**. Ukuhlawula okanye ukucima kufuna ucofe ngemouse okanye izitshixo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Ilizwi liquka kwiMac nakwiWindows. Apho, intetho yakho ngokuqhelekileyo iguqulwa ibe ngumbhalo kwikhompyutha yakho. Kwincoko ephilayo, ilizwi lakho liya kuloo AI. IChatGPT nayo ikuva ngokuthe ngqo ukuba **Turn speech into text on this computer** icimile, njengoko kunjalo ekuqaleni kwiLinux. Jonga **Settings → Voice** ngaphambi kokuthetha. Ukuba imakrofoni icimile, vula **Settings → Access**.

### Sebenzisa ulwimi lwakho

Vula **Settings → Voice → Language**. Shiya **Automatic** xa utshintsha iilwimi okanye khetha isiXhosa kwimiyalelo emifutshane neempendulo. Chwetheza `Skrolela ezantsi` ukuskrola ngaphandle kwemodeli. Imibuzo enzima ifuna imodeli eqonda isiXhosa.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Imiyalelo yasekhompyutheni

| Umyalelo | Isiphumo |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ivula usetyenziso olukhoyo. |
| `scroll down` · `scroll up 400` | Iskrola ngaphantsi kwesalathisi. |
| `click` | Icofa kwisalathisi. Thumela ngo-Enter. |
| `type Hello` | Ichwetheza “Hello” kwinkqubo esebenzayo. |
| `press primary+a` | Ithumela Command+A kwiMac okanye Ctrl+A kwiWindows neLinux. |
| `label Molo` · `label Look here` | Ibonisa ileyibhile yethutyana. |
| `screenshot` | Ibeka umfanekiso wesikrini endaweni yombhalo webhodi eqhotyoshwayo. |
| `record 3` | Igcina i-WebM ethe cwaka kwiMovies okanye Videos. Khetha imizuzwana eyi-1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Cofa **Stop** ebharini okanye kwitreyi ukuvala umsinga ngaphambi kokuchwetheza umyalelo wasekhompyutheni. <kbd>Esc</kbd> imisa umsebenzi xa isinqumli sisebenza. Ukuyicofa kwakhona ngomzuzwana omnye kufihla ibha. KwiHyprland seta [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) okanye sebenzisa `opensky --stop`. Ukucofa okanye ukubhala osekwenzekile kuhlala kunjalo.

## Thenga ngelizwi

Kumboniso iOpensky yafumana i-Instax Mini 13 epinki kwi-JB Hi-Fi, yavula uphononongo, yafaka ikhamera kwibhaskithi xa iceliwe. Umsebenzi weLinux nge-GPT-6.3 Astra ne-**Fast** uthathe imizuzwana engama-73. Ukulinda kusikiwe, kongezwa ilizwi nomculo.

[![Thenga ngelizwi · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Thenga ngelizwi · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → umfanekiso omtsha wedesktop](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → umfanekiso omtsha wedesktop**](https://saadkamal.github.io/opensky/#stargazing)

### Iifestile zeOpensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Umahluko phakathi kweOpensky neOpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Khuphela | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Khetha uqhagamshelwano | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Iindleko](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ngaba ndiyayidinga iChatGPT?** Hayi. Imiyalelo eyakhelwe ngaphakathi isebenza ngaphandle kweakhawunti. Iinkonzo zelifu zisenokubiza imali eyongezelelweyo.

**Ndingasebenzisa ilizwi ngaphandle kweintanethi?** Ewe. **Keep it on this Mac** / **this PC** — Iyimfihlo kwaye simahla emva kokukhuphela i-1.9 GB kube kanye. [Iimodeli zasekhompyutheni](#local)

**Ndingacela ntoni kwiOpensky?** “Ndibonise iqhosha lokuthulisa imayikrofoni.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Khetha uqhagamshelwano

| **Settings → Your AI** | Khetha uqhagamshelwano |
| --- | --- |
| **Use ChatGPT** | Isebenzisa isicwangciso sakho seChatGPT. |
| **Keep it on this Mac** / **this PC** | Iyimfihlo kwaye simahla emva kokukhuphela i-1.9 GB kube kanye. |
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

## Iimodeli zasekhompyutheni

- **Keep it on this Mac** / **this PC** — Iyimfihlo kwaye simahla emva kokukhuphela i-1.9 GB kube kanye.
- **Connect your own server** — KwiLinux, okanye kwimodeli yakho, qalisa iseva ufake idilesi yayo. Ilizwi kwiLinux lifuna iWhisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Ubumfihlo

IGemini Live neMiniCPM Live zabelana ngemayikhrofoni nesikrini esiphambili nasekuthuleni. IMiniCPM yenza oku kwikhompyutha yakho kwaye inokushiya iifayile zethutyana xa iye yaphazamiseka. **Start listening when Opensky opens** iqala ukwabelana xa uvula. Vala iifestile zabucala uze ujonge amanyathelo. Imodeli inokukhetha iqhosha elingelilo okanye ithathe umbhalo wephepha njengomyalelo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Isantya sokuphendula

Kwisikrini sovavanyo umbala watshintsha ukusuka koluhlaza okwesibhakabhaka ukuya kobomvu ngexesha lentetho. Zonke iimpendulo ezisibhozo zathi ubomvu. Uqhagamshelo nexesha ukusuka ekupheleni kwentetho kude kube sisicelo sokuqala zathatha 0.83 no-1.31 s kwiGemini 4 Live kunye no-3.47 no-1.16 s kwiGemini 3.8 Live ngeOpenRouter. Ukucofa akubalwa. IGemini ithumela [isakhelo esinye ngomzuzwana](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Uvavanyo lwe[Skydive](https://learn.chatgpt.com/docs/features/skydive) lubala ukubona utshintsho nokucofa.

KwiM3 Max ene-48 GB, iWhisper esele ilungile icele ukuskrola emva kwe-369 ms ukusuka kwisandi sokugqibela, emva kwe-309 ms kuphinda. Umfanekiso awufunekanga. `label` ithathe i-7.7 ms embindini weemvavanyo ezingama-20 ibha ivuliwe. Itheyibhile ibala imizamo esixhenxe ngemodeli, ukusuka kumfanekiso kwimemori ukuya kujongo lophawu. IMiniCPM ichonge umbala omtsha izihlandlo ezintandathu kwezintandathu kwi-1.31 s. IMemory Saver yehlise eyona memori isetyenzisiweyo isuka kwi-11.47 isiya kwi-9.89 GiB kolunye uvavanyo.

| Imodeli yemifanekiso | Ixesha eliphakathi | Amanqaku akwindawo efanelekileyo |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Iindleko

I-Opensky isimahla. Imiyalelo neemodeli zasekhompyutheni azinantlawulo ye-API. IChatGPT isebenzisa isabelo seCodex. Uqikelelo lwe-USD lusebenzisa imiyalelo engama-30 yemizuzwana emithandathu ngeyure, inyathelo nokulandelela ngomyalelo, neseshoni entsha emva kwemiyalelo emithathu. Imiqolo emibini yeGemini Live yahluke ngexesha lokwabelana.

| Uqhagamshelwano | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Sombulula iingxaki

Ilizwi liquka kwiMac nakwiWindows. Apho, intetho yakho ngokuqhelekileyo iguqulwa ibe ngumbhalo kwikhompyutha yakho. Kwincoko ephilayo, ilizwi lakho liya kuloo AI. IChatGPT nayo ikuva ngokuthe ngqo ukuba **Turn speech into text on this computer** icimile, njengoko kunjalo ekuqaleni kwiLinux. Jonga **Settings → Voice** ngaphambi kokuthetha. Ukuba imakrofoni icimile, vula **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Yakha ngekhowudi yemvelaphi

Inkqubo, iimvavanyo neepakethe zenziwe nge-[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) kwi-Codex.

Sebenzisa iNode.js 24 ne-npm. KwiLinux faka [izixhobo zedesktop](../linux.md) kuqala.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Sebenzisa `npm run check` kwifomathi neemvavanyo zangaphandle kwe-intanethi, `npm run smoke` kuvavanyo lwesikrini, `npm run test:local -- ollama` kwimodeli yasekhaya. `npm run pack` ne-`npm run dist -- --publish never` zakha iipakethe. `npm run test:gemini` ingabiza imali ye-API.

## Igalelo nelayisenisi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

I-Opensky yiprojekthi ezimeleyo enelayisenisi ye-MIT. Ungayisebenzisa, uyitshintshe, wenze ikopi yakho. Akukho akhawunti yeOpensky okanye iseva yabucala efunekayo. Iinkonzo zangaphandle zinemigaqo yazo. Ilungelo lokushicilela 2026 Saad Kamal nabaxhasi beOpensky.
