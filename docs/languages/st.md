[← Lipuo](README.md) · Sesotho · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Lenaneo le molemo ka ho fetisisa la khoutu e bulehileng le ka nkelang OpenAI Skydive sebaka

**Opensky ke mothusi oa AI oa mahala bakeng sa macOS, Windows le Linux.** Mo kope ka lentsoe kapa ka mongolo ho bula mananeo, ho tobetsa likonopo le ho thaepa lifensetereng tse fapaneng. Sebelisa [ChatGPT](#connections) ka Codex kapa khetha [Gemini Live](#connections). Ha u se na inthanete, sebelisa [Ollama](#local) le [Whisper](#local).

**[Khoasolla](#download)** · [Reka ka lentsoe · 33 s](https://saadkamal.github.io/opensky/#demo) · [Qala ho sebelisa](#quick-start) · [Papiso ea Opensky le OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Reka ka lentsoe · 33 s"></a>
</p>

**“Na u ka mpontša maikutlo a bareki?”** Opensky e hlokomela hore maikutlo a moreki a le mong leqepheng la k’hamera e pinki a bua ka k’hamera e tšoeu.

[Litaelo tsa lehae](#commands) · [Khetha khokahanyo](#connections) · [Mehlala e sebetsang k’homphieutheng](#local) · [Lebelo la karabo](#latency) · [Litšenyehelo](#costs) · [Haha ka khoutu](#build-from-source)

<a id="download"></a>

## Khoasolla

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistimi | Khoasolla | Ho kenya |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Bula DMG ’me u hulele Opensky ho **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Qala `Setup.exe`. Ha u sebelisa ZIP, ntša foldara kaofela ’me u bule `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Kenya [lisebelisoa tsa desktophong](../linux.md), ntša lifaele ’me u qale `./opensky`. Ho qala AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Liphutheloana tsa Mac le Windows li tekennoe. Apple e netefalitse lenaneo la Mac le setšoantšo sa diski. X11 e sebelisa `xdotool`. Ho Omarchy latela tataiso ea Hyprland bakeng sa bara e phaphametseng le likhaoletso. Hyprland e hloka skrine se le seng se sebetsang.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Batla dintlafatso ho tray kapa ho **Settings → More → Updates**. Opensky e nka diphetolelo tse ntjha ho GitHub hanngwe ka letsatsi, mme e di kenya ha o e kwala. Ntlafatsa `tar.gz` ka bowena.

<a id="quick-start"></a>

## Qala ho sebelisa

1. Bula Opensky o latele tlhophiso. E leka maekrofouno ya hao, e o thusa ho kgetha AI, mme e kopa tumello eo e e hlokang.
2. Ha o na akhaonto? Kgetha **Decide later** mme o qete tlhophiso. Ebe o ngola `label Lumela` bareng mme o tobetse <kbd>Enter</kbd>. Leibole e hlaha nakwana. [`open downloads`](../commands.md) e bula foldara ya Downloads.
3. Opensky e a botsa pele e romela, e reka, e hlakola, e tsamaisa kapa e rekota ntho. Tobetsa kapa o re **Allow**. Ho lefa kapa ho hlakola, o tlameha ho tlelika kapa ho tobetsa dikonopo.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Lentswe le kenyelleditswe ho Mac le Windows. Moo, puo ya hao ka tlwaelo e fetolwa mongolo khomphuteng ya hao. Puisanong ya kotloloho, lentswe la hao le ya ho AI eo. ChatGPT le yona e o utlwa ka kotloloho ha **Turn speech into text on this computer** e timilwe, jwalo ka qalong ho Linux. Sheba **Settings → Voice** pele o bua. Ha maekrofouno e timilwe, bula **Settings → Access**.

### Sebelisa puo ea hao

Bula **Settings → Voice → Language**. Sebelisa **Automatic** ho fetola lipuo kapa khetha Sesotho bakeng sa litaelo tse khutšoanyane le likarabo. Ngola `Ho bonahala eng?` ka mohlala o utloisisang Sesotho. Litaelo tse ka tlase li sebetsa ntle le mohlala.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Litaelo tsa lehae

| Taelo | Sephetho |
| --- | --- |
| `open calculator` · `open files` · `open browser` | E bula lenaneo le fumanehang. |
| `scroll down` · `scroll up 400` | E tsamaisa leqephe tlas’a sesupa. |
| `click` | E tobetsa moo sesupa se leng teng. Romela ka Enter. |
| `type Hello` | E ngola “Hello” lenaneong le sebetsang. |
| `press primary+a` | E romela Command+A ho Mac kapa Ctrl+A ho Windows le Linux. |
| `label Lumela` · `label Look here` | E bontša letšoao la nakoana. |
| `screenshot` | E beha setšoantšo sa skrine sebakeng sa se neng se kopilitsoe. |
| `record 3` | E boloka WebM e khutsitseng ho Movies kapa Videos. Khetha metsotsoana e 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Tobetsa **Stop** bareng kapa tereing ho emisa ho arolelana pele u thaepa. <kbd>Esc</kbd> e emisa mosebetsi haeba tsela e khaoletsang e sebetsa. Tobetsa hape ka motsotsoana ho pata bara. Ho Hyprland seta [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) kapa sebelisa `opensky --stop`. Liketso tse seng li entsoe li sala joalo.

## Reka ka lentsoe

Pontšong Opensky e fumane Instax Mini 13 e pinki ho JB Hi-Fi, ea bula maikutlo a bareki, ea kenya kh’amera ka kariking ha e kōptjoa. Teko ho Linux ka GPT-6.3 Astra le **Fast** e nkile metsotsoana e 73. Ho ema ho khutsufalitsoe, ho kentsoe lentsoe le ’mino.

[![Reka ka lentsoe · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Reka ka lentsoe · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → setšoantšo se secha sa bokamorao](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → setšoantšo se secha sa bokamorao**](https://saadkamal.github.io/opensky/#stargazing)

### Lifensetere tsa Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Papiso ea Opensky le OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Khoasolla | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Khetha khokahanyo | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Litšenyehelo](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Na ke hloka ChatGPT?** Che. Litaelo tse seng li le lenaneong li sebetsa ntle le ak’haonte. Litšebeletso tsa cloud li ka u lefisa chelete e eketsehileng.

**Na nka fana ka litaelo ka lentsoe ntle le inthanete?** E. **Keep it on this Mac** / **this PC** — Ke ya lekunutu ebile ke ya mahala kamora ho jarolla 1.9 GB hanngwe. [Mehlala e sebetsang k’homphieutheng](#local)

**Nka kopa Opensky ho etsa eng?** “Mpontše konopo ea ho tima maekerofounu.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Khetha khokahanyo

| **Settings → Your AI** | Khetha khokahanyo |
| --- | --- |
| **Use ChatGPT** | E sebedisa moralo wa hao wa ChatGPT. |
| **Keep it on this Mac** / **this PC** | Ke ya lekunutu ebile ke ya mahala kamora ho jarolla 1.9 GB hanngwe. |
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

## Mehlala e sebetsang k’homphieutheng

- **Keep it on this Mac** / **this PC** — Ke ya lekunutu ebile ke ya mahala kamora ho jarolla 1.9 GB hanngwe.
- **Connect your own server** — Ho Linux, kapa bakeng sa mmotlolo wa hao, qala seva o kenye aterese ya yona. Lentswe ho Linux le hloka Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Lekunutu

Gemini Live le MiniCPM Live li arolelana maekrofono le skrine se seholo leha u khutsitse. MiniCPM e sebetsa k’homphieutheng, ’me e ka siea lifaele tsa nakoana ha e senyeha. **Start listening when Opensky opens** e qala ho arolelana ha u bula. Koala lifensetere tsa lekunutu, u shebe mehato. Moetso o ka fosa sepheo kapa oa nka mongolo oa leqephe e le taelo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Lebelo la karabo

Tekong, bokamorao bo ile ba fetoha ho tloha boputsoa ho ea bofubelu nakong ea puo. Likarabo tse robeli li itse bofubelu. Ho hokela le ho fihla kopong ea pele ho tloha pheletsong ea puo ho nkile 0.83 le 1.31 s ho Gemini 4 Live, 3.47 le 1.16 s ho Gemini 3.8 Live ka OpenRouter. Ho tobetsa ha hoa baloa. Gemini e lekanyelitsoe ho [setšoantšo se le seng ka motsotsoana](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Teko ea [Skydive](https://learn.chatgpt.com/docs/features/skydive) e lekanya ho bona phetoho le ho tobetsa.

Ho M3 Max ea 48 GB, Whisper e loketseng e kopile ho theosa leqephe ka mor’a 369 ms ho tloha molumong oa ho qetela, le 309 ms lekhetlong le latelang. Ha ho setšoantšo se hlokahalang. `label` e bile le 7.7 ms bohareng ba liteko tse 20. Tafole e akaretsa liteko tse supileng moetsong ka mong, ho tloha setšoantšong memoring ho isa netefatsong ea letšoao. MiniCPM e khethollotse ’mala o mocha litekong tse tšeletseng ho tse tšeletseng, bohareng ba 1.31 s. Tekong e ’ngoe Memory Saver e theotse memori e holimo ho tloha ho 11.47 ho ea ho 9.89 GiB.

| Moetso oa litšoantšo | Nako e bohareng | Matšoao a nepahetseng |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Litšenyehelo

Opensky ke mahala. Litaelo le mehlala ea lehae ha li lefelle API. ChatGPT e sebelisa kabelo ea Codex. Khakanyo ka USD e sebelisa litaelo tse 30 tsa metsotsoana e tšeletseng ka hora, ketso le tlhahlobo ka taelo le seboka se secha ka litaelo tse tharo. Mela ea Gemini Live e fapana ka nako ea ho arolelana.

| Khokahanyo | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Ho rarolla mathata

Lentswe le kenyelleditswe ho Mac le Windows. Moo, puo ya hao ka tlwaelo e fetolwa mongolo khomphuteng ya hao. Puisanong ya kotloloho, lentswe la hao le ya ho AI eo. ChatGPT le yona e o utlwa ka kotloloho ha **Turn speech into text on this computer** e timilwe, jwalo ka qalong ho Linux. Sheba **Settings → Voice** pele o bua. Ha maekrofouno e timilwe, bula **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Haha ka khoutu

Lenaneo, liteko le liphutheloana li entsoe ho Codex ka [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Sebelisa Node.js 24 le npm. Ho Linux kenya [lisebelisoa tsa desktophong](../linux.md) pele.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Sebelisa `npm run check` bakeng sa liteko ntle le inthanete, `npm run smoke` bakeng sa teko ea skrine le `npm run test:local -- ollama` bakeng sa mohlala oa lehae. `npm run pack` le `npm run dist -- --publish never` li haha liphutheloana. `npm run test:gemini` e ka lefisa API.

## Tlatsetso le laesense

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ke projeke e ikemetseng tlas’a laesense ea MIT. U ka e sebelisa, oa e fetola kapa oa etsa kopi ea hao. Ha e hloke ak’haonte ea Opensky kapa seva ea poraefete. Litšebeletso le mehlala e meng li na le lipehelo tsa tsona. Tokelo ea khatiso 2026 Saad Kamal le batlatsetsi ba Opensky.
