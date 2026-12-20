[← Tale](README.md) · Afrikaans · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Die beste oopbron-alternatief vir OpenAI Skydive

**Opensky is ’n gratis KI-assistent vir macOS, Windows en Linux.** Vra dit met jou stem of in teks om programme oop te maak, te klik en in verskillende vensters te tik. Kies [ChatGPT](#connections) via Codex of [Gemini Live](#connections), of werk vanlyn met [Ollama](#local) en [Whisper](#local).

**[Aflaaie](#download)** · [Koop met jou stem · 33 s](https://saadkamal.github.io/opensky/#demo) · [Begin met Opensky](#quick-start) · [Opensky en OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Koop met jou stem · 33 s"></a>
</p>

**“Kan jy die resensies wys?”** Opensky wys dat die enigste resensie van die pienk kamera oor die wit weergawe gaan.

[Tik plaaslike opdragte](#commands) · [Kies ’n verbinding](#connections) · [Gebruik plaaslike modelle](#local) · [Hoe vinnig reageer Opensky?](#latency) · [Koste](#costs) · [Bou uit bronkode](#build-from-source)

<a id="download"></a>

## Aflaaie

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Bedryfstelsel | Aflaaie | Installasie |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Maak die DMG oop en sleep Opensky na **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Voer `Setup.exe` uit. Pak die hele gids uit as jy die ZIP kies en open dan `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Installeer die [lessenaargereedskap](../linux.md), pak die argief uit en voer `./opensky` uit. Vir die AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Die Mac- en Windows-aflaaie is onderteken. Apple het die Mac-app en die skyfbeeld genotariseer. Vir X11 is `xdotool` nodig. Volg die Hyprland-gids om die balk op Omarchy te laat sweef en kortpaaie te stel. Gebruik net een aktiewe skerm met Hyprland.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Soek opdaterings in die stelselbalk of onder **Settings → More → Updates**. Opensky kry nuwe weergawes een keer per dag van GitHub en installeer dit wanneer jy dit toemaak. Werk die `tar.gz` self op.

<a id="quick-start"></a>

## Begin met Opensky

1. Maak Opensky oop en volg die opstelling. Dit toets jou mikrofoon, help jou om ’n KI te kies en vra vir die toegang wat dit nodig het.
2. Geen rekening nie? Kies **Decide later** en voltooi die opstelling. Tik dan `label Hallo` in die balk en druk <kbd>Enter</kbd>. ’n Etiket verskyn kortliks. [`open downloads`](../commands.md) maak jou aflaaigids oop.
3. Opensky vra voordat dit iets stuur, koop, uitvee, skuif of opneem. Druk of sê **Allow**. Om te betaal of uit te vee, moet jy klik of die sleutels druk.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Stem is ingesluit op Mac en Windows. Daar word spraak by verstek op jou rekenaar in teks omgesit. In ’n lewendige gesprek gaan jou stem na daardie KI. ChatGPT hoor jou ook direk as **Turn speech into text on this computer** af is, soos aanvanklik op Linux. Kyk onder **Settings → Voice** voordat jy praat. As die mikrofoon af is, maak **Settings → Access** oop.

### Gebruik jou taal

Open **Settings → Voice → Language**. Kies **Automatic** om tale af te wissel of kies Afrikaans vir kort stemopdragte en antwoorde. Tik `Blaai af` om plaaslik af te blaai. Vir vollediger vrae het jy ’n model nodig wat jou taal verstaan.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Tik plaaslike opdragte

| Opdrag | Wat gebeur |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Open ’n beskikbare toepassing. |
| `scroll down` · `scroll up 400` | Blaai onder die muiswyser. |
| `click` | Klik op die plek van die muiswyser. Dien in met Enter. |
| `type Hello` | Tik “Hello” in die aktiewe venster. |
| `press primary+a` | Stuur Command+A op Mac of Ctrl+A op Windows en Linux. |
| `label Hallo` · `label Look here` | Vertoon ’n tydelike etiket. |
| `screenshot` | Vervang die knipbord met ’n skermskoot. |
| `record 3` | Stoor ’n stil WebM in Movies of Videos. Kies 1–15 sekondes. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kies **Stop** in die balk of stelselarea voordat jy plaaslike opdragte gebruik en enige stroom wil afsluit. **Esc** stop ’n taak as stelselwye kortpaaie werk. ’n Tweede druk binne ’n sekonde versteek die balk. Op Hyprland, stel [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) in of voer `opensky --stop` uit. Reeds uitgevoerde klikke en tikwerk bly van krag.

## Koop met jou stem

In die video kry Opensky ’n pienk Instax Mini 13 by JB Hi-Fi. Op versoek maak dit die resensies oop en voeg dit die kamera by die mandjie. Die demonstrasie op Linux met GPT-6.3 Astra in **Fast**-modus het 73 sekondes geduur. Pouses is uitgeknip en stemvertelling en musiek is bygevoeg.

[![Koop met jou stem · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Koop met jou stem · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → nuwe werkskermagtergrond](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → nuwe werkskermagtergrond**](https://saadkamal.github.io/opensky/#stargazing)

### Vensters in Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky en OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Aflaaie | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Kies ’n verbinding | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Koste](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Het ek ChatGPT nodig?** Nee. Ingeboude opdragte werk sonder ’n rekening. Wolkdienste kan ekstra kos.

**Kan ek my stem vanlyn gebruik?** Ja. **Keep it on this Mac** / **this PC** — Privaat en gratis ná een aflaai van 1.9 GB. [Gebruik plaaslike modelle](#local)

**Wat kan ek vra?** “Wys my waar die dempknoppie is.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Kies ’n verbinding

| **Settings → Your AI** | Kies ’n verbinding |
| --- | --- |
| **Use ChatGPT** | Gebruik jou ChatGPT-plan. |
| **Keep it on this Mac** / **this PC** | Privaat en gratis ná een aflaai van 1.9 GB. |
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

## Gebruik plaaslike modelle

- **Keep it on this Mac** / **this PC** — Privaat en gratis ná een aflaai van 1.9 GB.
- **Connect your own server** — Op Linux, of vir jou eie model, begin ’n bediener en voer sy adres in. Stem op Linux benodig Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Deel jou skerm en mikrofoon

Gemini Live en MiniCPM Live deel die mikrofoon en primêre skerm selfs wanneer jy stil is. MiniCPM verwerk dit plaaslik en kan tydelike medialêers agterlaat wanneer dit ineenstort. **Start listening when Opensky opens** begin deel sodra jy die app open. Hou private vensters toe en let op elke handeling. Modelle kan verkeerde teikens kies of teks op ’n webblad as instruksies lees. Gebruik slegs vertroude plaaslike bedieners. Daar is geen outomatiese oorskakeling na die wolk nie. Skermskote vervang die knipbord. Plaaslike opnames kan deur rugsteun- of sinkroniseringsdiens gekopieer word.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Hoe vinnig reageer Opensky?

Gemini Live het in ’n gesimuleerde lessenaartoets blou na rooi tydens spraak sien verander. Al agt antwoorde was rooi. Die mediaantye vir verbinding en van die einde van spraak tot die eerste aksieversoek was onderskeidelik 0.83 en 1.31 s vir Gemini 4 Live via Google en 3.47 en 1.16 s vir Gemini 3.8 Live via OpenRouter. Die toets tel die klik self nie in nie. Gemini stuur hoogstens [een videoraam per sekonde](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) kyk en luister tydens handelinge. Sy maatstaf tel die tyd om veranderinge te sien en te klik. Die maatstawwe kan nie regstreeks vergelyk word nie.

Op ’n M3 Max met 48 GB geheue het “Scroll down” 369 ms geneem van die laaste spraakklank tot die rolversoek, en 309 ms met die tweede poging. Die opgewarmde Whisper het die skermskoot oorgeslaan. `label` het in 20 lopies met die balk oop ’n mediaan van 7.7 ms en 95ste persentiel van 10.1 ms voor skermverversing gehad. Die tabel wys sewe pogings per beeldmodel, van die beeld in geheue tot die kontrole van die merk. MiniCPM het die nuwe kleur van ’n sirkel ses uit ses keer benoem teen ’n mediaan van 1.31 s. In ’n aparte toets het Memory Saver die gemete piek van 11.47 na 9.89 GiB verlaag.

| Beeldmodel | Mediaan | Merke binne die beheer |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Koste

Opensky is gratis en plaaslike modelle en ingeboude opdragte kos geen API-geld nie. ChatGPT gebruik jou Codex-kwota. Die skatting is in USD vir 30 stemopdragte van ses sekondes per uur, een aksie plus opvolg per opdrag en ’n nuwe sessie elke drie opdragte. Die twee Gemini Live-rye bevat dieselfde aantal opdragte. Die delingstyd tussen opdragte verskil. Werklike koste hang van gebruik, model en sessiegeskiedenis af.

| Verbinding | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Probleemoplossing

Stem is ingesluit op Mac en Windows. Daar word spraak by verstek op jou rekenaar in teks omgesit. In ’n lewendige gesprek gaan jou stem na daardie KI. ChatGPT hoor jou ook direk as **Turn speech into text on this computer** af is, soos aanvanklik op Linux. Kyk onder **Settings → Voice** voordat jy praat. As die mikrofoon af is, maak **Settings → Access** oop. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Bou uit bronkode

Die app, toetse en bouwe is met [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex gemaak.

Installeer Node.js 24 en npm. Berei eers die [Linux-lessenaar](../linux.md) voor as dit van toepassing is.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Voer `npm run check` uit vir formatering en vanlyn toetse, `npm run smoke` vir ’n geïsoleerde grafiese toets en `npm run test:local -- ollama` vir ’n plaaslike model. `npm run pack` maak ’n uitgepakte app. `npm run dist -- --publish never` bou installeerders op die teikenplatform. `npm run test:gemini` kan API-koste meebring.

## Bydraes en lisensie

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky is ’n onafhanklike projek onder die MIT-lisensie. Jy kan dit gebruik, verander en vurk. Jy het geen Opensky-rekening of private bediener nodig nie. Derdeparty-modelle en -dienste het hul eie bepalings. Kopiereg 2026 Saad Kamal en Opensky-bydraers.
