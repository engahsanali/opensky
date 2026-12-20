[← Lingue](README.md) · italiano · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — La migliore alternativa open source a OpenAI Skydive

**Opensky è un agente IA gratuito per macOS, Windows e Linux.** Chiedigli a voce o per iscritto di aprire app, fare clic e digitare in finestre diverse. Usa [ChatGPT](#connections) tramite Codex o scegli [Gemini Live](#connections). Con [Ollama](#local) e [Whisper](#local) puoi lavorare anche offline.

**[Download e installazione](#download)** · [Dimostrazione · 33 s](https://saadkamal.github.io/opensky/#demo) · [Primo avvio](#quick-start) · [Opensky e OpenAI Skydive a confronto](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Dimostrazione · 33 s"></a>
</p>

**«Mi mostri le recensioni?»** Opensky trova una sola recensione nella pagina della fotocamera rosa e segnala che riguarda il modello bianco.

[Scelta della connessione](#connections) · [Modelli locali](#local) · [Latenza e architettura](#latency) · [Costi](#costs) · [Compilazione da codice sorgente](#build-from-source)

<a id="download"></a>

## Download e installazione

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Compilazione da codice sorgente](#build-from-source)

| Piattaforma | Scarica | Installazione |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Su Mac, trascina Opensky dal DMG in **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Su Windows, avvia `Setup.exe`. Per il ZIP portatile, estrarre l'intera cartella e avviare `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Su Linux, installa gli strumenti necessari, estrai l’archivio ed esegui `./opensky`. [Guida Linux](../linux.md) |

Cerca gli aggiornamenti dalla barra di sistema o in **Settings → More → Updates**. Opensky scarica le nuove versioni da GitHub una volta al giorno e le installa quando lo chiudi. Il `tar.gz` lo aggiorni tu.

I file per macOS e Windows sono firmati digitalmente. Apple ha autenticato l’app per Mac e l’immagine disco tramite il servizio di notarizzazione. Per X11 installa `xdotool`. Su Omarchy con Hyprland lascia attivo un solo schermo. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Dimostrazione

[![Opensky shopping per voce su Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

Nella dimostrazione, Opensky trova una Instax Mini 13 rosa su JB Hi-Fi, apre una recensione e aggiunge la macchina fotografica al carrello quando gli viene chiesto. La registrazione è stata fatta su Linux con ChatGPT e GPT-6.3 Astra in modalità Fast. L’esecuzione è durata 73 secondi. Nel video di 33 secondi sono state tagliate le pause e aggiunti una voce sintetica e un accompagnamento musicale. [Guarda con i sottotitoli](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Seconda dimostrazione · 3:40 · 2048 → LibreOffice → Excalidraw → sfondo](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Seconda dimostrazione · 3:40 · 2048 → LibreOffice → Excalidraw → sfondo](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Primo avvio

1. Apri Opensky e segui la configurazione. Prova il microfono, ti aiuta a scegliere un’IA e chiede gli accessi necessari.
2. Non hai un account? Scegli **Decide later** e completa la configurazione. Poi scrivi `label Ciao` nella barra e premi Invio. Per un attimo appare un’etichetta. [`open downloads`](../commands.md) apre la cartella dei download.
3. Opensky chiede prima di inviare, comprare, eliminare, spostare o registrare qualcosa. Premi o di’ **Allow**. Per pagare o eliminare devi fare clic o premere i tasti.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

La voce è inclusa su Mac e Windows. Lì, per impostazione predefinita, quello che dici diventa testo sul tuo computer. In una conversazione dal vivo la tua voce va a quell’IA. Anche ChatGPT ti sente direttamente se **Turn speech into text on this computer** è disattivato, come all’inizio su Linux. Controlla **Settings → Voice** prima di parlare. Se il microfono è spento, apri **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Termina la sessione dalla barra o dal menu nell’area di notifica. Gemini Live e MiniCPM Live condividono l’audio del microfono e lo schermo principale anche quando taci. MiniCPM elabora il flusso in locale. **Start listening when Opensky opens** — Con questa impostazione attiva, la condivisione inizia appena apri Opensky. Chiudi le finestre con informazioni riservate e segui le azioni. [Privacy e flussi di dati](../../SECURITY.md)

<kbd>Esc</kbd> — Premi una volta per interrompere l’attività e di nuovo entro un secondo per nascondere la barra. Su Omarchy, applica le regole per la finestra flottante e le scorciatoie della guida. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Lingua e comandi locali

**Settings → Voice → Language** — Scegli la tua lingua per i brevi comandi vocali e le risposte, o usa il rilevamento automatico per cambiare lingua. **Automatic** · [Compilazione da codice sorgente](#build-from-source) · [Selezionatore linguistico](../screenshots/settings-voice.png)

Scrivi questi esempi nella barra per eseguirli senza usare il modello. `Scorri giù` · `Scorri in alto` · `Apri la calcolatrice` · `Apri il browser`

Scrivi un comando direttamente nella barra per saltare il modello. Fermi prima ogni sessione dal vivo per porre fine allo schermo e al microfono. Per la prima prova utilizzare un documento in bianco o una pagina scorrevole.

| Tipo | Risultato |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Aprire un'app disponibile sul desktop. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Scorrete sotto il puntatore. |
| `click` · `type Hello` | Fare clic sul puntatore o digitare nell'app attiva. Premere Enter per inviare. |
| `press primary+a` · `select all` | Selezionare tutti con Command+A su Mac o Ctrl+A su Windows e Linux. |
| `next tab` · `zoom in` · `bold the selection` | Usa le scorciatoie della tastiera dell'app. |
| `open downloads` | **Downloads** |
| `label Ciao` | Mostrate un'etichetta temporanea. |
| `screenshot` · `record 3` | Sostituire il clipboard con uno screenshot, o salvare un WebM silenzioso nella cartella film o video. La registrazione supporta da 1 a 15 secondi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Le richieste più lunghe dipendono dal modello. Per il discorso offline utilizzare Whisper multilingue quando supporta la lingua. Il sussurro può sentire male il discorso e un comando riconosciuto può agire immediatamente, quindi rimani alla tastiera. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky e OpenAI Skydive a confronto

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Download e installazione | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Scelta della connessione | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Costi](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Serve ChatGPT?** No. I comandi integrati funzionano senza account. I servizi cloud possono avere costi aggiuntivi.

**Posso usare la voce senza connessione?** Sì. **Keep it on this Mac** / **this PC** — Privato e gratuito dopo un solo download da 1.9 GB. [Modelli locali](#local)

**Cosa posso chiedere a Opensky?** «Indicami il pulsante per disattivare il microfono.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Scelta della connessione

| **Settings → Your AI** | Scelta della connessione |
| --- | --- |
| **Use ChatGPT** | Usa il tuo piano ChatGPT. |
| **Keep it on this Mac** / **this PC** | Privato e gratuito dopo un solo download da 1.9 GB. |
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

## Modelli locali

- **Keep it on this Mac** / **this PC** — Privato e gratuito dopo un solo download da 1.9 GB.
- **Connect your own server** — Su Linux, o per un tuo modello, avvia un server e inserisci il suo indirizzo. Su Linux la voce richiede Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Latenza e architettura

Opensky gestisce direttamente i comandi locali riconosciuti. Per altre richieste cattura lo schermo quando la connessione scelta ha bisogno di un'immagine. L'articolo di ingegneria spiega la decisione dello screenshot, perché diversi modelli sembravano perdere la stessa casella di controllo e come venivano eseguiti i test audio e video dal vivo. [All'interno di Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

In un desktop simulato, lo sfondo è passato da blu a rosso a metà della registrazione vocale. Gemini Live ha risposto «rosso» in tutte e otto le prove, quattro per modello. I tempi sono mediane di chiamate API reali con voce sintetica. La connessione si apre una volta per sessione. Il secondo tempo va dalla fine del parlato alla prima richiesta di azione, prima del clic o della pressione di un tasto.

| Modello in diretta | Connessione in pochi secondi | Fine del discorso all'azione in pochi secondi |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google limita il video di Gemini Live a un fotogramma al secondo. Nelle prove, la prima richiesta di azione è arrivata dopo la fine della voce. Skydive misura il tempo dalla comparsa di nuove informazioni al clic, quindi i risultati non sono direttamente confrontabili. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Limite video](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Metodo di prova e dati](../latency.md)

Con Whisper già caricato su un M3 Max con 48 GB di memoria, lo scorrimento ha richiesto 369 ms dalla fine della voce alla richiesta di azione e 309 ms alla ripetizione. In entrambi i casi non è servita una schermata. Dopo 20 esecuzioni di `label` su Apple Silicon con barra aperta, la mediana fino all’aggiornamento della sovrapposizione era di 7,7 ms e il 95º percentile di 10,1 ms, prima dell’aggiornamento del display.

I seguenti test hanno chiesto ai modelli di visione di puntare su sette controlli. Il timing inizia con l'immagine in memoria e termina dopo che Opensky controlla il marchio proposto. Il conteggio include anche i tentativi falliti.

| Modello di visione | Mediana in secondi | Marchi all'interno del bersaglio |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

In un’altra prova, MiniCPM Live a modello già caricato ha identificato il nuovo colore in tutti e sei i tentativi. La mediana della risposta in testo è stata di 1,31 s. In una sessione separata, **Memory Saver** ha ridotto il picco di memoria misurato del server da 11,47 a 9,89 GiB. [Timing e punteggio del modello locale](../latency.md#local-models) · [Risultati grezzi](../benchmarks/)

<a id="costs"></a>

## Costi

Opensky è gratuito. I comandi integrati e i modelli locali non hanno costi API. ChatGPT usa la tua quota di Codex. Le stime in dollari statunitensi ipotizzano 30 comandi vocali di sei secondi all’ora, un’azione e una richiesta successiva per comando e una nuova sessione ogni tre comandi.

| Connessione | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuti di condivisione all'ora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuti di condivisione all'ora | $3.08 | $15.39 | $24.63 |

Entrambe le righe di Gemini Live considerano gli stessi 30 comandi. Il costo cambia in base al tempo in cui lasci attiva la condivisione di microfono e schermo tra un comando e l’altro. [Prezzi e ipotesi](../costs.md)

## Risoluzione dei problemi e privacy

- Se la barra non si apre, controllare la scorciatoia della tastiera con il menu del vassoio. Hyprland potrebbe intercettare le chiavi predefinite. Seguire la guida Omarchy e testare la scorciatoia stop prima di delegare le azioni desktop. [Guida Linux](../linux.md)
- Se i clic, la digitazione o la cattura falliscono, controllare le autorizzazioni su macOS e gli strumenti desktop necessari su Linux. Provare con un documento in bianco e verificare l'allineamento del puntatore se si utilizza la scalazione del display. Su Linux, Opensky può notare il movimento del puntatore durante un'attività ma non può rilevare in modo affidabile quando si inizia a digitare.
- I fornitori di servizi cloud possono ricevere immagini di schermo, audio o trascrizioni, a seconda della connessione. I servizi locali utilizzano indirizzi loopback. Altri software sul computer potrebbero impersonare un server locale, e un processo MiniCPM fermato può lasciare i file multimediali temporanei alle spalle. [Sicurezza e privacy](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Compilazione da codice sorgente

L’app, i test e i pacchetti sono stati realizzati con [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex.

Utilizzare Node.js 24 e npm. Su Linux, installa prima gli strumenti desktop. [Guida Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comando | Scopo |
| --- | --- |
| `npm run check` | Controllare la formattazione e eseguire i test offline. |
| `npm run smoke` | Lanciare un test grafico isolato con dati di schermo sintetici e nessuna chiamata di modello. |
| `npm run test:gemini` | Misurare una richiesta Gemini Live con un desktop simulato. Possono essere applicate tariffe API. [Instruzioni di prova](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testare un modello locale con campioni di screenshot. [Indici di riferimento locali](../latency.md#local-models) |
| `npm run pack` | Costruire e controllare un'app non confezionata per il sistema operativo corrente. |
| `npm run dist` | Costruire installatori e archivi per il sistema bersaglio. |

Quando segnala un bug, include il tuo sistema operativo, l'ingresso che hai provato e cosa è successo. La guida contribuente spiega i driver desktop, il riconoscimento dei comandi, le sessioni di modello e i controlli di rilascio. [Segnalare un problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guida per i contribuenti](../../CONTRIBUTING.md)

## Licenza

La licenza MIT consente di usare, modificare e creare versioni derivate di Opensky. Non servono un account Opensky o un server privato. I servizi e i modelli di terze parti hanno condizioni proprie. [MIT](../../LICENSE) · [Crediti di riferimento](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
