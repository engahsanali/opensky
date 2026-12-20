[← Valodas](README.md) · Latviešu · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Labākā atvērtā pirmkoda alternatīva OpenAI Skydive

**Opensky ir bezmaksas mākslīgā intelekta palīgs macOS, Windows un Linux datoriem.** Ar balsi vai tekstu lūdziet atvērt lietotnes, noklikšķināt uz pogām vai ievadīt tekstu dažādos logos. Izmantojiet [ChatGPT](#models) ar Codex starpniecību vai izvēlieties [Gemini Live](#models). Bezsaistē izmantojiet [Ollama](#local) un [Whisper](#local).

**[Lejupielāde](#install)** · [Iepirkšanās ar balss komandām · 33 s](https://saadkamal.github.io/opensky/#demo) · [Pirmie soļi](#start) · [Opensky un OpenAI Skydive salīdzinājums](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Iepirkšanās ar balss komandām · 33 s"></a>
</p>

**“Vai vari parādīt atsauksmes?”** Opensky pamana, ka vienīgā atsauksme rozā fotoaparāta lapā ir par balto modeli.

[Vietējās komandas](#commands) · [Savienojumi un modeļi](#models) · [Darbs bezsaistē](#local) · [Cik ātri reaģē Opensky?](#latency) · [Izmaksas](#cost) · [Palaišana no pirmkoda](#build-from-source)

<a id="install"></a>

## Lejupielāde

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistēma | Lejupielāde | Instalēšana |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Mac datorā atveriet DMG failu un ievelciet Opensky mapē **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Windows vidē palaidiet `Setup.exe`. Ja izmantojat ZIP, izpakojiet visu mapi un palaidiet `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** · `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage` · **tar.gz** · Linux vidē instalējiet nepieciešamos rīkus, izpakojiet arhīvu un palaidiet `./opensky`. |

Mac un Windows lejupielādes ir digitāli parakstītas. Apple ir pārbaudījis un apstiprinājis Mac lietotni un diska attēlu. X11 vidē instalējiet `xdotool`. Lietojot Hyprland, atstāj aktīvu tikai vienu ekrānu. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Atjauninājumus meklējiet ikonu joslā vai sadaļā **Settings → More → Updates**. Opensky reizi dienā lejupielādē jaunās versijas no GitHub un instalē tās, kad to aizverat. `tar.gz` arhīvu atjauniniet paši.

## Iepirkšanās ar balss komandām

Demonstrācijā Opensky atrod rozā Instax Mini 13 veikalā JB Hi-Fi, atver atsauksmi un pēc lūguma ieliek kameru grozā. Ieraksts veikts Linux vidē, izmantojot ChatGPT un GPT-6.3 Astra režīmā Fast. Darbības aizņēma 73 sekundes. 33 sekunžu klipā izgrieztas pauzes un pievienots sintezēts balss komentārs un mūzika.

[![Skatīties ar subtitriem](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Skatīties ar subtitriem · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://saadkamal.github.io/opensky/#stargazing)

<a id="start"></a>

## Pirmie soļi

1. Atveriet Opensky un sekojiet iestatīšanai. Tā izmēģina mikrofonu, palīdz izvēlēties MI un lūdz vajadzīgo piekļuvi.
2. Nav konta? Izvēlieties **Decide later** un pabeidziet iestatīšanu. Pēc tam joslā ierakstiet `label Sveiki` un nospiediet <kbd>Enter</kbd>. Uz brīdi parādās uzraksts. [`open downloads`](../commands.md) atver lejupielāžu mapi.
3. Opensky pajautā, pirms kaut ko nosūta, nopērk, izdzēš, pārvieto vai ieraksta. Nospiediet vai sakiet **Allow**. Lai maksātu vai dzēstu, jānoklikšķina vai jānospiež taustiņi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Balss ir iekļauta Mac un Windows versijās. Tur runa pēc noklusējuma tiek pārvērsta tekstā jūsu datorā. Tiešajā sarunā jūsu balss nonāk pie attiecīgā MI. Arī ChatGPT dzird jūs tieši, ja **Turn speech into text on this computer** ir izslēgts, kā tas sākumā ir Linux. Pirms runājat, apskatiet **Settings → Voice**. Ja mikrofons ir izslēgts, atveriet **Settings → Access**.

> [!IMPORTANT]
> Poga **Stop** beidz sesiju. Ja darbojas globālie īsinājumtaustiņi, divreiz nospiežot <kbd>Esc</kbd> vienas sekundes laikā, paslēpsiet arī joslu.
>
> Gemini Live un MiniCPM Live saņem mikrofona skaņu un galvenā ekrāna attēlu arī klusumā. MiniCPM tos apstrādā lokāli. Ar **Start listening when Opensky opens** kopīgošana sākas, atverot lietotni. Aizveriet privātos logus. [SECURITY.md](../../SECURITY.md)

### Opensky latviešu valodā

Sadaļā **Settings → Voice → Language** izvēlieties latviešu valodu un izmēģiniet komandu `Ritini uz leju`. Runas atpazīšana ir atkarīga no modeļa. Valodu maiņai lietojiet **Automatic**. Runas atpazīšanai bezsaistē instalējiet Whisper daudzvalodu versiju. [Whisper](../benchmarks/whisper.md)

`Ritini uz leju` · `Ritini uz augšu` · `Atver kalkulatoru` · `Atver pārlūku`

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="commands"></a>

## Vietējās komandas

Vispirms pārtrauciet kopīgošanu ar **Stop**. Ievadiet pa vienai komandai. Atpazītās komandas izpilda lokāli, citas var pārsūtīt izvēlētajam pakalpojuma sniedzējam.

| Komanda | Rezultāts |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Atver kalkulatoru, failu pārvaldnieku vai pārlūku. |
| `scroll down` · `scroll up 400` | Ritina saturu zem peles rādītāja. |
| `click` · `type Hello` | Noklikšķina rādītāja vietā vai aktīvajā logā ieraksta “Hello”. |
| `press primary+a` | Atlasa visu ar ⌘A vai Ctrl+A. |
| `label Look here` | Īslaicīgi parāda uzrakstu. |
| `screenshot` | Aizstāj starpliktuves saturu ar ekrānuzņēmumu. |
| `record 3` | Saglabā 1–15 sekunžu WebM video bez skaņas mapē Videos vai Movies. |

Izmēģiniet arī šīs komandas angļu valodā. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## Opensky un OpenAI Skydive salīdzinājums

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Lejupielāde | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Savienojumi un modeļi | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Izmaksas](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Vai vajadzīgs ChatGPT?** Nē. Iebūvētās komandas darbojas bez konta. Par mākoņpakalpojumiem var būt jāmaksā atsevišķi.

**Vai balss vadība darbojas bez interneta?** Jā. **Keep it on this Mac** / **this PC** — Privāti un bez maksas pēc vienas 1.9 GB lejupielādes. [Darbs bezsaistē](#local)

**Ko varu lūgt Opensky?** “Parādi mikrofona izslēgšanas pogu.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Savienojumi un modeļi

| **Settings → Your AI** | Savienojumi un modeļi |
| --- | --- |
| **Use ChatGPT** | Izmanto jūsu ChatGPT plānu. |
| **Keep it on this Mac** / **this PC** | Privāti un bez maksas pēc vienas 1.9 GB lejupielādes. |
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

## Darbs bezsaistē

- **Keep it on this Mac** / **this PC** — Privāti un bez maksas pēc vienas 1.9 GB lejupielādes.
- **Connect your own server** — Linux sistēmā vai savam modelim palaidiet serveri un ievadiet tā adresi. Balsij Linux sistēmā vajag Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Cik ātri reaģē Opensky?

Sintētiskas balss komandas laikā nomainīju zilo fonu pret sarkanu. Visos astoņos API izmēģinājumos, pa četriem katram modelim, tika atpazīta sarkanā krāsa. Otrais laiks ir mediāna no runas beigām līdz pirmajam darbības pieprasījumam pirms klikšķa.

| Gemini Live | Savienojums | Runas beigas → darbība |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Neatradu publisku OpenAI API visai šai sesijai. Gemini Live darbību laikā saņem skaņu un ne vairāk par vienu kadru sekundē. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

M3 Max datorā ar 48 GB atmiņas un ielādētu Whisper no komandas “Scroll down” beigām līdz ritināšanas pieprasījumam pagāja 369 ms, otrajā reizē 309 ms. Ekrānuzņēmums nebija vajadzīgs. Septiņu vadīklu testā mērīju laiku no attēla atmiņā līdz atzīmes pārbaudei, ieskaitot kļūdas.

| Modelis | Mediāna | Trāpījumi |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Atpazina visas sešas krāsas maiņas. Teksta atbildes mediāna bija 1,31 s. Citā sesijā Memory Saver samazināja atmiņas patēriņa maksimumu no 11,47 līdz 9,89 GiB.

[Arhitektūra](https://saadkamal.github.io/opensky/inside-opensky/) · [Metodika](../latency.md) · [Dati](../benchmarks/)

<a id="cost"></a>

## Izmaksas

Lietotne ir bezmaksas. Vietējām komandām un modeļiem nav API maksas. Aprēķinā izmantoju 30 komandas stundā pa sešām sekundēm, vienu darbību un papildu pieprasījumu katrai komandai un jaunu sesiju ik pēc trim komandām.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Abās Gemini Live rindās atšķiras tikai ekrāna un mikrofona kopīgošanas ilgums. [Tarifi un pieņēmumi](../costs.md)

## Problēmu novēršana

- Ja josla nav redzama, izvēlieties **Ask Opensky** un pārbaudiet saīsni. Hyprland vidē iestatiet arī `opensky --stop`.
- Ja klikšķi nedarbojas, izmēģiniet parastu logu un pārbaudiet **Settings → Access**. Mac datorā pēc atļaujas piešķiršanas palaidiet lietotni no jauna.

<a id="build-from-source"></a>

## Palaišana no pirmkoda

Lietotne, testi un pakotnes veidotas programmā Codex ar [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Izmantojiet Node.js 24 un npm. Linux vidē vispirms instalējiet darbvirsmas rīkus.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Komanda | Rezultāts |
| --- | --- |
| `npm run check` | Pārbauda formatējumu un veic lokālos testus. |
| `npm run smoke` | Testē saskarni ar simulētiem datiem. |
| `npm run test:gemini` | Mēra API aizkavi. Var tikt piemērota maksa. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testē modeli ar ekrānuzņēmumu paraugiem. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Izveido lietotnes mapi vai izplatīšanai paredzētās pakotnes. |

## Ieguldījums un licence

Ziņojot par kļūdu, norādiet operētājsistēmu, komandu un rezultātu. Izdzēsiet atslēgas un personas datus. [Ziņot par kļūdu](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

MIT licence ļauj lietot, mainīt un izplatīt savu Opensky versiju. Opensky konts nav nepieciešams. Ārējiem pakalpojumiem un modeļiem ir savi noteikumi. [MIT](../../LICENSE) · [Autori](../../demo/README.md#credits)
