[← Mitauro](README.md) · chiShona · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Chirongwa chakanakisisa chine kodhi yakavhurika chinotsiva OpenAI Skydive

**Opensky mubatsiri weAI wepachena pa macOS, Windows neLinux.** Muudze nezwi kana kunyora kuti avhure mapurogiramu, adzvanye mabhatani uye anyore mumahwindo akasiyana. Shandisa [ChatGPT](#connections) kuburikidza neCodex kana sarudza [Gemini Live](#connections). Kana usina indaneti, shandisa [Ollama](#local) ne[Whisper](#local).

**[Dhaunirodha](#download)** · [Kutenga nezwi · 33 s](https://saadkamal.github.io/opensky/#demo) · [Kutanga kushandisa](#quick-start) · [Kuenzanisa Opensky neOpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Kutenga nezwi · 33 s"></a>
</p>

**“Ungandiratidza zvakataurwa nevatengi here?”** Opensky inoona kuti mashoko emutengi mumwe chete ari papeji yekamera yepingi anotaura nezvekamera chena.

[Mirayiro yemukombiyuta](#commands) · [Sarudza chinobatanidza](#connections) · [Modhi dzemukombiyuta](#local) · [Kukurumidza kupindura](#latency) · [Mari](#costs) · [Kuvaka nekodhi](#build-from-source)

<a id="download"></a>

## Dhaunirodha

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sisitimu | Dhaunirodha | Kuisa |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Vhura DMG wokwevera Opensky mu **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Mhanyisa `Setup.exe`. PaZIP buritsa forodha yose wovhura `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Isa [maturusi edesktop](../linux.md), buritsa mafaira womhanyisa `./opensky`. Kumhanyisa AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Mapakeji eMac neWindows ane siginicha yedhijitari. Apple yakasimbisa app yeMac nemufananidzo wedhisiki. X11 inoshandisa `xdotool`. PaOmarchy tevera gwara reHyprland kuti bha riyangarare uye uise mapfupiso. Hyprland inoda chidzitiro chimwe chinoshanda.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Tsvaga zvitsva mutray kana pa **Settings → More → Updates**. Opensky inotora mavhezheni matsva kuGitHub kamwe pazuva, uye inoaisa paunoivhara. Vandudza `tar.gz` iwe pachako.

<a id="quick-start"></a>

## Kutanga kushandisa

1. Vhura Opensky wotevera kugadzirisa. Inoyedza maikorofoni yako, inokubatsira kusarudza AI, uye inokumbira mvumo yainoda.
2. Hauna account? Sarudza **Decide later** wopedza kugadzirisa. Wobva wanyora `label Mhoro` mubhaa wodzvanya <kbd>Enter</kbd>. Chiratidzo chinoonekwa kwenguva pfupi. [`open downloads`](../commands.md) inovhura folda yeDownloads.
3. Opensky inobvunza isati yatumira, yatenga, yadzima, yafambisa kana kurekodha chinhu. Dzvanya kana kuti taura **Allow**. Kuti ubhadhare kana kudzima, unofanira kudzvanya nembeva kana makiyi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Inzwi rinosanganisirwa paMac neWindows. Ipapo, zvaunotaura zvinowanzoshandurwa kuita mavara pakombiyuta yako. Muhurukuro yepanguva iyoyo, inzwi rako rinoenda kuAI iyoyo. ChatGPT inokunzwawo zvakananga kana **Turn speech into text on this computer** yakadzimwa, sezvazviri pakutanga paLinux. Tarisa **Settings → Voice** usati wataura. Kana maikorofoni yakadzimwa, vhura **Settings → Access**.

### Shandisa mutauro wako

Vhura **Settings → Voice → Language**. Shandisa **Automatic** kuchinja mitauro kana sarudza chiShona. Kuti uedze modhi inonzwisisa chiShona, nyora `Chii chiri pachidzitiro?`. Mirayiro iri pasi inoshanda pasina modhi.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Mirayiro yemukombiyuta

| Murayiro | Zvinoitika |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Inovhura app iripo. |
| `scroll down` · `scroll up 400` | Inofambisa peji pasi pechinongedzo. |
| `click` | Inodzvanya pane chinongedzo. Tumira neEnter. |
| `type Hello` | Inonyora “Hello” muapp iri kushanda. |
| `press primary+a` | Inotumira Command+A paMac kana Ctrl+A paWindows neLinux. |
| `label Mhoro` · `label Look here` | Inoratidza chinyorwa chenguva pfupi. |
| `screenshot` | Inotsiva zviri muclipboard nemufananidzo wechidzitiro. |
| `record 3` | Inochengeta WebM isina ruzha muMovies kana Videos. Sarudza masekonzi 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dzvanya **Stop** mubha kana mutireyi kuti upedze kugovera usati wanyora murayiro. <kbd>Esc</kbd> inomisa basa kana chidimburiso chichishanda. Kudzvanya kechipiri musekondi imwe kunovanza bha. PaHyprland ronga [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) kana mhanyisa `opensky --stop`. Zvakatotumirwa zvinoramba zviripo.

## Kutenga nezwi

Muvhidhiyo Opensky yakatsvaga Instax Mini 13 yepingi paJB Hi-Fi, ikavhura ongororo, ikawedzera kamera mudengu payakakumbirwa. Muedzo weLinux neGPT-6.3 Astra mu **Fast** wakatora masekonzi 73. Kumirira kwakapfupiswa uye kwakawedzerwa rondedzero nemimhanzi.

[![Kutenga nezwi · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Kutenga nezwi · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → mufananidzo mutsva wedesktop](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → mufananidzo mutsva wedesktop**](https://saadkamal.github.io/opensky/#stargazing)

### Mahwindo eOpensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Kuenzanisa Opensky neOpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Dhaunirodha | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Sarudza chinobatanidza | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Mari](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ndinofanira kushandisa ChatGPT here?** Kwete. Mirayiro iri muchirongwa inoshanda usina akaundi. Masevhisi epaindaneti anogona kubhadharisa imwe mari.

**Ndingapa mirayiro nezwi pasina indaneti here?** Hongu. **Keep it on this Mac** / **this PC** — Zvakavanzika uye zvemahara mushure mekudhaunirodha 1.9 GB kamwe chete. [Modhi dzemukombiyuta](#local)

**Chii chandingakumbira Opensky kuti iite?** “Ndiratidze bhatani rekudzima maikorofoni.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Sarudza chinobatanidza

| **Settings → Your AI** | Sarudza chinobatanidza |
| --- | --- |
| **Use ChatGPT** | Inoshandisa chirongwa chako cheChatGPT. |
| **Keep it on this Mac** / **this PC** | Zvakavanzika uye zvemahara mushure mekudhaunirodha 1.9 GB kamwe chete. |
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

## Modhi dzemukombiyuta

- **Keep it on this Mac** / **this PC** — Zvakavanzika uye zvemahara mushure mekudhaunirodha 1.9 GB kamwe chete.
- **Connect your own server** — PaLinux, kana kumodeli yako, tangisa server woisa kero yayo. Inzwi paLinux rinoda Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Zvakavanzika

Gemini Live neMiniCPM Live zvinogovera maikorofoni nechidzitiro chikuru kunyange wakanyarara. MiniCPM inoshanda mukombiyuta uye inogona kusiya mafaira enguva pfupi kana yakundikana. **Start listening when Opensky opens** inotanga kugovera paunovhura. Vhara mahwindo ane zvakavanzika uye tarisa zviito. Modhi inogona kusarudza bhatani risiri iro kana kufunga kuti zvinyorwa zvepeji mirayiro.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Kukurumidza kupindura

Muyedzo, mavara akachinja kubva kubhuruu kuenda kutsvuku pakati pekutaura. Mhinduro sere dzakati tsvuku. Kubatana uye kubva pakuguma kwezwi kusvika pakukumbira chiito zvakatora 0.83 ne1.31 s muGemini 4 Live, 3.47 ne1.16 s muGemini 3.8 Live yeOpenRouter. Kudzvanya hakuna kuverengwa. Gemini inotumira [mufananidzo mumwe pasekondi](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Muyedzo we [Skydive](https://learn.chatgpt.com/docs/features/skydive) unoverenga kuona shanduko nekudzvanya.

PaM3 Max ine 48 GB, Whisper yakagadzirira yakakumbira kufambisa peji pa369 ms kubva pakupedzisira kwezwi, ne309 ms pakudzokorora. Haina kuda mufananidzo. `label` yakatora 7.7 ms pakati pemiedzo 20 bha rakavhurika. Tafura ine miyedzo minomwe pamodhi kubva pamufananidzo mundangariro kusvika pakutarisa chiratidzo. MiniCPM yakaziva ruvara rutsva mumiedzo mitanhatu pane mitanhatu pa1.31 s. Memory Saver yakadzikisa ndangariro kubva pa11.47 kusvika 9.89 GiB mune mumwe muedzo.

| Modhi yemifananidzo | Nguva yepakati | Zviratidzo zvarova chinangwa |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Mari

Opensky ndeyemahara. Mirayiro nemodhi dzemukombiyuta hazvina muripo weAPI. ChatGPT inoshandisa mugove weCodex. Fungidziro yeUSD inoti mirayiro 30 ine masekonzi matanhatu paawa, chiito nekutevera pamurayiro, nechikamu chitsva pamirayiro mitatu. Mitsara miviri yeGemini Live inosiyana nenguva yokugovera.

| Chinobatanidza | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kugadzirisa matambudziko

Inzwi rinosanganisirwa paMac neWindows. Ipapo, zvaunotaura zvinowanzoshandurwa kuita mavara pakombiyuta yako. Muhurukuro yepanguva iyoyo, inzwi rako rinoenda kuAI iyoyo. ChatGPT inokunzwawo zvakananga kana **Turn speech into text on this computer** yakadzimwa, sezvazviri pakutanga paLinux. Tarisa **Settings → Voice** usati wataura. Kana maikorofoni yakadzimwa, vhura **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Kuvaka nekodhi

Chirongwa, miedzo nemapakeji zvakagadzirwa muCodex ne [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Shandisa Node.js 24 nenpm. PaLinux tanga ne [maturusi edesktop](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Shandisa `npm run check` kuongorora fomati nemiedzo isina indaneti, `npm run smoke` pamuedzo wechidzitiro uye `npm run test:local -- ollama` pamodhi yemukombiyuta. `npm run pack` ne `npm run dist -- --publish never` zvinovaka mapakeji. `npm run test:gemini` inogona kubhadharisa API.

## Mupiro nerezinesi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ipurojekiti yakazvimirira ine rezinesi reMIT. Unogona kuishandisa, kuichinja kana kuita kopi yako. Hapadiwi akaundi yeOpensky kana sevha yakavanzika. Mamwe mamodhi nemasevhisi ane mitemo yawo. Kodzero dzekutsikisa 2026 Saad Kamal nevabatsiri veOpensky.
