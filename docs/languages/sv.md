[← Språk](README.md) · svenska · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Det bästa alternativet till OpenAI Skydive med öppen källkod

**Opensky är en kostnadsfri AI-agent för macOS, Windows och Linux.** Säg eller skriv vilka appar den ska öppna, var den ska klicka och vad den ska skriva i olika fönster. Använd [ChatGPT](#connections) via Codex eller välj [Gemini Live](#connections). Med [Ollama](#local) och [Whisper](#local) kan du arbeta utan internetanslutning.

**[Nedladdning och installation](#download)** · [Demonstration · 33 s](https://saadkamal.github.io/opensky/#demo) · [Första starten](#quick-start) · [Jämförelse mellan Opensky och OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstration · 33 s"></a>
</p>

**”Kan du visa recensionerna?”** Opensky hittar en enda recension på sidan för den rosa kameran och påpekar att den gäller den vita modellen.

[Välj en anslutning](#connections) · [Lokala modeller](#local) · [Svarstider och arkitektur](#latency) · [Kostnader](#costs) · [Bygg från källkoden](#build-from-source)

<a id="download"></a>

## Nedladdning och installation

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Bygg från källkoden](#build-from-source)

| Plattform | Ladda ner | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Öppna DMG-filen på Mac och dra Opensky till **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Kör `Setup.exe` i Windows. För den bärbara ZIP, ta ut hela mappen och starta `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — På Linux installerar du verktygen, packar upp arkivet och kör `./opensky`. [Linux-guide](../linux.md) |

Sök efter uppdateringar i systemfältet eller under **Settings → More → Updates**. Opensky hämtar nya versioner från GitHub en gång om dagen och installerar dem när du avslutar. Du uppdaterar `tar.gz`-arkivet själv.

Nedladdningarna för macOS och Windows är signerade. Apple har notariserat både Mac-appen och skivavbilden. Installera `xdotool` för X11. Använd bara en aktiv skärm i Omarchy med Hyprland. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstration

[![Opensky shopping via röst på Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

I demonstrationen hittar Opensky en rosa Instax Mini 13 hos JB Hi-Fi, öppnar en recension och lägger på begäran kameran i varukorgen. Inspelningen gjordes på Linux med ChatGPT och GPT-6.3 Astra i Fast-läge. Körningen tog 73 sekunder. Klippet på 33 sekunder har kortare pauser och har fått syntetisk berättarröst och musik. [Se med undertexter](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Andra demonstrationen · 3:40 · 2048 → LibreOffice → Excalidraw → skrivbordsbakgrund](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Andra demonstrationen · 3:40 · 2048 → LibreOffice → Excalidraw → skrivbordsbakgrund](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Första starten

1. Öppna Opensky och följ guiden. Den provar mikrofonen, hjälper dig att välja en AI och ber om den åtkomst som behövs.
2. Inget konto? Välj **Decide later** och slutför guiden. Skriv sedan `label Hej` i fältet och tryck på <kbd>Enter</kbd>. En etikett visas en kort stund. [`open downloads`](../commands.md) öppnar mappen Hämtade filer.
3. Opensky frågar innan det skickar, köper, raderar, flyttar eller spelar in något. Tryck på **Allow** eller säg det. För att betala eller radera måste du klicka eller trycka på tangenterna.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Röst ingår på Mac och Windows. Där blir tal som standard text på din egen dator. I ett livesamtal går din röst till den AI:n. ChatGPT hör dig också direkt om **Turn speech into text on this computer** är avstängt, som det är från början på Linux. Titta under **Settings → Voice** innan du pratar. Är mikrofonen avstängd öppnar du **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Avsluta sessionen från kommandofältet eller menyn i systemfältet. Gemini Live och MiniCPM Live delar mikrofonljud och huvudskärmen även när du är tyst. MiniCPM bearbetar strömmen lokalt. **Start listening when Opensky opens** — När inställningen är på startar delningen så fort du öppnar Opensky. Stäng privata fönster och följ de åtgärder som utförs. [Privatliv och dataflöden](../../SECURITY.md)

<kbd>Esc</kbd> — Tryck en gång medan en uppgift pågår för att avbryta och igen inom en sekund för att dölja fältet. Använd reglerna och kortkommandona för det flytande fönstret i Omarchy-guiden. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Språk och lokala kommandon

**Settings → Voice → Language** — Välj ditt språk för korta röstkommandon och svar, eller använd automatisk upptäckt för att byta språk. **Automatic** · [Bygg från källkoden](#build-from-source) · [Språkval](../screenshots/settings-voice.png)

Skriv in de här exemplen i kommandofältet för att köra dem utan en modell. `Rulla nedåt` · `Rulla uppåt` · `Öppna miniräknaren` · `Öppna webbläsaren`

Skriv ett kommando direkt i baren för att hoppa över modellen. Sluta live session först för att avsluta skärmen och mikrofon strömmar. För en första provning använd ett tomt dokument eller en rullbar sida.

| Typ | Resultatet |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Öppna en app som finns tillgänglig på skrivbordet. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rulla under pekaren. |
| `click` · `type Hello` | Klicka på pekaren eller skriv in den aktiva appen. Tryck Enter för att skicka in. |
| `press primary+a` · `select all` | Välj alla med Command+A på Mac eller Ctrl+A på Windows och Linux. |
| `next tab` · `zoom in` · `bold the selection` | Använd appens tangentbordskortvägar. |
| `open downloads` | **Downloads** |
| `label Hej` | Visa en tillfällig etikett. |
| `screenshot` · `record 3` | Ersätt klippbordet med ett skärmskärm eller spara en tyst WebM i mappen Filmer eller videor. Upptagningstjänst 1 till 15 sekunder. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Längre förfrågningar beror på modellen. För offline tal använd flerspråkig Whisper när det stöder språket. Whisper kan misslyckas och ett erkänt kommando kan agera omedelbart, så stanna vid tangentbordet. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Jämförelse mellan Opensky och OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Nedladdning och installation | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Välj en anslutning | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kostnader](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Behöver jag ChatGPT?** Nej. De inbyggda kommandona fungerar utan konto. Molntjänster kan kosta extra.

**Fungerar röststyrning utan internet?** Ja. **Keep it on this Mac** / **this PC** — Privat och gratis efter en nedladdning på 1.9 GB. [Lokala modeller](#local)

**Vad kan jag be Opensky om?** ”Visa mig knappen för att stänga av mikrofonen.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Välj en anslutning

| **Settings → Your AI** | Välj en anslutning |
| --- | --- |
| **Use ChatGPT** | Använder din ChatGPT-plan. |
| **Keep it on this Mac** / **this PC** | Privat och gratis efter en nedladdning på 1.9 GB. |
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

## Lokala modeller

- **Keep it on this Mac** / **this PC** — Privat och gratis efter en nedladdning på 1.9 GB.
- **Connect your own server** — På Linux, eller för en egen modell, startar du en server och anger dess adress. Röst på Linux kräver Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Svarstider och arkitektur

Opensky hanterar lokala befäl direkt. För andra förfrågningar fångar den skärmen när den valda anslutningen behöver en bild. Ingeniörsartikeln förklarar skärmskärmbeslutet, varför flera modeller tycktes sakna samma checkbox och hur de levande ljud- och videotesterna kördes. [Inuti Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

På ett simulerat skrivbord ändrades bakgrunden från blå till röd mitt i röstklippet. Gemini Live svarade rött i alla åtta försök, fyra per modell. Tiderna är medianer från riktiga API-anrop med syntetiskt tal. Anslutningen upprättas en gång per session. Den andra tiden mäts från talets slut till första begäran om en åtgärd, före klick eller tangenttryckning.

| Live-modell | Anslutning på sekunder | Slut på tal till handling på några sekunder. |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google begränsar videon i Gemini Live till en bildruta per sekund. I testerna kom den första åtgärdsbegäran efter att talet hade slutat. Skydive mäter från visning av ny information till klick, så tiderna är inte direkt jämförbara. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Video gräns](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Testmetod och data](../latency.md)

Med Whisper redan inläst på en M3 Max med 48 GB minne tog rullningen 369 ms från talets slut till åtgärdsbegäran och 309 ms vid upprepning. Ingen skärmbild krävdes. I 20 försök med `label` på Apple Silicon och öppet kommandofält var medianen 7,7 ms och den 95:e percentilen 10,1 ms till överläggets uppdatering, före bildskärmens uppdatering.

I de nedanstående provningarna krävdes att synmodellerna pekade på sju kontroller. Timing börjar med bilden i minnet och slutar när Opensky kontrollerar det föreslagna märket. Även misslyckade försök räknas.

| Modell för syn | Median i sekunder | Märken inne i målet |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

I ett annat försök identifierade MiniCPM Live den nya färgen i alla sex körningar med modellen redan inläst. Medianen till textsvar var 1,31 s. I en separat session sänkte **Memory Saver** serverns högsta uppmätta minnesanvändning från 11,47 till 9,89 GiB. [Lokala modelltider och poäng](../latency.md#local-models) · [Rå resultat](../benchmarks/)

<a id="costs"></a>

## Kostnader

Opensky är kostnadsfritt. Inbyggda kommandon och lokala modeller har inga API-avgifter. ChatGPT använder din Codex-kvot. Uppskattningarna i amerikanska dollar utgår från 30 röstkommandon på sex sekunder per timme, en åtgärd och en följdfråga per kommando och en ny session vart tredje kommando.

| Förbindelse | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuters delning per timme | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuters delning per timme | $3.08 | $15.39 | $24.63 |

Båda raderna för Gemini Live räknar med samma 30 kommandon. Kostnaden beror på hur länge du delar mikrofonen och skärmen mellan kommandona. [Priser och antaganden](../costs.md)

## Felsökning och integritet

- Om gänget inte öppnas, använd menyn i tallriken för att kontrollera tangentbordets genväg. Hyprland kan upptäcka standardnycklarna. Följ Omarchy- guiden och testa stoppskortvägen innan du delegerar skrivbordsaktioner. [Linux-guide](../linux.md)
- Om klick, skrivning eller fånga misslyckas, kontrollera behörigheter på macOS och de nödvändiga skrivbordsinstrumenten på Linux. Testa mot ett tomt dokument och kontrollera pekarjusteringen om du använder skärmskalering. På Linux kan Opensky märka pekar rörelse under en uppgift men kan inte på ett tillförlitligt sätt upptäcka när du börjar skriva.
- Cloud-leverantörer kan ta emot skärmfångor, ljud eller transkriptioner, beroende på anslutningen. Lokala tjänster använder löpbackadresser. Andra programvara på datorn kan låtsas vara en lokal server, och en stoppad MiniCPM-process kan lämna tillfälliga mediafiler bakom sig. [Säkerhet och integritet](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Bygg från källkoden

Appen, testerna och paketen byggdes med [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) i Codex.

Använd Node.js 24 och npm. På Linux installerar du verktygen först. [Linux-guide](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Kommandot | Syftet |
| --- | --- |
| `npm run check` | Kontrollera formateringen och kör offline-testerna. |
| `npm run smoke` | Startar ett isolerat grafiskt test med syntetiska skärmdata och inga modellsamtal. |
| `npm run test:gemini` | Mät en Gemini Live-förfrågan med ett simulerat skrivbord. API-avgifter kan gälla. [Testinstruktioner](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testa en lokal modell mot bildskärm. [Lokala referensvärden](../latency.md#local-models) |
| `npm run pack` | Skapa och kontrollera en upppackad app för det nuvarande operativsystemet. |
| `npm run dist` | Bygg installerare och arkiv för målsystemet. |

När du rapporterar ett fel, inkludera ditt operativsystem, den ingång du försökte och vad som hände. Den bidragande guiden förklarar skrivbordsdrivarna, kommandoerkännandet, modellsessionerna och release-kontrollen. [Rapportera ett problem](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Bidragsriktning](../../CONTRIBUTING.md)

## Licens

MIT-licensen ger dig rätt att använda, ändra och skapa egna versioner av Opensky. Du behöver inget Opensky-konto eller någon privat server. Tredjepartstjänster och modeller har egna villkor. [MIT](../../LICENSE) · [Referenspoäng](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
