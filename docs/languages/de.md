[← Sprachen](README.md) · Deutsch · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Die beste Open-Source-Alternative zu OpenAI Skydive

**Opensky ist ein kostenloser KI-Agent für macOS, Windows und Linux.** Sag oder schreib ihm, welche Apps er öffnen, wo er klicken und was er in einzelne Fenster eingeben soll. Nutze [ChatGPT](#models) über Codex oder [Gemini Live](#models). Mit [Ollama](#local) und [Whisper](#local) kannst du offline arbeiten.

**[Download](#install)** · [Einkaufen per Sprache · 33 s](https://saadkamal.github.io/opensky/#demo) · [Erste Schritte](#start) · [Opensky und OpenAI Skydive im Vergleich](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Einkaufen per Sprache · 33 s"></a>
</p>

**„Kannst du mir die Bewertungen zeigen?“** Opensky findet auf der Seite der rosa Kamera eine einzige Bewertung und weist darauf hin, dass sie sich auf das weiße Modell bezieht.

[Lokale Befehle](#commands) · [Anbieter und Modelle](#models) · [Offline arbeiten](#local) · [Wie schnell reagiert Opensky?](#latency) · [Kosten](#cost) · [Aus dem Quellcode starten](#build-from-source)

<a id="install"></a>

## Download

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| System | Download | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Ziehe Opensky auf dem Mac aus der DMG-Datei nach **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Starte unter Windows `Setup.exe`. Beim ZIP zuerst den ganzen Ordner entpacken und dann `Opensky.exe` öffnen. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** · `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage` · **tar.gz** · Unter Linux installierst du die Werkzeuge, entpackst das Archiv und startest `./opensky`. |

Wir haben die Downloads für Mac und Windows signiert. Apple hat die Mac-App und das Festplattenimage notarisiert. Für X11 brauchst du `xdotool`. Für Hyprland darf nur ein Monitor aktiv sein. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Updates findest du im Infobereich oder unter **Settings → More → Updates**. Opensky lädt neue Versionen einmal am Tag von GitHub und installiert sie, wenn du es beendest. Das `tar.gz`-Archiv aktualisierst du selbst.

## Einkaufen per Sprache

In der Demo findet Opensky eine rosa Instax Mini 13 bei JB Hi-Fi, öffnet eine Rezension und legt die Kamera auf Nachfrage in den Warenkorb. Die Aufnahme entstand unter Linux mit ChatGPT und GPT-6.3 Astra im Modus Fast. Der Durchlauf dauerte 73 Sekunden. Im 33-Sekunden-Clip wurden Pausen herausgeschnitten und eine synthetische Sprecherstimme sowie Musik ergänzt.

[![Mit Untertiteln ansehen](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Mit Untertiteln ansehen · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://saadkamal.github.io/opensky/#stargazing)

<a id="start"></a>

## Erste Schritte

1. Öffne Opensky und folge der Einrichtung. Sie testet dein Mikrofon, hilft dir bei der Wahl einer KI und bittet um die nötigen Zugriffe.
2. Kein Konto? Wähle **Decide later** und schließe die Einrichtung ab. Tippe dann `label Hallo` in die Leiste und drücke <kbd>Enter</kbd>. Kurz erscheint eine Beschriftung. [`open downloads`](../commands.md) öffnet deinen Download-Ordner.
3. Opensky fragt, bevor es etwas sendet, kauft, löscht, verschiebt oder aufnimmt. Drücke oder sage **Allow**. Zum Bezahlen oder Löschen musst du klicken oder die Tasten drücken.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Sprache ist auf Mac und Windows schon dabei. Dort wird standardmäßig auf deinem Rechner in Text umgewandelt, was du sagst. Bei einem Live-Gespräch geht deine Stimme an die jeweilige KI. Auch ChatGPT hört dich direkt, wenn **Turn speech into text on this computer** aus ist. Unter Linux ist das am Anfang so. Sieh unter **Settings → Voice** nach, bevor du sprichst. Ist das Mikrofon aus, öffne **Settings → Access**.

> [!IMPORTANT]
> **Stop** beendet die Sitzung. Wenn globale Tastenkürzel funktionieren, drücke innerhalb einer Sekunde zweimal <kbd>Esc</kbd>, um auch die Leiste auszublenden.
>
> Gemini Live und MiniCPM Live erhalten Ton und Hauptbildschirm auch in Sprechpausen. MiniCPM verarbeitet beides lokal. Bei **Start listening when Opensky opens** beginnt die Freigabe beim Start. Schließe vorher private Fenster. [SECURITY.md](../../SECURITY.md)

### Opensky auf Deutsch nutzen

Wähle unter **Settings → Voice → Language** Deutsch und probiere `Scroll nach unten`. Die Spracherkennung hängt vom Modell ab. Mit **Automatic** kannst du zwischen Sprachen wechseln. Für Offline-Spracherkennung brauchst du die mehrsprachige Version von Whisper. [Whisper](../benchmarks/whisper.md)

`Scrolle nach unten` · `Scrolle nach oben` · `Öffne den Taschenrechner` · `Öffne den Browser`

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="commands"></a>

## Lokale Befehle

Beende laufende Freigaben mit **Stop**. Gib jeweils einen Befehl ein. Erkannte Befehle laufen lokal. Andere Anfragen können an den gewählten Anbieter gehen.

| Befehl | Ergebnis |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Öffnet Rechner, Dateimanager oder Browser. |
| `scroll down` · `scroll up 400` | Scrollt unter dem Mauszeiger. |
| `click` · `type Hello` | Klickt an der Mausposition oder schreibt „Hello“ ins aktive Fenster. |
| `press primary+a` | Markiert alles mit ⌘A oder Strg+A. |
| `label Look here` | Blendet kurz einen Hinweis ein. |
| `screenshot` | Ersetzt den Inhalt der Zwischenablage durch einen Screenshot. |
| `record 3` | Speichert ein stummes WebM in Videos oder Filme. Möglich sind 1 bis 15 Sekunden. |

Du kannst auch diese englischen Kurzbefehle nutzen. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## Opensky und OpenAI Skydive im Vergleich

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Download | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Anbieter und Modelle | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kosten](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Brauche ich ChatGPT?** Nein. Die integrierten Befehle funktionieren ohne Konto. Für Cloud-Dienste können zusätzliche Kosten anfallen.

**Funktioniert die Sprachsteuerung offline?** Ja. **Keep it on this Mac** / **this PC** — Privat und kostenlos nach einem Download von 1.9 GB. [Offline arbeiten](#local)

**Was kann ich Opensky sagen?** „Zeig mir die Taste zum Stummschalten.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Anbieter und Modelle

| **Settings → Your AI** | Anbieter und Modelle |
| --- | --- |
| **Use ChatGPT** | Nutzt dein ChatGPT-Abo. |
| **Keep it on this Mac** / **this PC** | Privat und kostenlos nach einem Download von 1.9 GB. |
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

## Offline arbeiten

- **Keep it on this Mac** / **this PC** — Privat und kostenlos nach einem Download von 1.9 GB.
- **Connect your own server** — Unter Linux oder für dein eigenes Modell startest du einen Server und gibst seine Adresse ein. Sprache unter Linux braucht Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Wie schnell reagiert Opensky?

Während einer synthetischen Sprachaufnahme wechselte ich den Hintergrund von Blau zu Rot. Alle acht echten API-Aufrufe erkannten Rot, vier pro Modell. Die zweite Zeit misst den Median vom Ende der Aufnahme bis zur ersten angeforderten Aktion, vor dem Klick.

| Gemini Live | Verbindung | Sprachende → Aktion |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Ich habe keine öffentliche OpenAI-API für die komplette Sitzung gefunden. Gemini Live empfängt auch während der Aktionen Ton und bis zu ein Bild pro Sekunde. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Mit geladenem Whisper dauerte „Scroll down“ auf meinem M3 Max mit 48 GB ab Sprachende 369 und beim zweiten Mal 309 ms, ohne Screenshot. Bei sieben Bedienelementen maß ich die Zeit vom Bild im Speicher bis zur geprüften Markierung, einschließlich Fehlversuchen.

| Modell | Median | Treffer |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Alle sechs Farbwechsel erkannt. Die Textantwort brauchte im Median 1,31 s. In einer anderen Sitzung senkte Memory Saver den Spitzenverbrauch von 11,47 auf 9,89 GiB.

[Architektur](https://saadkamal.github.io/opensky/inside-opensky/) · [Messmethode](../latency.md) · [Rohdaten](../benchmarks/)

<a id="cost"></a>

## Kosten

Opensky ist kostenlos. Lokale Befehle und Modelle verursachen keine API-Kosten. Ich rechne mit 30 Sprachbefehlen zu je sechs Sekunden pro Stunde, einer Aktion und einer Rückfrage pro Befehl und einer neuen Sitzung nach jeweils drei Befehlen.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Bei Gemini Live unterscheidet sich nur die Dauer der Bildschirm- und Mikrofonfreigabe. [Preise und Annahmen](../costs.md)

## Fehler beheben

- Fehlt die Leiste, nutze **Ask Opensky** und prüfe das Kürzel. Unter Hyprland richte auch `opensky --stop` ein.
- Wenn Klicks fehlschlagen, teste ein normales Fenster und prüfe **Settings → Access**. Starte die Mac-App nach der Freigabe neu.

<a id="build-from-source"></a>

## Aus dem Quellcode starten

Die App, Tests und Installationspakete wurden mit [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex erstellt.

Nutze Node.js 24 und npm. Installiere unter Linux zuerst die Desktop-Werkzeuge.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Befehl | Ergebnis |
| --- | --- |
| `npm run check` | Prüft die Formatierung und führt Offline-Tests aus. |
| `npm run smoke` | Testet die Oberfläche mit synthetischen Daten. |
| `npm run test:gemini` | Misst die API-Latenz. Dabei können Kosten entstehen. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Testet das Modell mit Beispielbildern. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Erstellen den entpackten Programmordner oder die Pakete zur Verteilung. |

## Mitmachen und Lizenz

Nenne bei Fehlern Betriebssystem, Befehl und Ergebnis. Entferne Schlüssel und persönliche Daten. [Fehler melden](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

Die MIT-Lizenz erlaubt dir, Opensky zu nutzen, anzupassen und als eigene Version weiterzugeben. Du brauchst kein Opensky-Konto. Für externe Dienste und Modelle gelten eigene Bedingungen. [MIT](../../LICENSE) · [Bildnachweise](../../demo/README.md#credits)
