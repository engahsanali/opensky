[← Langues](README.md) · Français · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — La meilleure alternative open source à OpenAI Skydive

**Opensky est un agent IA gratuit pour macOS, Windows et Linux.** Demandez-lui à la voix ou par écrit d’ouvrir des applications, de cliquer ou de saisir du texte dans différentes fenêtres. Utilisez [ChatGPT](#models) via Codex ou choisissez [Gemini Live](#models). Avec [Ollama](#local) et [Whisper](#local), vous pouvez travailler hors ligne.

**[Téléchargement](#install)** · [Faire ses achats à la voix · 33 s](https://saadkamal.github.io/opensky/#demo) · [Premiers pas](#start) · [Opensky et OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Faire ses achats à la voix · 33 s"></a>
</p>

**« Tu peux me montrer les avis ? »** Opensky repère le seul avis sur la page de l’appareil photo rose et signale qu’il concerne le modèle blanc.

[Commandes locales](#commands) · [Connexions et modèles](#models) · [Utilisation hors ligne](#local) · [Temps de réponse](#latency) · [Coûts](#cost) · [Lancer depuis les sources](#build-from-source)

<a id="install"></a>

## Téléchargement

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Système | Téléchargement | Installation |
| --- | --- | --- |
| macOS · Apple Silicon | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Sur Mac, glissez Opensky du DMG vers **Applications**. |
| Windows · x64 | [**Setup.exe**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Sous Windows, lancez `Setup.exe`. Si vous choisissez le ZIP, extrayez tout le dossier avant d’ouvrir `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** · `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage` · **tar.gz** · Sous Linux, installez les outils, décompressez l’archive et lancez `./opensky`. |

Nous avons signé les fichiers pour Mac et Windows. Apple a notarié l’application Mac et l’image disque. Sous X11, installez `xdotool`. La prise en charge de Hyprland exige un seul écran actif. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Cherchez les mises à jour depuis la zone de notification ou dans **Settings → More → Updates**. Opensky récupère les nouvelles versions sur GitHub une fois par jour et les installe quand vous le quittez. Le `tar.gz` se met à jour à la main.

## Faire ses achats à la voix

Dans la démonstration, Opensky trouve un Instax Mini 13 rose chez JB Hi-Fi, ouvre un avis et ajoute l’appareil photo au panier sur demande. La vidéo a été enregistrée sous Linux avec ChatGPT et GPT-6.3 Astra en mode Fast. L’exécution a duré 73 secondes. Le montage de 33 secondes coupe les pauses et ajoute une voix de synthèse et de la musique.

[![Regarder avec les sous-titres](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Regarder avec les sous-titres · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**2048 → LibreOffice → Excalidraw → ESA/Webb · 3:40**](https://saadkamal.github.io/opensky/#stargazing)

<a id="start"></a>

## Premiers pas

1. Ouvrez Opensky et suivez la configuration. Elle essaie votre micro, vous aide à choisir une IA et demande les accès nécessaires.
2. Pas de compte ? Choisissez **Decide later** et terminez la configuration. Tapez ensuite `label Bonjour` dans la barre et appuyez sur Entrée. Une étiquette s’affiche un instant. [`open downloads`](../commands.md) ouvre votre dossier de téléchargements.
3. Opensky demande avant d’envoyer, d’acheter, de supprimer, de déplacer ou d’enregistrer quoi que ce soit. Appuyez sur **Allow** ou dites-le. Pour payer ou supprimer, il faut cliquer ou utiliser les touches.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

La voix est incluse sur Mac et Windows. Par défaut, vos paroles y sont converties en texte sur votre ordinateur. Lors d’une conversation en direct, votre voix est envoyée à l’IA choisie. ChatGPT vous entend aussi directement si **Turn speech into text on this computer** est désactivé, ce qui est le cas au départ sous Linux. Consultez **Settings → Voice** avant de parler. Si le micro est désactivé, ouvrez **Settings → Access**.

> [!IMPORTANT]
> **Stop** termine la session. Avec les raccourcis globaux, deux pressions sur <kbd>Esc</kbd> en une seconde masquent aussi la barre.
>
> Gemini Live et MiniCPM Live reçoivent le son et l’écran principal même pendant les silences. MiniCPM les traite sur place. Avec **Start listening when Opensky opens**, le partage commence au lancement. Fermez vos fenêtres privées. [SECURITY.md](../../SECURITY.md)

### Utiliser Opensky en français

Dans **Settings → Voice → Language**, choisissez le français et essayez `Fais défiler vers le bas`. La reconnaissance vocale dépend du modèle. Laissez **Automatic** pour alterner entre plusieurs langues. Hors ligne, installez la version multilingue de Whisper. [Whisper](../benchmarks/whisper.md)

`Défile vers le bas` · `Défile vers le haut` · `Ouvre la calculatrice` · `Ouvre le navigateur`

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="commands"></a>

## Commandes locales

Cliquez sur **Stop** pour terminer le partage en direct. Saisissez une commande à la fois. Une demande non reconnue peut être transmise au fournisseur choisi.

| Commande | Résultat |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ouvre la calculatrice, le gestionnaire de fichiers ou le navigateur. |
| `scroll down` · `scroll up 400` | Fait défiler le contenu sous le pointeur. |
| `click` · `type Hello` | Clique à l’emplacement du pointeur ou écrit « Hello » dans la fenêtre active. |
| `press primary+a` | Sélectionne tout avec ⌘A ou Ctrl+A. |
| `label Look here` | Affiche une étiquette quelques secondes. |
| `screenshot` | Remplace le contenu du presse-papiers par une capture d’écran. |
| `record 3` | Enregistre une vidéo WebM sans son dans Vidéos ou Films, de 1 à 15 secondes. |

Essayez aussi ces commandes en anglais. [`open downloads` · `next tab` · `zoom in` · `a little more`](../commands.md)

<a id="compare"></a>

## Opensky et OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Téléchargement | [macOS · Windows · Linux](#install) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Connexions et modèles | [ChatGPT · Gemini Live · OpenRouter](#models) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Coûts](#cost) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ai-je besoin de ChatGPT ?** Non. Les commandes intégrées fonctionnent sans compte. Les services en ligne peuvent être payants.

**La commande vocale fonctionne-t-elle hors ligne ?** Oui. **Keep it on this Mac** / **this PC** — Privé et gratuit après un seul téléchargement de 1.9 GB. [Utilisation hors ligne](#local)

**Que puis-je demander à Opensky ?** « Montre-moi le bouton pour couper le micro. »

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="models"></a>

## Connexions et modèles

| **Settings → Your AI** | Connexions et modèles |
| --- | --- |
| **Use ChatGPT** | Utilise votre abonnement ChatGPT. |
| **Keep it on this Mac** / **this PC** | Privé et gratuit après un seul téléchargement de 1.9 GB. |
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

## Utilisation hors ligne

- **Keep it on this Mac** / **this PC** — Privé et gratuit après un seul téléchargement de 1.9 GB.
- **Connect your own server** — Sous Linux, ou pour votre propre modèle, lancez un serveur et saisissez son adresse. Sous Linux, la voix a besoin de Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Temps de réponse

Pendant une demande en voix de synthèse, j’ai changé le fond bleu en rouge. Les huit appels réels aux API, quatre par modèle, ont identifié le rouge. Le second délai médian va de la fin de la voix à la demande d’action, avant le clic.

| Gemini Live | Connexion | Fin de la voix → action |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

[OpenAI Skydive](https://learn.chatgpt.com/docs/features/skydive) · Je n’ai pas trouvé d’API publique d’OpenAI reproduisant la session complète. Gemini Live accepte le son et les images pendant les actions, à raison d’une image par seconde au maximum. [Gemini Live](https://aistudio.google.com/docs/live-api/capabilities#sending-video)

Sur mon M3 Max de 48 Go avec Whisper déjà chargé, « Scroll down » a pris 369 puis 309 ms après la fin de la voix, sans capture. Pour sept commandes à repérer, j’ai mesuré le délai entre l’image en mémoire et la validation du point, erreurs comprises.

| Modèle | Médiane | Points corrects |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14 s** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

**MiniCPM Live**. Le modèle a identifié le changement de couleur six fois sur six. La réponse écrite a pris 1,31 s en médiane. Dans une autre session, Memory Saver a réduit le pic de 11,47 à 9,89 Gio.

[Architecture](https://saadkamal.github.io/opensky/inside-opensky/) · [Méthode](../latency.md) · [Données](../benchmarks/)

<a id="cost"></a>

## Coûts

L’application est gratuite. Les commandes et modèles locaux ne consomment pas de crédits API. J’ai compté 30 demandes de six secondes par heure, une action et un suivi par demande, puis une nouvelle session toutes les trois demandes.

| API · USD | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

Les deux lignes Gemini Live diffèrent uniquement par la durée du partage du son et de l’écran. [Tarifs et hypothèses](../costs.md)

## Dépannage

- Si la barre reste invisible, utilisez **Ask Opensky** et vérifiez le raccourci. Sous Hyprland, configurez aussi `opensky --stop`.
- Si les clics échouent, essayez une fenêtre ordinaire et vérifiez **Settings → Access**. Sur Mac, relancez l’application après autorisation.

<a id="build-from-source"></a>

## Lancer depuis les sources

L’application, les tests et les paquets ont été réalisés avec [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dans Codex.

Utilisez Node.js 24 et npm. Sous Linux, installez d’abord les outils du bureau.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Commande | Résultat |
| --- | --- |
| `npm run check` | Vérifie le formatage et lance les tests hors ligne. |
| `npm run smoke` | Teste l’interface avec des données simulées. |
| `npm run test:gemini` | Mesure la latence de l’API. Des frais peuvent s’appliquer. [Gemini Live](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Teste le modèle sur des captures d’exemple. [Ollama](../latency.md#local-models) |
| `npm run pack` · `npm run dist` | Créent l’application décompressée ou les fichiers à distribuer. |

## Contributions et licence

Pour signaler un problème, indiquez le système, la commande et le résultat. Retirez vos clés et données personnelles. [Signaler un problème](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [CONTRIBUTING.md](../../CONTRIBUTING.md)

La licence MIT permet d’utiliser, de modifier et de diffuser votre version d’Opensky. Aucun compte Opensky n’est requis. Les services et modèles tiers ont leurs propres conditions. [MIT](../../LICENSE) · [Crédits](../../demo/README.md#credits)
