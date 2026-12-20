[← Minɔkɔ](README.md) · Lingála · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Programɛ ya malamu koleka oyo ekoki kozwa esika ya OpenAI Skydive mpe oyo code na yango ezali polele

**Opensky ezali mosungi ya AI ya ofele mpo na macOS, Windows mpe Linux.** Na mongongo to na makomi, sɛngá yango efungola baprogramɛ, efinya babutɔ to ekoma na maninisa ndenge na ndenge. Salelá [ChatGPT](#connections) na nzela ya Codex to poná [Gemini Live](#connections). Soki ozali na internet te, salelá [Ollama](#local) mpe [Whisper](#local).

**[Kozwa Opensky](#download)** · [Kosomba na mongongo · 33 s](https://saadkamal.github.io/opensky/#demo) · [Kobanda kosalela](#quick-start) · [Bokeseni kati na Opensky mpe OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Kosomba na mongongo · 33 s"></a>
</p>

**“Okoki kolakisa ngai makanisi ya basombi?”** Opensky emoni ete likanisi kaka moko oyo ezali na lokasa ya kamera ya langi ya rose elobeli kamera ya mpɛmbɛ.

[Mitindo ya ordinatɛrɛ](#commands) · [Poná boyokani](#connections) · [Bamodelɛ ya ordinatɛrɛ](#local) · [Noki ya eyano](#latency) · [Ntalo](#costs) · [Kotonga na code](#build-from-source)

<a id="download"></a>

## Kozwa Opensky

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistɛmɛ | Kozwa Opensky | Kokɔtisa |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Fungolá DMG, bendá Opensky na **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Bandisá `Setup.exe`. Mpo na ZIP, bimisé dosye mobimba, fungolá `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Tyá [bisaleli ya biro](../linux.md), bimisé bafichye mpe bandisá `./opensky`. Mpo na kobandisa AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Bapakɛ ya Mac mpe Windows ezali na sinyatire. Apple endimi aplikasyo ya Mac na elilingi ya disiki. X11 esalelaka `xdotool`. Na Omarchy landá buku ya Hyprland mpo barre etikalaka likoló mpe mpo na banzela ya mokuse. Hyprland esɛngi ekran moko oyo ezali kosala.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Luka mbongwana na tray to na **Settings → More → Updates**. Opensky ezwaka baversion ya sika na GitHub mbala moko na mokolo, mpe etyaka yango ntango okangi yango. Yo moko obongisa `tar.gz`.

<a id="quick-start"></a>

## Kobanda kosalela

1. Fungola Opensky mpe landa bobongisi. Emekaka mikro na yo, esalisaka yo opona AI, mpe esengaka ndingisa oyo ezali na ntina.
2. Ozali na kɔnti te? Pona **Decide later** mpe silisa bobongisi. Na nsima koma `label Mbote` na bar mpe fina <kbd>Enter</kbd>. Etiketi ekomonana mwa moke. [`open downloads`](../commands.md) efungolaka dosie ya Downloads.
3. Opensky etunaka liboso ya kotinda, kosomba, kolongola, kolongola esika to kokanga eloko. Fina to loba **Allow**. Mpo na kofuta to kolongola, osengeli kofina na souris to na bafungola.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mongongo ezali na kati na Mac mpe Windows. Kuna, maloba na yo ekomaka makomi na ordinatere na yo moko soki obongoli eloko te. Na lisolo ya mbala moko, mongongo na yo ekendaka epai ya AI wana. ChatGPT mpe eyokaka yo mbala moko soki **Turn speech into text on this computer** ekangami, ndenge ezalaka na ebandeli na Linux. Tala **Settings → Voice** liboso ya koloba. Soki mikro ekangami, fungola **Settings → Access**.

### Salelá monɔkɔ na yo

Fungolá **Settings → Voice → Language**. Tiká **Automatic** mpo na kobongola minɔkɔ, to poná Lingála. Meká `Nini ezali na écran?` na modelɛ oyo eyebi Lingála. Mitindo oyo elandi esalaka kozanga modelɛ.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Mitindo ya ordinatɛrɛ

| Etinda | Litomba |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Efungolaka aplikasyo oyo ezali. |
| `scroll down` · `scroll up 400` | Etambwisaka lokasa na nse ya elembo ya souris. |
| `click` | Efinaka esika elembo ezali. Tindá na Enter. |
| `type Hello` | Ekomaka “Hello” na aplikasyo oyo ezali polele. |
| `press primary+a` | Etindaka Command+A na Mac to Ctrl+A na Windows mpe Linux. |
| `label Mbote` · `label Look here` | Elakisaka elembo ya mwa ntango. |
| `screenshot` | Etyaka elilingi ya ekran na esika ya oyo ekopiamaki. |
| `record 3` | Ebombaka WebM ezangi mongongo na Movies to Videos. Poná segɔnde 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Finá **Stop** na barre to esika ya bilembo mpo na kokata bokaboli liboso ya kokoma. <kbd>Esc</kbd> etɛlɛmisaka mosala soki nzela ya mokuse esalaka. Kofina yango lisusu na segɔnde moko ebombaka barre. Na Hyprland tyá [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) to bandisá `opensky --stop`. Misala oyo esalemi esili.

## Kosomba na mongongo

Na video Opensky ezwaki Instax Mini 13 ya langi ya roze na JB Hi-Fi, efungolaki makanisi ya basombi, etyaki kamera na kitunga ntango basɛngaki. Komeka na Linux na GPT-6.3 Astra mpe **Fast** ezwaki segɔnde 73. Bakati bisika ya kozela, babakisi mongongo mpe miziki.

[![Kosomba na mongongo · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Kosomba na mongongo · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → elilingi ya sika ya nsima ya biro](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → elilingi ya sika ya nsima ya biro**](https://saadkamal.github.io/opensky/#stargazing)

### Maninisa ya Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Bokeseni kati na Opensky mpe OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Kozwa Opensky | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Poná boyokani | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ntalo](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Nasengeli kozala na ChatGPT?** Te. Mitindo oyo ezali na kati ya programɛ esalaka ata soki ozali na konti te. Bakoki kosɛnga mbongo mpo na misala ya cloud.

**Nakoki kopesa mitindo na mongongo soki internet ezali te?** Ɛɛ. **Keep it on this Mac** / **this PC** — Ya sekele mpe ofele nsima ya kozwa 1.9 GB mbala moko. [Bamodelɛ ya ordinatɛrɛ](#local)

**Nakoki kosɛnga Opensky nini?** “Lakisá ngai butɔ ya kokanga mikro.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Poná boyokani

| **Settings → Your AI** | Poná boyokani |
| --- | --- |
| **Use ChatGPT** | Esalelaka plan na yo ya ChatGPT. |
| **Keep it on this Mac** / **this PC** | Ya sekele mpe ofele nsima ya kozwa 1.9 GB mbala moko. |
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

## Bamodelɛ ya ordinatɛrɛ

- **Keep it on this Mac** / **this PC** — Ya sekele mpe ofele nsima ya kozwa 1.9 GB mbala moko.
- **Connect your own server** — Na Linux, to mpo na modèle na yo moko, bandisa serveur mpe koma adresse na yango. Mongongo na Linux esengaka Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Makambo ya moto ye moko

Gemini Live mpe MiniCPM Live ekabolaka mikrofɔne mpe ekran ya liboso ata ozali kimya. MiniCPM esalaka na ordinatɛrɛ mpe ekoki kotika bafichye ya ntango mokuse soki ekatani. **Start listening when Opensky opens** ebandaka kokabola ntango ofungoli. Kangá maninisa ya makambo ya yo moko, landá mosala nyonso. Modelɛ ekoki kopona butɔ ya mabe to kozwa makomi ya lokasa lokola etinda.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Noki ya eyano

Na komeka, langi ya nsima ebongwanaki uta na bule kino motane na katikati ya maloba. Biyano mwambe nyonso elobaki motane. Ntango ya kokangisa mpe uta nsuka ya maloba kino lisɛngi ya liboso ezalaki 0.83 mpe 1.31 s na Gemini 4 Live, 3.47 mpe 1.16 s na Gemini 3.8 Live ya OpenRouter. Kofina etángami te. Gemini ekoki kotinda [elilingi moko na segɔnde](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Komeka ya [Skydive](https://learn.chatgpt.com/docs/features/skydive) emekaka komona mbongwana mpe kofina.

Na M3 Max ya 48 GB, Whisper oyo ebongaki esɛngaki kotambwisa lokasa nsima ya 369 ms uta na mongongo ya nsuka mpe 309 ms na mbala mosusu. Elilingi esengamaki te. `label` ezwaki 7.7 ms na katikati ya bomeki 20. Tableau etángi bomeki nsambo na modelɛ, uta na elilingi na mémoire kino na botali elembo. MiniCPM eyebaki langi ya sika mbala motoba na motoba na 1.31 s. Na komeka mosusu Memory Saver ekitisaki mémoire ya likoló uta 11.47 kino 9.89 GiB.

| Modelɛ ya bililingi | Ntango ya katikati | Bilembo ezwi esika |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ntalo

Opensky ezali ofele. Mitindo mpe bamodelɛ na ordinatɛrɛ efutaka API te. ChatGPT esalelaka ndelo ya Codex. Motángo ya USD ekanisi mitindo 30 ya segɔnde motoba na ngonga, mosala moko mpe bolandi na etinda moko, mpe eteni ya sika na mitindo misato. Milɔngɔ ya Gemini Live ekeseni na ntango ya kokabola.

| Boyokani | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Kosilisa mikakatano

Mongongo ezali na kati na Mac mpe Windows. Kuna, maloba na yo ekomaka makomi na ordinatere na yo moko soki obongoli eloko te. Na lisolo ya mbala moko, mongongo na yo ekendaka epai ya AI wana. ChatGPT mpe eyokaka yo mbala moko soki **Turn speech into text on this computer** ekangami, ndenge ezalaka na ebandeli na Linux. Tala **Settings → Voice** liboso ya koloba. Soki mikro ekangami, fungola **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Kotonga na code

Programɛ, bomeki mpe bapakɛ esalemaki na [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) na Codex.

Salelá Node.js 24 mpe npm. Na Linux tyá naino [bisaleli ya biro](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Bandisá `npm run check` mpo na kotala code mpe komeka kozanga internet, `npm run smoke` mpo na komeka ekran, mpe `npm run test:local -- ollama` mpo na modelɛ ya ordinatɛrɛ. `npm run pack` mpe `npm run dist -- --publish never` etongaka bapakɛ. `npm run test:gemini` ekoki kobimisa ntalo ya API.

## Lisungi mpe ndingisa

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ezali mosala ya komitambwisa na ndingisa MIT. Okoki kosalela yango, kobongola mpe kosala kopi na yo. Konti ya Opensky to serveur ya moto ye moko esengami te. Misala mpe bamodelɛ ya bato mosusu ezali na mibeko na yango. Droit ya mokomi 2026 Saad Kamal mpe bato oyo basungi Opensky.
