[← Limbi](README.md) · română · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Cea mai bună alternativă cu sursă deschisă la OpenAI Skydive

**Opensky este un agent AI gratuit pentru macOS, Windows și Linux.** Spune-i sau scrie-i ce aplicații să deschidă, unde să dea clic și ce să tasteze în ferestre diferite. Folosește [ChatGPT](#connections) prin Codex sau alege [Gemini Live](#connections). Cu [Ollama](#local) și [Whisper](#local) poți lucra fără internet.

**[Descărcare și instalare](#download)** · [Demonstrație · 33 s](https://saadkamal.github.io/opensky/#demo) · [Prima pornire](#quick-start) · [Comparație între Opensky și OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demonstrație · 33 s"></a>
</p>

**„Îmi poți arăta recenziile?”** Opensky găsește o singură recenzie pe pagina aparatului foto roz și observă că se referă la modelul alb.

[Alegerea conexiunii](#connections) · [Modele locale](#local) · [Latență și arhitectură](#latency) · [Costuri](#costs) · [Compilare din codul sursă](#build-from-source)

<a id="download"></a>

## Descărcare și instalare

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Compilare din codul sursă](#build-from-source)

| Platforma | Descărcați | Instalarea |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Pe Mac, deschide fișierul DMG și trage Opensky în **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Pe Windows, rulează `Setup.exe`. Pentru ZIP portabil, extrage întregul dosar și lansează `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Pe Linux, instalează instrumentele, dezarhivează fișierul și rulează `./opensky`. [Ghidul Linux](../linux.md) |

Caută actualizări în zona de notificare sau în **Settings → More → Updates**. Opensky descarcă versiunile noi de pe GitHub o dată pe zi și le instalează când îl închizi. Arhiva `tar.gz` o actualizezi singur.

Fișierele pentru macOS și Windows sunt semnate digital. Apple a verificat aplicația pentru Mac și imaginea de disc prin serviciul său de notarizare. Pe Linux, instalați instrumentul X11 de mai jos sau urmați ghidul Omarchy pentru a folosi Hyprland cu un singur ecran activ. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demonstrație

[![Opensky cumpără prin voce pe Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

În demonstrație, Opensky găsește un aparat foto Instax Mini 13 roz la JB Hi-Fi, deschide o recenzie și adaugă aparatul în coș când i se cere. Înregistrarea a fost realizată pe Linux cu ChatGPT și GPT-6.3 Astra în modul Fast. Rularea a durat 73 de secunde. În clipul de 33 de secunde au fost tăiate pauzele și au fost adăugate o voce sintetică și muzică. [Vizionează cu subtitrări](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![A doua demonstrație · 3:40 · 2048 → LibreOffice → Excalidraw → fundalul desktopului](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[A doua demonstrație · 3:40 · 2048 → LibreOffice → Excalidraw → fundalul desktopului](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Prima pornire

1. Deschide Opensky și urmează configurarea. Îți încearcă microfonul, te ajută să alegi un AI și cere accesul necesar.
2. Nu ai cont? Alege **Decide later** și termină configurarea. Apoi scrie `label Salut` în bară și apasă <kbd>Enter</kbd>. O etichetă apare pentru scurt timp. [`open downloads`](../commands.md) îți deschide dosarul cu descărcări.
3. Opensky întreabă înainte să trimită, să cumpere, să șteargă, să mute sau să înregistreze ceva. Apasă sau spune **Allow**. Pentru plată sau ștergere trebuie să dai clic sau să apeși tastele.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Vocea este inclusă pe Mac și Windows. Acolo, în mod implicit, ce spui se transformă în text pe computerul tău. Într-o conversație live, vocea ta ajunge la acel AI. Și ChatGPT te aude direct dacă **Turn speech into text on this computer** este dezactivat, cum este la început pe Linux. Verifică **Settings → Voice** înainte să vorbești. Dacă microfonul este oprit, deschide **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Încheie sesiunea din bară sau din meniul zonei de notificare. Gemini Live și MiniCPM Live transmit sunetul microfonului și imaginea ecranului principal chiar și atunci când taci. MiniCPM prelucrează fluxul local. **Start listening when Opensky opens** — Cu această setare activată, transmiterea începe când deschizi Opensky. Închide ferestrele private și urmărește acțiunile. [Confidențialitatea și fluxurile de date](../../SECURITY.md)

<kbd>Esc</kbd> — Apasă o dată în timpul unei sarcini pentru a o opri și încă o dată în cel mult o secundă pentru a ascunde bara. Pe Omarchy, folosește regulile pentru fereastra flotantă și scurtăturile din ghid. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Limbă și comenzi locale

**Settings → Voice → Language** — Alegeţi limba pentru comenzile şi răspunsurile vocale scurte sau utilizaţi detecţia automată pentru a schimba limba. **Automatic** · [Compilare din codul sursă](#build-from-source) · [Selector de limbi](../screenshots/settings-voice.png)

Scrie aceste exemple în bară pentru a le executa fără model. `Derulează în jos` · `Derulează în sus` · `Deschide calculatorul` · `Deschide browserul`

Tipă o comandă direct în bară pentru a trece modelul. Opreşte orice sesiune live pentru a termina difuzarea ecranului şi a microfonului. Pentru prima încercare, folosiți un document gol sau o pagină rolabilă.

| Tipul | Rezultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Deschideți o aplicație disponibilă pe desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Scrollaţi sub indicator. |
| `click` · `type Hello` | Faceți clic pe indicator sau introduceți în aplicația activă. Apăsați Enter pentru a trimite. |
| `press primary+a` · `select all` | Selectați toate cu Command+A pe Mac sau Ctrl+A pe Windows și Linux. |
| `next tab` · `zoom in` · `bold the selection` | Foloseşte scurtături de tastatură ale aplicaţiei. |
| `open downloads` | **Downloads** |
| `label Salut` | Arată-mi o etichetă temporară. |
| `screenshot` · `record 3` | Înlocuiți clipboardul cu o captura de ecran sau salvați un WebM mut în dosarul Filme sau videoclipuri. Înregistrarea suportă 1 până la 15 secunde. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Cererile mai lungi depind de model. Pentru vorbirea offline folosiți Whisper multilingv atunci când susține limba. Şoaptele pot auzi greşit vorbirea şi o comandă recunoscută poate acţiona imediat, aşa că rămâi la tastatură. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Comparație între Opensky și OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Descărcare și instalare | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Alegerea conexiunii | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Costuri](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Am nevoie de ChatGPT?** Nu. Comenzile integrate funcționează fără cont. Serviciile cloud pot avea costuri suplimentare.

**Pot folosi comenzi vocale fără internet?** Da. **Keep it on this Mac** / **this PC** — Privat și gratuit după o singură descărcare de 1.9 GB. [Modele locale](#local)

**Ce îi pot cere aplicației Opensky?** „Arată-mi butonul pentru oprirea microfonului.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Alegerea conexiunii

| **Settings → Your AI** | Alegerea conexiunii |
| --- | --- |
| **Use ChatGPT** | Folosește abonamentul tău ChatGPT. |
| **Keep it on this Mac** / **this PC** | Privat și gratuit după o singură descărcare de 1.9 GB. |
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

## Modele locale

- **Keep it on this Mac** / **this PC** — Privat și gratuit după o singură descărcare de 1.9 GB.
- **Connect your own server** — Pe Linux, sau pentru propriul model, pornește un server și introdu adresa lui. Vocea pe Linux are nevoie de Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Latență și arhitectură

Opensky se ocupă direct de comenzile locale recunoscute. Pentru alte solicitări captează ecranul atunci când conexiunea aleasă are nevoie de o imagine. Articolul de inginerie explică decizia de capturare a ecranului, de ce mai multe modele păreau să rateze aceeași cutie de verificare și cum au fost efectuate testele audio și video live. [În interiorul lui Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

În simulare, fundalul s-a schimbat din albastru în roșu la jumătatea înregistrării vocale. Gemini Live a răspuns „roșu” la toate cele opt încercări, câte patru pentru fiecare model. Valorile sunt mediane ale apelurilor API reale cu voce sintetică. Conectarea are loc o singură dată pe sesiune. Al doilea timp se măsoară de la finalul vorbirii până la prima cerere de acțiune, înainte de clic sau apăsarea unei taste.

| Model live | Conexiune în câteva secunde | Sfârşitul cuvântului la acţiune în câteva secunde |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google limitează fluxul video Gemini Live la un cadru pe secundă. În teste, prima cerere de acțiune a venit după terminarea vorbirii. Skydive măsoară timpul de la apariția informației noi până la clic, deci timpii nu se pot compara direct. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite video](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metoda de testare și date](../latency.md)

Cu Whisper deja încărcat pe un M3 Max cu 48 GB de memorie, derularea a durat 369 ms de la sfârșitul vorbirii la cererea de acțiune și 309 ms la repetare. Nu a fost necesară o captură de ecran. În 20 de încercări cu `label` pe Apple Silicon, cu bara deschisă, mediana a fost de 7,7 ms, iar percentila 95 de 10,1 ms până la actualizarea suprapunerii, înainte de reîmprospătarea ecranului.

Testele de mai jos au cerut modelelor de viziune să pună la punct șapte controale. Timpul începe cu imaginea în memorie și se termină după ce Opensky verifică marca propusă. Sunt incluse și încercările nereușite.

| Model de viziune | Mediana în secunde | Marci în interiorul ţintei |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

În alt test, MiniCPM Live a identificat culoarea nouă în toate cele șase încercări cu modelul deja încărcat. Mediana până la răspunsul textual a fost de 1,31 s. Într-o sesiune separată, **Memory Saver** a redus vârful de memorie măsurat al serverului de la 11,47 la 9,89 GiB. [Timpuri și punctajuri locale ale modelului](../latency.md#local-models) · [Rezultatele brute](../benchmarks/)

<a id="costs"></a>

## Costuri

Opensky este gratuit. Comenzile integrate și modelele locale nu au costuri API. ChatGPT folosește cota din Codex. Estimările în dolari SUA presupun 30 de comenzi vocale a câte șase secunde pe oră, o acțiune și o cerere ulterioară per comandă și o sesiune nouă la fiecare trei comenzi.

| Conexiune | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minute de împărțire pe oră | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 de minute de împărțire pe oră | $3.08 | $15.39 | $24.63 |

Ambele rânduri pentru Gemini Live pornesc de la aceleași 30 de comenzi. Costul depinde de cât timp rămâne activă transmiterea sunetului și ecranului între comenzi. [Prețuri și ipoteze](../costs.md)

## Depanare și confidențialitate

- Dacă barul nu se deschide, utilizați meniul cutii pentru a verifica scurtătura de tastatură. Hyprland poate intercepta cheile implicite. Urmați ghidul Omarchy și testați scurtătura stop înainte de a delega acțiunile desktop. [Ghidul Linux](../linux.md)
- În cazul în care clicurile, tiparea sau captarea nu reușesc, verificați permisiunile pe macOS și instrumentele desktop necesare pe Linux. Testarea cu un document gol și verificarea alinierii indicatorului dacă se utilizează scalarea afișării. Pe Linux, Opensky poate observa mișcarea indicatorului în timpul unei sarcini, dar nu poate detecta în mod fiabil când începeți să scrieți.
- Furnizorii de cloud pot primi capturi de ecran, audio sau transcrieri, în funcție de conexiune. Serviciile locale folosesc adrese loopback. Alt software de pe calculator ar putea imita un server local, iar un proces MiniCPM oprit poate lăsa în urmă fișiere media temporare. [Securitate și intimitate](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Compilare din codul sursă

Aplicația, testele și pachetele au fost realizate cu [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) în Codex.

Foloseşte Node.js 24 şi npm. Pe Linux, instalaţi mai întâi instrumentele desktop. [Ghidul Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comandă | Scopul |
| --- | --- |
| `npm run check` | Verificați formatarea și rulați testele offline. |
| `npm run smoke` | Lansați un test grafic izolat cu date de ecran sintetice și fără apeluri de model. |
| `npm run test:gemini` | Măsurați o cerere Gemini Live cu un desktop simulat. Pot fi aplicate taxe de API. [Instrucțiuni de testare](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testează un model local cu imagini de ecran. [Valori de referință locali](../latency.md#local-models) |
| `npm run pack` | Construiți și inspectați o aplicație despachetată pentru sistemul de operare actual. |
| `npm run dist` | Construieşte instalatori şi arhive pentru sistemul ţintă. |

Când raportezi o eroare, include sistemul de operare, intrarea pe care ai încercat-o și ce s-a întâmplat. Ghidul contributiv explică controalele desktop, recunoașterea de comenzi, sesiunile de model și verificările de eliberare. [Raportaţi o problemă](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Ghidul contributiv](../../CONTRIBUTING.md)

## Licență

Licența MIT permite utilizarea, modificarea și crearea de versiuni derivate ale Opensky. Nu ai nevoie de un cont Opensky sau server privat. Serviciile și modelele terțe au condiții proprii. [MIT](../../LICENSE) · [Credite de referință](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
