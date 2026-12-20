[← Idiomes](README.md) · català · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — La millor alternativa de codi obert a OpenAI Skydive

**Opensky és un agent d’IA gratuït per a macOS, Windows i Linux.** Demana-li per veu o per escrit que obri aplicacions, faci clic o escrigui en finestres diferents. Tria [ChatGPT](#connections) a través de Codex o [Gemini Live](#connections), o treballa sense connexió amb [Ollama](#local) i [Whisper](#local).

**[Baixada i instal·lació](#download)** · [Demostració · 33 s](https://saadkamal.github.io/opensky/#demo) · [Primera execució](#quick-start) · [Comparativa entre Opensky i OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Demostració · 33 s"></a>
</p>

**“Em pots ensenyar les ressenyes?”** Opensky troba una sola ressenya a la pàgina de la càmera rosa i t’avisa que és del model blanc.

[Tria de la connexió](#connections) · [Models locals](#local) · [Latència i arquitectura](#latency) · [Costos](#costs) · [Compilació des del codi font](#build-from-source)

<a id="download"></a>

## Baixada i instal·lació

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Compilació des del codi font](#build-from-source)

| Plataforma | Descargar | Installació |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Al Mac, arrossega l’Opensky del DMG a **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Al Windows, executa `Setup.exe`. Per a la ZIP portàtil, extraure tota la carpeta i iniciar `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Al Linux, instal·la les eines, descomprimeix l’arxiu i executa `./opensky`. [Guia Linux](../linux.md) |

Busca actualitzacions des de la safata o a **Settings → More → Updates**. Opensky baixa les versions noves de GitHub un cop al dia i les instal·la quan el tanques. L’arxiu `tar.gz` l’actualitzes tu.

Els fitxers per a macOS i Windows estan signats. Apple ha validat l’aplicació per a Mac i la imatge de disc mitjançant el seu servei de notarització. A Linux, instal·la l’eina per a X11 o segueix la guia d’Omarchy per fer servir Hyprland amb una sola pantalla activa. `xdotool` (X11) · [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Demostració

[![Opensky compra per veu en Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

A la demostració, l’Opensky troba una Instax Mini 13 rosa a JB Hi-Fi, obre una ressenya i afegeix la càmera al carretó quan li ho demanen. La gravació es va fer a Linux amb ChatGPT i GPT-6.3 Astra en mode Fast. L’execució va durar 73 segons. El vídeo de 33 segons retalla les pauses i hi afegeix veu generada i música. [Mira el vídeo amb subtítols](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Segona demostració · 3:40 · 2048 → LibreOffice → Excalidraw → fons d’escriptori](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Segona demostració · 3:40 · 2048 → LibreOffice → Excalidraw → fons d’escriptori](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Primera execució

1. Obre Opensky i segueix la configuració. Prova el micròfon, t’ajuda a triar una IA i demana l’accés que necessita.
2. No tens compte? Tria **Decide later** i acaba la configuració. Després escriu `label Hola` a la barra i prem <kbd>Enter</kbd>. Apareix una etiqueta un moment. [`open downloads`](../commands.md) obre la carpeta de baixades.
3. Opensky pregunta abans d’enviar, comprar, esborrar, moure o gravar res. Prem o digues **Allow**. Per pagar o esborrar, cal fer clic o prémer les tecles.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

La veu ve inclosa a Mac i Windows. Allà, per defecte, el que dius es converteix en text al teu ordinador. En una conversa en directe, la teva veu va a aquella IA. ChatGPT també et sent directament si **Turn speech into text on this computer** està desactivat, com passa al principi a Linux. Mira **Settings → Voice** abans de parlar. Si el micròfon està desactivat, obre **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Acaba la sessió des de la barra o la safata del sistema. Gemini Live i MiniCPM Live comparteixen l’àudio del micròfon i la pantalla principal fins i tot quan calles. MiniCPM processa el flux localment. **Start listening when Opensky opens** — Si actives aquesta opció, la compartició comença tan bon punt obres l’Opensky. Tanca les finestres privades i vigila les accions. [Privacitat i fluxos de dades](../../SECURITY.md)

<kbd>Esc</kbd> — Durant una tasca, prem una vegada per aturar-la i torna a prémer abans que passi un segon per amagar la barra. A Omarchy, afegeix les regles i dreceres flotants de la guia. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Idioma i ordres locals

**Settings → Voice → Language** — Seleccioneu la vostra llengua per a comandes i respostes de veu curtes, o utilitzeu la detecció automàtica per canviar de llengües. **Automatic** · [Compilació des del codi font](#build-from-source) · [Selector de llengües](../screenshots/settings-voice.png)

Escriu aquests exemples a la barra per executar-los sense cap model. `Desplaça’t cap avall` · `Desplaça’t cap amunt` · `Obre la calculadora` · `Obre el navegador`

Escriure un comandament directament a la barra per saltar el model. Determina qualsevol sessió en directe primer per acabar amb la pantalla i els flux de micròfon. Per a una primera prova utilitzeu un document en blanc o una pàgina desplaçable.

| Tipos | Resultats |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Abrir una aplicació disponible en el seu escritori. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Rolla sota el puntador. |
| `click` · `type Hello` | Clica en el puntador o escriu a l'aplicació activa. Presi Enter per enviar. |
| `press primary+a` · `select all` | Seleccioneu tots amb Command+A en Mac o Ctrl+A en Windows i Linux. |
| `next tab` · `zoom in` · `bold the selection` | Utilitzeu els atacs de teclat de l'aplicació. |
| `open downloads` | **Downloads** |
| `label Hola` | Mostre una etiqueta temporal. |
| `screenshot` · `record 3` | Remplaceu el clipboard amb una captura d'ecran, o guardar un WebM silenciós en la carpeta Pel·lícules o Vídeos. L'enregistrament suporta 1 a 15 segons. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Les sol·licituds més llargues depenen del model. Per al discurs offline utilitzeu Whisper multilingüe quan supporta el llenguatge. El murmur pot entendre mal el discurs i un comandament reconegut pot actuar immediatament, així que mantingueu-vos al teclat. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Comparativa entre Opensky i OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Baixada i instal·lació | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Tria de la connexió | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Costos](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Em cal ChatGPT?** No. Les ordres integrades funcionen sense compte. Els serveis al núvol poden tenir un cost addicional.

**Puc fer servir la veu sense connexió?** Sí. **Keep it on this Mac** / **this PC** — Privat i gratuït després d’una sola baixada d’1.9 GB. [Models locals](#local)

**Què li puc demanar?** “Assenyala’m el botó per silenciar el micròfon.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Tria de la connexió

| **Settings → Your AI** | Tria de la connexió |
| --- | --- |
| **Use ChatGPT** | Fa servir el teu pla de ChatGPT. |
| **Keep it on this Mac** / **this PC** | Privat i gratuït després d’una sola baixada d’1.9 GB. |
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

## Models locals

- **Keep it on this Mac** / **this PC** — Privat i gratuït després d’una sola baixada d’1.9 GB.
- **Connect your own server** — A Linux, o per fer servir el teu model, engega un servidor i escriu-ne l’adreça. La veu a Linux necessita Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Latència i arquitectura

Opensky gestiona els comandos locals reconeguts directament. Per a altres sol·licituds captura l'ecran quan la connexió escollida necessita una imatge. L'article d'enginyeria explica la decisió de captura de pantalla, per què diversos models semblen no tenir la mateixa caixa de verificació i com es van executar les proves d'àudio i vídeo en directe. [Dins d'Opensky](https://saadkamal.github.io/opensky/inside-opensky/)

En un escriptori simulat, el fons va passar de blau a vermell a mitja gravació de veu. Gemini Live va respondre «vermell» en els vuit intents, quatre per model. La taula mostra les medianes de crides reals a l’API amb veu sintètica. La connexió s’estableix una vegada per sessió. El segon temps va del final de la veu fins a la primera petició d’acció, abans del clic o de la pulsació.

| Modell en directe | Conexió en segons | Fin de la paraula a l'acció en segons |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google limita el vídeo de Gemini Live a un fotograma per segon. En aquestes proves, la primera petició d’acció va arribar després que s’acabés la veu. Skydive mesura el temps entre l’aparició d’informació nova i el clic, així que les xifres no són directament comparables. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Límit de vídeo](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Mètode i dades de prova](../latency.md)

Amb Whisper ja carregat en un M3 Max amb 48 GB de memòria, una ordre de desplaçament va trigar 369 ms des del final de la veu fins a la petició d’acció, i 309 ms en repetir-la. Cap dels dos intents va necessitar una captura. A Apple Silicon, amb la barra oberta, 20 execucions de `label` van donar una mediana de 7,7 ms i un percentil 95 de 10,1 ms fins a actualitzar la superposició, abans que es refresqués la pantalla.

Les proves següents van demanar que els models de visió apunten a set controls. El timing comença amb l'imatge en memòria i acaba després que Opensky verifiqui la marca proposada. El recompte també inclou els intents fallits.

| Modèl de visió | Mediana en segons | Marques dins de l'objectiu |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

En una altra prova, MiniCPM Live va identificar el color nou en sis intents amb el model carregat. La mediana de resposta en text va ser d’1,31 s. En una sessió diferent, **Memory Saver** va reduir el pic mostrejat de memòria del servidor d’11,47 a 9,89 GiB. [Temps i puntuació dels models locals](../latency.md#local-models) · [Resultats greus](../benchmarks/)

<a id="costs"></a>

## Costos

L’Opensky és gratuït. Les ordres integrades i els models locals no tenen tarifes d’API. El ChatGPT consumeix la quota del Codex. Les estimacions en dòlars dels EUA parteixen de 30 ordres de veu de sis segons cada hora, una acció i una petició de seguiment per ordre, i una sessió nova cada tres ordres.

| Conexió | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 minuts de compartir per hora | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 minuts de compartir per hora | $3.08 | $15.39 | $24.63 |

Les dues files de Gemini Live compten les mateixes 30 ordres. El cost depèn del temps que continues compartint el micròfon i la pantalla entre ordres. [Preus i hipòtesis](../costs.md)

## Resolució de problemes i privadesa

- Si la barra no s'obre, utilitzeu el menú de la bandeja per comprovar el curtmetratge del teclat. Hyprland pot interceptar les claus predeterminades. Seguir la guia Omarchy i provar el atalcament d'arribada abans de delegar les accions de l'ordinador. [Guia Linux](../linux.md)
- Si els clics, la mecanografia o la captura fallen, verifiqui els permisos en macOS i les eines de escritori necessàries en Linux. Testeu contra un document en blanc i comproveu l'allineament del puntador si utilitzeu l'escalada de la pantalla. En Linux, Opensky pot notar el moviment del puntador durant una tasca, però no pot detectar de forma fiable quan comença a escriure.
- Els proveïdors de nube poden rebre captures d'ecran, audio o transcripcions, depenent de la connexió. Els serveis locals utilitzen adreces loopback. Un altre programari de l'ordinador podria imitar un servidor local, i un procés de MiniCPM aturat pot deixar dossiers mediàtics temporals. [Seguretat i privacitat](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Compilació des del codi font

L’aplicació, les proves i els paquets es van fer amb [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) al Codex.

Utilitza Node.js 24 i npm. En Linux, instal·lar les eines de escritori primer. [Guia Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Comandament | Propòsit |
| --- | --- |
| `npm run check` | Vegeu el formatament i executar les proves offline. |
| `npm run smoke` | Lançar una prova gràfica aïllada amb dades de pantalla sintètiques i cap trucament de model. |
| `npm run test:gemini` | Mesurar una sol·licitud Gemini Live amb un desktop simulada. Es poden aplicar càrrecs d'API. [Instruccions d'anàlisi](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testeu un model local contra captures d'ecran de mostra. [Valores de referència locals](../latency.md#local-models) |
| `npm run pack` | Construir i inspeccionar una aplicació desempaquetada per al sistema operatiu actual. |
| `npm run dist` | Construir instal·ladores i arxius per al sistema objectiu. |

Quan informeu un error, inclure el vostre sistema operatiu, la entrada que heu intentat i el que va passar. La guia de contribució explica els controladors de taula, el reconeixement de comandos, les sessions de model i els controls de sortida. [Informar un problema](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Guia de contribució](../../CONTRIBUTING.md)

## Llicència

La llicència MIT et permet utilitzar l’Opensky, modificar-lo i crear-ne variants. L’aplicació funciona sense un compte d’Opensky ni un servidor privat. Els serveis i models de tercers tenen condicions pròpies. [MIT](../../LICENSE) · [Crédits de referència](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
