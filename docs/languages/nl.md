[← Talen](README.md) · Nederlands · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Het beste opensource-alternatief voor OpenAI Skydive

**Opensky is een gratis AI-assistent voor macOS, Windows en Linux.** Zeg of typ welke apps Opensky moet openen, waar het moet klikken en wat het in verschillende vensters moet typen. Gebruik [ChatGPT](#connections) via Codex of kies [Gemini Live](#connections). Met [Ollama](#local) en [Whisper](#local) kun je offline werken.

**[Downloaden en installeren](#download)** · [Demonstratie · 33 s](https://saadkamal.github.io/opensky/#demo) · [Eerste keer starten](#quick-start) · [Opensky en OpenAI Skydive vergeleken](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstratie · 33 s"></a>
</p>

**“Kun je de reviews laten zien?”** Opensky ziet dat de enige review op de pagina van de roze camera over het witte model gaat.

[Verbinding kiezen](#connections) · [Lokale modellen](#local) · [Vertraging en architectuur](#latency) · [Kosten](#costs) · [Bouwen vanuit de broncode](#build-from-source)

<a id="download"></a>

## Downloaden en installeren

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Bouwen vanuit de broncode](#build-from-source)

| Plattform | Download | Installatie |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Sleep op de Mac Opensky vanuit het DMG-bestand naar **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Start onder Windows `Setup.exe`. Voor de draagbare ZIP, haal de hele map uit en start `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Installeer onder Linux de hulpmiddelen, pak het archief uit en voer `./opensky` uit. [Linux gids](../linux.md) |

Zoek updates via het systeemvak of onder **Settings → More → Updates**. Opensky haalt één keer per dag nieuwe versies van GitHub en installeert ze wanneer je het afsluit. Het `tar.gz`-archief werk je zelf bij.

De downloads voor macOS en Windows zijn digitaal ondertekend. Apple heeft de Mac-app en de schijfkopie genotariseerd. Installeer `xdotool` voor X11. Laat op Omarchy met Hyprland maar één scherm actief. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstratie

[![Opensky winkelen via stem op Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

In de demo vindt Opensky een roze Instax Mini 13 bij JB Hi-Fi, opent het een recensie en voegt het de camera op verzoek toe aan het winkelmandje. De opname is gemaakt op Linux met ChatGPT en GPT-6.3 Astra in de stand Fast. De uitvoering duurde 73 seconden. In het filmpje van 33 seconden zijn pauzes weggeknipt en een synthetische voice-over en muziek toegevoegd. [Bekijk met ondertiteling](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Tweede demonstratie · 3:40 · 2048 → LibreOffice → Excalidraw → bureaubladachtergrond](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Tweede demonstratie · 3:40 · 2048 → LibreOffice → Excalidraw → bureaubladachtergrond](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Eerste keer starten

1. Open Opensky en volg de installatie. Die probeert je microfoon, helpt je een AI te kiezen en vraagt om de nodige toegang.
2. Geen account? Kies **Decide later** en rond de installatie af. Typ daarna `label Hallo` in de balk en druk op <kbd>Enter</kbd>. Er verschijnt even een label. [`open downloads`](../commands.md) opent je downloadmap.
3. Opensky vraagt het eerst voordat het iets verstuurt, koopt, verwijdert, verplaatst of opneemt. Druk op **Allow** of zeg het. Voor betalen of verwijderen moet je klikken of de toetsen gebruiken.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Spraak zit er op Mac en Windows al bij. Daar wordt wat je zegt standaard op je eigen computer omgezet in tekst. Bij een livegesprek gaat je stem naar die AI. Ook ChatGPT hoort je rechtstreeks als **Turn speech into text on this computer** uit staat, zoals in het begin op Linux. Kijk bij **Settings → Voice** voordat je praat. Staat de microfoon uit, open dan **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Beëindig de sessie vanuit de balk of het systeemvak. Gemini Live en MiniCPM Live delen het microfoongeluid en het hoofdscherm ook als je niets zegt. MiniCPM verwerkt de stream lokaal. **Start listening when Opensky opens** — Met deze instelling begint het delen zodra je Opensky opent. Sluit privévensters en houd de acties in de gaten. [Privacy en gegevensstromen](../../SECURITY.md)

<kbd>Esc</kbd> — Druk tijdens een taak eenmaal om te stoppen en binnen één seconde nogmaals om de balk te verbergen. Gebruik op Omarchy de regels voor het zwevende venster en sneltoetsen uit de handleiding. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Taal en lokale opdrachten

**Settings → Voice → Language** — Kies je taal voor korte stemopdrachten en antwoorden, of gebruik automatische detectie om van taal te wisselen. **Automatic** · [Bouwen vanuit de broncode](#build-from-source) · [Taalverkiezer](../screenshots/settings-voice.png)

Typ deze voorbeelden in de balk om ze zonder model uit te voeren. `Scroll omlaag` · `Scroll omhoog` · `Open de rekenmachine` · `Open de browser`

Typ een commando rechtstreeks in de balk om het model te overslaan. Stop elke live sessie eerst om het scherm en de microfoon stroom te beëindigen. Voor de eerste test moet een lege document of een doordrolbare pagina worden gebruikt.

| Type | Resultaat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Open een app die beschikbaar is op je desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Scroll onder de aanwijzer. |
| `click` · `type Hello` | Klik op de aanwijzer of tik in de actieve app. Druk op Enter om in te dienen. |
| `press primary+a` · `select all` | Selecteer alles met Command+A op Mac of Ctrl+A op Windows en Linux. |
| `next tab` · `zoom in` · `bold the selection` | Gebruik de toetsenbordverkorten van de app. |
| `open downloads` | **Downloads** |
| `label Hallo` | Toon een tijdelijk label. |
| `screenshot` · `record 3` | Vervang het clipboard met een screenshot, of bewaar een stille WebM in de map Movies of Videos. Opname ondersteunt 1 tot 15 seconden. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Langere aanvragen zijn afhankelijk van het model. Voor offline spraak gebruik multilingual Whisper wanneer het de taal ondersteunt. Whisper kan spraak verkeerd horen en een erkende opdracht kan onmiddellijk handelen, dus blijf bij het toetsenbord. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky en OpenAI Skydive vergeleken

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Downloaden en installeren | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Verbinding kiezen | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kosten](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Heb ik ChatGPT nodig?** Nee. De ingebouwde opdrachten werken zonder account. Clouddiensten kunnen extra kosten met zich meebrengen.

**Werkt stembediening ook offline?** Ja. **Keep it on this Mac** / **this PC** — Privé en gratis na één download van 1.9 GB. [Lokale modellen](#local)

**Wat kan ik Opensky vragen?** “Wijs de knop aan waarmee ik mijn microfoon demp.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Verbinding kiezen

| **Settings → Your AI** | Verbinding kiezen |
| --- | --- |
| **Use ChatGPT** | Gebruikt je ChatGPT-abonnement. |
| **Keep it on this Mac** / **this PC** | Privé en gratis na één download van 1.9 GB. |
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

## Lokale modellen

- **Keep it on this Mac** / **this PC** — Privé en gratis na één download van 1.9 GB.
- **Connect your own server** — Op Linux, of voor je eigen model, start je een server en vul je het adres in. Spraak op Linux heeft Whisper nodig.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Vertraging en architectuur

Opensky behandelt erkende lokale commando's rechtstreeks. Voor andere verzoeken neemt het het scherm vast wanneer de gekozen verbinding een afbeelding nodig heeft. Het ingenieursartikel legt de screenshot-beslissing uit, waarom verschillende modellen dezelfde checkbox bleken te missen en hoe de live audio- en video-tests werden uitgevoerd. [Binnen opensky](https://saadkamal.github.io/opensky/inside-opensky/)

Op een gesimuleerd bureaublad veranderde de achtergrond halverwege de spraakopname van blauw naar rood. Gemini Live antwoordde in alle acht pogingen rood, vier per model. De tabel geeft de medianen van echte API-aanroepen met synthetische spraak. De verbinding wordt eenmaal per sessie opgebouwd. De tweede meting loopt van het einde van de spraak tot het eerste actieverzoek, vóór een klik of toetsaanslag.

| Live-model | Verbinding in seconden | Eind van spraak tot actie in seconden |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google beperkt Gemini Live-video tot één beeld per seconde. In deze tests kwam het eerste actieverzoek na het einde van de spraak. Skydive meet vanaf het zien van nieuwe informatie tot een klik. De uitkomsten zijn dus niet rechtstreeks vergelijkbaar. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video-limiet](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmethode en gegevens](../latency.md)

Met Whisper al geladen op een M3 Max met 48 GB geheugen duurde de scrolopdracht 369 ms van het einde van de spraak tot het actieverzoek en 309 ms bij herhaling. Een schermafbeelding was niet nodig. In 20 tests met `label` op Apple Silicon en een geopende balk waren de mediaan en het 95e percentiel 7,7 en 10,1 ms tot het bijwerken van de overlay, vóór het verversen van het scherm.

De onderstaande tests vroegen visie-modellen om naar zeven controles te wijzen. De timing begint met het beeld in het geheugen en eindigt nadat Opensky het voorgestelde teken heeft gecontroleerd. Ook mislukte pogingen tellen mee.

| Visie-model | Median in seconden | Marken binnen het doelwit |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

In een andere test herkende MiniCPM Live de nieuwe kleur in alle zes pogingen met een geladen model. De mediaan tot het tekstantwoord was 1,31 s. In een aparte sessie daalde het gemeten piekgeheugen van de server met **Memory Saver** van 11,47 naar 9,89 GiB. [Lokale tijdstippen en scoren van modellen](../latency.md#local-models) · [Ruwe resultaten](../benchmarks/)

<a id="costs"></a>

## Kosten

Opensky is gratis. Ingebouwde opdrachten en lokale modellen hebben geen API-kosten. ChatGPT gebruikt je Codex-tegoed. De schattingen zijn in Amerikaanse dollars en gaan uit van 30 gesproken opdrachten van zes seconden per uur, één actie en één vervolgverzoek per opdracht, en een nieuwe sessie na drie opdrachten.

| Verbinding | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuten delen per uur | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuten delen per uur | $3.08 | $15.39 | $24.63 |

De twee rijen voor Gemini Live gaan uit van dezelfde 30 opdrachten. De kosten hangen af van hoe lang je microfoon en scherm tussen opdrachten blijft delen. [Prijzen en aannames](../costs.md)

## Problemen oplossen en privacy

- Als de balk niet opent, gebruik dan het menu in de bak om de toetsenbordverwijdering te controleren. Hyprland kan de standaard sleutels onderscheppen. Volg de Omarchy-gids en test de stop-verkorte weg voordat u desktopacties overlegt. [Linux gids](../linux.md)
- Als klikken, typen of vastleggen mislukken, controleer je toestemming op macOS en de benodigde desktoptools op Linux. Testen tegen een leeg document en controleer de aanpassing van de aanwijzers als er gebruik wordt gemaakt van display scaling. Op Linux kan Opensky tijdens een taak de pointerbeweging detecteren, maar kan het niet betrouwbaar detecteren wanneer je begint te typen.
- Cloudproviders kunnen schermopnamen, audio of transcripties ontvangen, afhankelijk van de verbinding. Lokale diensten gebruiken loopback adressen. Andere software op de computer kan zich voordoen als een lokale server, en een gestopt MiniCPM-proces kan tijdelijke mediabestanden achterlaten. [Veiligheid en privacy](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Bouwen vanuit de broncode

De app, tests en pakketten zijn gemaakt met [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex.

Gebruik Node.js 24 en npm. Installeer eerst de desktop tools op Linux. [Linux gids](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Commando . | Doel |
| --- | --- |
| `npm run check` | Controleer de formatering en voer de offline tests uit. |
| `npm run smoke` | Start een geïsoleerde grafische test met synthetische schermgegevens en geen modeloproepen. |
| `npm run test:gemini` | Meet een Gemini Live-verzoek met een gesimuleerde desktop. Er kunnen API-heffingen gelden. [Testinstructies](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Test een lokaal model tegen screenshots. [Plaatselijke benchmarks](../latency.md#local-models) |
| `npm run pack` | Bouw en inspecteer een ongepakte app voor het huidige besturingssysteem. |
| `npm run dist` | bouwen van installateurs en archieven voor het doel systeem. |

Bij het melden van een fout, omvatten uw besturingssysteem, de input die u hebt geprobeerd en wat er gebeurd is. De bijdragende handleiding legt de desktop-drivers, commandoherkenning, modelsessies en release-controles uit. [Een probleem melden](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Bijkomende gids](../../CONTRIBUTING.md)

## Licentie

De MIT-licentie staat toe Opensky te gebruiken, te wijzigen en eigen versies te maken. Een Opensky-account of privéserver is niet nodig. Diensten en modellen van derden hebben eigen voorwaarden. [MIT](../../LICENSE) · [Referentiekredieten](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
