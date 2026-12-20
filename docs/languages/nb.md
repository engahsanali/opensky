[← Språk](README.md) · norsk bokmål · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Det beste alternativet til OpenAI Skydive med åpen kildekode

**Opensky er en gratis KI-agent for macOS, Windows og Linux.** Be den med stemmen eller skriftlig om å åpne apper, klikke og skrive i forskjellige vinduer. Bruk [ChatGPT](#connections) via Codex eller velg [Gemini Live](#connections). Med [Ollama](#local) og [Whisper](#local) kan du jobbe uten nett.

**[Nedlasting og installasjon](#download)** · [Demonstrasjon · 33 s](https://saadkamal.github.io/opensky/#demo) · [Første oppstart](#quick-start) · [Sammenligning av Opensky og OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstrasjon · 33 s"></a>
</p>

**«Kan du vise meg anmeldelsene?»** Opensky finner én anmeldelse på siden for det rosa kameraet og påpeker at den gjelder den hvite modellen.

[Velg en tilkobling](#connections) · [Lokale modeller](#local) · [Forsinkelse og arkitektur](#latency) · [Kostnader](#costs) · [Bygg fra kildekoden](#build-from-source)

<a id="download"></a>

## Nedlasting og installasjon

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Bygg fra kildekoden](#build-from-source)

| Platformen | Last ned | Installering |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Åpne DMG-filen på Mac og dra Opensky til **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Kjør `Setup.exe` på Windows. For den bærbare ZIP, trekke ut hele mappen og starte `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — På Linux må du installere verktøyene, pakke ut arkivet og kjøre `./opensky`. [Linux-guide](../linux.md) |

Finn oppdateringer i systemstatusfeltet eller under **Settings → More → Updates**. Opensky henter nye versjoner fra GitHub én gang om dagen og installerer dem når du avslutter. Du oppdaterer `tar.gz`-arkivet selv.

Nedlastingene for macOS og Windows er digitalt signert. Apple har notarisert både Mac-appen og diskbildet. Installer `xdotool` for X11. Bruk bare én aktiv skjerm på Omarchy med Hyprland. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstrasjon

[![Opensky shopping av røst på Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

I demonstrasjonen finner Opensky et rosa Instax Mini 13 hos JB Hi-Fi, åpner en anmeldelse og legger kameraet i handlekurven når det blir bedt om det. Opptaket ble gjort på Linux med ChatGPT og GPT-6.3 Astra i Fast-modus. Kjøringen tok 73 sekunder. Klippet på 33 sekunder har klippet bort pauser og fått syntetisk fortellerstemme og musikk. [Se med undertekster](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Andre demonstrasjon · 3:40 · 2048 → LibreOffice → Excalidraw → skrivebordsbakgrunn](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Andre demonstrasjon · 3:40 · 2048 → LibreOffice → Excalidraw → skrivebordsbakgrunn](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Første oppstart

1. Åpne Opensky og følg oppsettet. Det prøver mikrofonen, hjelper deg å velge en KI og ber om tilgangen det trenger.
2. Ingen konto? Velg **Decide later** og fullfør oppsettet. Skriv deretter `label Hei` i linjen og trykk <kbd>Enter</kbd>. En etikett vises et øyeblikk. [`open downloads`](../commands.md) åpner nedlastingsmappen.
3. Opensky spør før det sender, kjøper, sletter, flytter eller tar opp noe. Trykk eller si **Allow**. Betaling og sletting krever et klikk eller tastene.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Stemme følger med på Mac og Windows. Der blir tale som standard til tekst på datamaskinen din. I en direktesamtale går stemmen din til den KI-en. ChatGPT hører deg også direkte hvis **Turn speech into text on this computer** er av, slik det er fra start på Linux. Se under **Settings → Voice** før du snakker. Er mikrofonen av, åpner du **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Avslutt økten fra linjen eller menyen i systemstatusfeltet. Gemini Live og MiniCPM Live deler mikrofonlyd og hovedskjermen selv når du er stille. MiniCPM behandler strømmen lokalt. **Start listening when Opensky opens** — Med denne innstillingen starter delingen med en gang du åpner Opensky. Lukk private vinduer og følg med på handlingene. [Personvern og datastrømme](../../SECURITY.md)

<kbd>Esc</kbd> — Trykk én gang under en oppgave for å stoppe og igjen innen et sekund for å skjule linjen. På Omarchy bruker du reglene for flytende vindu og hurtigtastene fra veiledningen. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Språk og lokale kommandoer

**Settings → Voice → Language** — Velg språket ditt for korte røstkommandoer og svar, eller bruk automatisk oppdagelse for å skifte språk. **Automatic** · [Bygg fra kildekoden](#build-from-source) · [Språkvalg](../screenshots/settings-voice.png)

Skriv disse eksemplene i linjen for å kjøre dem uten en modell. `Rull ned` · `Rull opp` · `Åpne kalkulatoren` · `Åpne nettleseren`

Skriv en kommando direkte i baren for å hoppe over modellen. Stopp alle live sesjoner først for å avslutte skjermen og mikrofonstrømmene. For en første test skal du bruke et tomt dokument eller en rullesidig side.

| Type | Resultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Åpne en app tilgjengelig på skrivebordet ditt. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rull under pekeren. |
| `click` · `type Hello` | Klikk på pekeren eller skriv inn i den aktive appen. Trykk Enter for å sende inn. |
| `press primary+a` · `select all` | Velg alt med Command+A på Mac eller Ctrl+A på Windows og Linux. |
| `next tab` · `zoom in` · `bold the selection` | Bruk appens tastatur snarveier. |
| `open downloads` | **Downloads** |
| `label Hei` | Vis et midlertidig etikett. |
| `screenshot` · `record 3` | Skift ut klippbordet med et skjermbild, eller lagre et stille WebM i mappen Filmer eller videoer. Opptak støtter 1 til 15 sekunder. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Langere forespørsler avhenger av modellen. For offline tale bruk flerspråklig Whisper når den støtter språket. Whisper kan mislytte tale og en gjenkjennet kommando kan handle umiddelbart, så hold deg ved tastaturet. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Sammenligning av Opensky og OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Nedlasting og installasjon | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Velg en tilkobling | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kostnader](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Trenger jeg ChatGPT?** Nei. Innebygde kommandoer fungerer uten konto. Skytjenester kan koste ekstra.

**Kan jeg bruke stemmen uten nett?** Ja. **Keep it on this Mac** / **this PC** — Privat og gratis etter én nedlasting på 1.9 GB. [Lokale modeller](#local)

**Hva kan jeg be Opensky om?** «Vis meg knappen for å slå av mikrofonen.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Velg en tilkobling

| **Settings → Your AI** | Velg en tilkobling |
| --- | --- |
| **Use ChatGPT** | Bruker ChatGPT-abonnementet ditt. |
| **Keep it on this Mac** / **this PC** | Privat og gratis etter én nedlasting på 1.9 GB. |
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

## Lokale modeller

- **Keep it on this Mac** / **this PC** — Privat og gratis etter én nedlasting på 1.9 GB.
- **Connect your own server** — På Linux, eller for din egen modell, starter du en server og skriver inn adressen. Stemme på Linux krever Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Forsinkelse og arkitektur

Opensky håndterer anerkjente lokale kommandoer direkte. For andre forespørsler tar den skjermen når den valgte tilkoblingen trenger et bilde. Ingeniørartikkelen forklarer skjermbildsbeslutningen, hvorfor flere modeller syntes å gå glipp av den samme sjekkboksen og hvordan live lyd- og video tester ble kjørt. [Innenfor Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

På et simulert skrivebord skiftet bakgrunnen fra blå til rød midt i taleklippet. Gemini Live svarte rødt i alle åtte forsøkene, fire per modell. Tallene er medianer fra ekte API-kall med syntetisk tale. Tilkoblingen gjøres én gang per økt. Den andre tiden går fra slutten av talen til første handlingsforespørsel, før klikk eller tastetrykk.

| Livmodell | Forbindelse i sekunder | Slutning på tale til handling i sekunder |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google begrenser Gemini Live-video til ett bilde per sekund. I testene kom første handlingsforespørsel etter at talen sluttet. Skydive måler perioden fra ny informasjon vises til klikk, så tidene kan ikke sammenlignes direkte. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video begrensning](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmetode og data](../latency.md)

Med Whisper allerede lastet på en M3 Max med 48 GB minne tok rullekommandoen 369 ms fra slutten av talen til handlingsforespørselen, og 309 ms ved gjentakelse. Ingen skjermbilder trengtes. I 20 forsøk med `label` på Apple Silicon og åpen linje var medianen 7,7 ms og 95-persentilen 10,1 ms frem til oppdatering av overlegget, før skjermoppdateringen.

Testene nedenfor krevde at visjonsmodeller pekte på syv kontroller. Timing begynner med bildet i minnet og slutter etter at Opensky sjekker det foreslåtte merke. Også bomskudd regnes med.

| Visjonsmodell | Median i sekunder | Merker inne i målet |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

I et annet forsøk fant MiniCPM Live den nye fargen i alle seks forsøk med modellen allerede lastet inn. Medianen frem til tekstsvar var 1,31 s. I en egen økt gikk det høyeste målte minneforbruket til serveren ned fra 11,47 til 9,89 GiB med **Memory Saver**. [Lokal modelltid og poengføring](../latency.md#local-models) · [Rå resultater](../benchmarks/)

<a id="costs"></a>

## Kostnader

Opensky er gratis. Innebygde kommandoer og lokale modeller har ingen API-gebyrer. ChatGPT bruker Codex-kvoten. Anslagene i amerikanske dollar forutsetter 30 stemmekommandoer på seks sekunder per time, én handling og én oppfølging per kommando, og en ny økt etter hver tredje kommando.

| Forbindelse | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minutter deling i timen | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minutter med deling i timen | $3.08 | $15.39 | $24.63 |

Begge radene for Gemini Live regner med de samme 30 kommandoene. Kostnaden avhenger av hvor lenge mikrofonen og skjermen deles mellom kommandoene. [Priser og forutsetninger](../costs.md)

## Feilsøking og personvern

- Hvis baren ikke åpnes, kan du sjekke tastaturforkortingen ved å bruke menyen på tallerkenen. Hyprland kan avbryte standardnøklene. Følg Omarchy- guiden og prøv stoppskjortveien før du delegerer skrivebordsaktioner. [Linux-guide](../linux.md)
- Hvis klikk, skrive eller fange feil, sjekk tillatelser på macOS og de nødvendige skrivebord verktøy på Linux. Test mot et tomt dokument og sjekk pointerjustering hvis du bruker skjerm skalering. På Linux kan Opensky merke pointerbevegelse under en oppgave, men kan ikke pålitelig oppdage når du begynner å skrive.
- Cloud-leverandører kan motta skjermbilder, lyd eller transkripsjoner, avhengig av tilkoblingen. Lokale tjenester bruker loopback adresser. Andre programvare på datamaskinen kan etterligne en lokal server, og en stoppet MiniCPM-prosess kan etterlate midlertidige mediefiler bak seg. [Sikkerhet og privatliv](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Bygg fra kildekoden

Appen, testene og pakkene ble laget med [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) i Codex.

Bruk Node.js 24 og npm. På Linux, installere skrivebordet verktøy først. [Linux-guide](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Kommando | Formål |
| --- | --- |
| `npm run check` | Sjekk formatering og kjøre offline tester. |
| `npm run smoke` | Start en isolert grafisk test med syntetiske skjermdata og ingen modellopptak. |
| `npm run test:gemini` | Måle en Gemini Live forespørsel med et simulert skrivebord. API-gebyrer kan gjelde. [Testinstruksjoner](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Tester en lokal modell mot prøve skjermbilder. [Lokale referansepoeng](../latency.md#local-models) |
| `npm run pack` | Bygg og inspiserer en upakket app for det nåværende operativsystemet. |
| `npm run dist` | Bygg installerere og arkiver for målsystemet. |

Når du rapporterer en feil, inkluder operativsystemet ditt, inngangen du prøvde og hva som skjedde. Den bidragende guiden forklarer skrivebordsdrivere, kommando gjenkjenning, modell sesjoner og frigjøring kontroller. [Rapportere et problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Bidrager guide](../../CONTRIBUTING.md)

## Lisens

MIT-lisensen tillater bruk, endring og egne varianter av Opensky. Du trenger verken en Opensky-konto eller en privat server. Tredjepartstjenester og -modeller har egne vilkår. [MIT](../../LICENSE) · [Benchmark-kreditter](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
