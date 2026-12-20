[← மொழிகள்](README.md) · தமிழ் · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive-க்கான சிறந்த திறந்த மூல மாற்று

**Opensky என்பது macOS, Windows மற்றும் Linux கணினிகளுக்கான இலவச AI உதவியாளர்.** செயலிகளைத் திறக்கவும் வெவ்வேறு சாளரங்களில் கிளிக் செய்யவும் தட்டச்சு செய்யவும் குரல் அல்லது எழுத்து மூலம் கேட்கலாம். Codex வழியாக [ChatGPT](#connections)-ஐப் பயன்படுத்துங்கள் அல்லது [Gemini Live](#connections)-ஐத் தேர்ந்தெடுங்கள். இணையமின்றி வேலை செய்ய [Ollama](#local) மற்றும் [Whisper](#local)-ஐப் பயன்படுத்துங்கள்.

**[பதிவிறக்கம்](#download)** · [குரல் மூலம் பொருள் வாங்குதல் · 33 s](https://saadkamal.github.io/opensky/#demo) · [விரைவாகத் தொடங்குங்கள்](#quick-start) · [Opensky மற்றும் OpenAI Skydive ஒப்பீடு](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="குரல் மூலம் பொருள் வாங்குதல் · 33 s"></a>
</p>

**“விமர்சனங்களைக் காட்ட முடியுமா?”** இளஞ்சிவப்பு கேமராவின் பக்கத்தில் உள்ள ஒரே விமர்சனம் வெள்ளை நிற மாடலைப் பற்றியது என்பதை Opensky சுட்டிக்காட்டுகிறது.

[இணைப்பும் மாதிரியும்](#connections) · [உங்கள் கணினியிலேயே இயக்குதல்](#local) · [பதில் வேகம்](#latency) · [செலவு](#costs) · [மூலக் குறியீட்டிலிருந்து உருவாக்குதல்](#build-from-source)

<a id="download"></a>

## பதிவிறக்கம்

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ட்ரேயில் அல்லது **Settings → More → Updates** இல் புதுப்பிப்புகளைத் தேடுங்கள். Opensky தினமும் ஒருமுறை GitHub-இலிருந்து புதிய பதிப்புகளைப் பெற்று, நீங்கள் அதை மூடும்போது நிறுவும். `tar.gz`-ஐ நீங்களே புதுப்பிக்க வேண்டும்.

| OS | பதிவிறக்கம் | நிறுவுதல் |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG கோப்பைத் திறந்து Opensky ஐ **Applications** கோப்புறைக்கு இழுக்கவும். |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | நிறுவியை இயக்கவும். ZIP என்றால் முழுக் கோப்புறையையும் பிரித்த பின் `Opensky.exe` இயக்கவும். |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage இயக்க `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [டெஸ்க்டாப் கருவிகளை](../linux.md) நிறுவி, கோப்புகளைப் பிரித்து `./opensky` இயக்கவும். |

Mac மற்றும் Windows கோப்புகள் மின்னணுக் கையொப்பம் பெற்றவை. Mac செயலியையும் வட்டு படிமத்தையும் Apple சான்றளித்துள்ளது. Omarchy / Hyprland பயன்படுத்தும்போது ஒரே ஒரு திரையை மட்டும் இயக்கவும். X11 இல் `xdotool` பயன்படுகிறது.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## குரல் மூலம் பொருள் வாங்குதல்

JB Hi-Fi தளத்தில் இளஞ்சிவப்பு Instax Mini 13 கேமராவைத் தேடவும், மதிப்புரைகளைத் திறக்கவும், அதை வண்டியில் சேர்க்கவும் சொன்னேன். வாங்குவதற்கு முன் நின்றது. வசன வரிகள் உள்ள காணொளி 33 வினாடிகள். Linux இல் ChatGPT மற்றும் GPT-6.3 Astra **Fast** மூலம் நடந்த வேலை 73 வினாடிகள். காத்திருந்த பகுதிகளைக் குறைத்து, செயற்கைக் குரலும் இசையும் சேர்த்தேன். [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![குரல் மூலம் பொருள் வாங்குதல்](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![டெஸ்க்டாப் செயல்விளக்கம் · 3 நிமிடம் 40 வினாடிகள் · 2048 → LibreOffice → Excalidraw → பின்னணிப் படம்](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[டெஸ்க்டாப் செயல்விளக்கம் · 3 நிமிடம் 40 வினாடிகள் · 2048 → LibreOffice → Excalidraw → பின்னணிப் படம்](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## விரைவாகத் தொடங்குங்கள்

1. Opensky-ஐத் திறந்து அமைப்பைப் பின்பற்றுங்கள். அது மைக்ரோஃபோனைச் சோதிக்கும், AI தேர்வு செய்ய உதவும், தேவையான அனுமதியைக் கேட்கும்.
2. கணக்கு இல்லையா? **Decide later** தேர்ந்தெடுத்து அமைப்பை முடிக்கவும். பிறகு பட்டியில் `label வணக்கம்` எனத் தட்டச்சு செய்து <kbd>Enter</kbd> அழுத்தவும். ஒரு லேபிள் சிறிது நேரம் தோன்றும். [`open downloads`](../commands.md) உங்கள் பதிவிறக்கக் கோப்புறையைத் திறக்கும்.
3. எதையாவது அனுப்ப, வாங்க, நீக்க, நகர்த்த அல்லது பதிவு செய்யும் முன் Opensky கேட்கும். **Allow** அழுத்துங்கள் அல்லது சொல்லுங்கள். பணம் செலுத்த அல்லது நீக்க, கிளிக் செய்ய வேண்டும் அல்லது விசைகளை அழுத்த வேண்டும்.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac மற்றும் Windows இல் குரல் வசதி சேர்ந்தே வருகிறது. அங்கு உங்கள் பேச்சு இயல்பாக உங்கள் கணினியிலேயே உரையாக மாறும். நேரடி உரையாடலில் உங்கள் குரல் அந்த AI-க்குச் செல்லும். **Turn speech into text on this computer** அணைந்திருந்தால் ChatGPT-யும் உங்களை நேரடியாகக் கேட்கும். Linux இல் தொடக்கத்தில் அது அணைந்திருக்கும். பேசுவதற்கு முன் **Settings → Voice** பாருங்கள். மைக்ரோஃபோன் அணைந்திருந்தால் **Settings → Access** திறக்கவும்.

> [!IMPORTANT]
> பட்டை அல்லது கணினித் தட்டில் **Stop** அமர்வை முடிக்கும். கணினி முழுவதும் குறுக்குவிசை இயங்கினால் <kbd>Esc</kbd> வேலை நிறுத்தும், ஒரு வினாடிக்குள் மீண்டும் அழுத்தினால் பட்டை மறையும். Hyprland இல் <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> உடன் `opensky --stop` இணைக்கலாம். **பேசாத நேரத்திலும் Gemini Live மற்றும் MiniCPM Live மைக்ரோஃபோனையும் முதன்மைத் திரையையும் பகிரும்.** MiniCPM இதே கணினியில் செயலாக்கும். **Start listening when Opensky opens** இருந்தால் செயலியைத் திறந்ததுமே பகிர்வு தொடங்கும். தனிப்பட்ட சாளரங்களை மூடி ஒவ்வொரு செயலையும் கவனிக்கவும். ஏற்கெனவே நடந்த செயலை **Stop** திரும்பப் பெறாது.

[Opensky · Security](../../SECURITY.md)

### தமிழில் பயன்படுத்துதல்

**Settings → Voice → Language** திறக்கவும். மொழி மாறினால் **Automatic** வைக்கவும் அல்லது சிறிய குரல் கட்டளைகளுக்கும் பதில்களுக்கும் தமிழ் தேர்வு செய்யவும். `கீழே உருட்டு` · `மேலே உருட்டு` · `கணிப்பானைத் திற` · `உலாவியைத் திற` தட்டச்சிட்டால் கணினியிலேயே நடக்கும். சிக்கலான கோரிக்கையும் குரலும் மாதிரியைப் பொறுத்தது.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## திரைப் படங்கள்

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky மற்றும் OpenAI Skydive ஒப்பீடு

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| பதிவிறக்கம் | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| இணைப்பும் மாதிரியும் | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [செலவு](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT தேவையா?** இல்லை. செயலியில் உள்ள கட்டளைகளுக்குக் கணக்கு தேவையில்லை. கிளவுட் சேவைகளுக்குத் தனியாகக் கட்டணம் விதிக்கப்படலாம்.

**இணையம் இல்லாமல் குரல் மூலம் இயக்க முடியுமா?** முடியும். **Keep it on this Mac** / **this PC** — ஒருமுறை 1.9 GB பதிவிறக்கிய பிறகு தனிப்பட்டது, இலவசம். [உங்கள் கணினியிலேயே இயக்குதல்](#local)

**Opensky-யிடம் என்ன கேட்கலாம்?** “மைக்ரோஃபோனை முடக்கும் பொத்தானைக் காட்டு.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## இணைப்பும் மாதிரியும்

| **Settings → Your AI** | இணைப்பும் மாதிரியும் |
| --- | --- |
| **Use ChatGPT** | உங்கள் ChatGPT திட்டத்தைப் பயன்படுத்தும். |
| **Keep it on this Mac** / **this PC** | ஒருமுறை 1.9 GB பதிவிறக்கிய பிறகு தனிப்பட்டது, இலவசம். |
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

## உங்கள் கணினியிலேயே இயக்குதல்

- **Keep it on this Mac** / **this PC** — ஒருமுறை 1.9 GB பதிவிறக்கிய பிறகு தனிப்பட்டது, இலவசம்.
- **Connect your own server** — Linux இல் அல்லது உங்கள் சொந்த மாடலுக்கு, ஒரு சர்வரைத் தொடங்கி அதன் முகவரியை உள்ளிடுங்கள். Linux இல் குரலுக்கு Whisper தேவை.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## பதில் வேகம்

செயலி எப்போது திரையைப் படம் எடுக்கிறது, பல மாதிரிகள் ஏன் ஒரே தேர்வுப்பெட்டியைத் தவறவிட்டன, நேரலை ஒலி மற்றும் காணொளிச் சோதனையில் என்ன தெரிந்தது என்பவற்றை எழுதியுள்ளேன். [தொழில்நுட்பக் கட்டுரை](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive வேலை செய்யும் போதே பார்க்கும், கேட்கும். முழு டெஸ்க்டாப் அமர்வுக்கான பொதுவான OpenAI API எனக்குக் கிடைக்கவில்லை. Gemini Live செயல் நடக்கும்போதே புதுப்பிக்கும், ஆனால் காணொளி ஒரு வினாடிக்கு ஒரு சட்டகம். Opensky முதலில் உள்ளமைக்கப்பட்ட கட்டளைகளைப் பார்க்கிறது, தேவைக்கேற்ப திரையைப் படம் எடுக்கிறது.

பேச்சின் நடுவே போலித் திரையை நீலத்திலிருந்து சிவப்பாக மாற்றினேன். எட்டு முயற்சியிலும் சிவப்பு எனத் தெரிவித்தது. Gemini 4 Live, Gemini 3.8 Live இணைப்பு நடுநிலை 0.83, 3.47 வினாடிகள். பேச்சு முடிவிலிருந்து முதல் செயல் கோரிக்கை 1.31, 1.16 வினாடிகள். செயற்கைக் குரலும் உண்மை API யும் பயன்படுத்தப்பட்டன. கிளிக் அல்லது தட்டச்சு முன்பே அளவீடு முடிந்தது.

48 GB M3 Max இல் தயாராக இருந்த Whisper க்கு உருட்டுதல் கோரிக்கை 369 ms, மீண்டும் 309 ms ஆனது. திரைப் படம் எடுக்கவில்லை. அட்டவணை படத்தை நினைவகத்தில் வைத்தது முதல் இடத்தை உறுதிசெய்யும் வரை நடுநிலை நேரத்தையும் ஏழில் சரியான இடங்களையும் காட்டுகிறது. தவறிய முயற்சிகளும் கணக்கில் உள்ளன.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live தயார் நிலையில் ஆறு சோதனைகளிலும் புதிய நிறத்தைக் கண்டது. உரைப் பதிலின் நடுநிலை 1.31 வினாடி. தனிச் சோதனையில் **Memory Saver** அளந்த அதிகபட்ச நினைவகத்தை 11.47 இலிருந்து 9.89 GiB ஆகக் குறைத்தது.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## செலவு

Opensky இலவசம். உள்ளமைக்கப்பட்ட கட்டளைகள், உள்ளூர் மாதிரிகளுக்கு API கட்டணம் இல்லை. ChatGPT Codex ஒதுக்கீட்டைப் பயன்படுத்துகிறது. USD செலவு மதிப்பீடு ஒரு மணி நேரத்திற்கு 6 வினாடி வீதம் 30 கட்டளைகள், ஒவ்வொன்றுக்கும் ஒரு செயலும் தொடர் பதிலும், மூன்று கட்டளைக்கு ஒரு புதிய அமர்வு என்று கணக்கிடப்பட்டது. Gemini Live இரு கணக்கிலும் கட்டளைகள் ஒரே எண்ணிக்கை, பகிர்வு நேரம் வேறு.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## உள்ளமைக்கப்பட்ட கட்டளைகள்

ஒலி அல்லது திரை பகிர்ந்தால் முதலில் **Stop** அழுத்தவும். `open calculator`, `open files`, `open browser` கிடைக்கும் செயலிகளைத் திறக்கும். `scroll down`, `scroll up 400`, `scroll down a little` சுட்டியின் கீழ் உருட்டும்.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` முயலவும். `click` ஐ <kbd>Enter</kbd> மூலம் அனுப்பவும். `type Hello` செயலில் உள்ள செயலியில் எழுதும். `press primary+a` Mac இல் Command+A, Windows மற்றும் Linux இல் Ctrl+A அனுப்பும். `label Look here` தற்காலிக அடையாளத்தைக் காட்டும்.

`screenshot` கிளிப்போர்டை திரைப் படத்தால் மாற்றும். `record 3` Movies அல்லது Videos இல் ஒலியில்லா WebM சேமிக்கும், 1–15 வினாடி தேர்வு செய்யவும். Apple Silicon Mac இல் பட்டையைத் திறந்து 20 முறை `label` ஓட்டியதில் திரை புதுப்பிப்பதற்கு முன் நடுநிலை 7.7 ms, 95 ஆம் சதமானம் 10.1 ms.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## சிக்கல் தீர்வு

Mac மற்றும் Windows இல் குரல் வசதி சேர்ந்தே வருகிறது. அங்கு உங்கள் பேச்சு இயல்பாக உங்கள் கணினியிலேயே உரையாக மாறும். நேரடி உரையாடலில் உங்கள் குரல் அந்த AI-க்குச் செல்லும். **Turn speech into text on this computer** அணைந்திருந்தால் ChatGPT-யும் உங்களை நேரடியாகக் கேட்கும். Linux இல் தொடக்கத்தில் அது அணைந்திருக்கும். பேசுவதற்கு முன் **Settings → Voice** பாருங்கள். மைக்ரோஃபோன் அணைந்திருந்தால் **Settings → Access** திறக்கவும். [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## மூலக் குறியீட்டிலிருந்து உருவாக்குதல்

Codex இல் [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) உதவியுடன் செயலி, சோதனைகள், மூன்று தளங்களுக்கான நிறுவிகளை உருவாக்கினேன்.

Node.js 24 மற்றும் npm தேவை. Linux இல் முதலில் [டெஸ்க்டாப் கருவிகளை](../linux.md) நிறுவவும்.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` வடிவமும் இணையமில்லா சோதனைகளும், `npm run smoke` போலித் திரையுடன் தனிக் காட்சி சோதனை, `npm run pack` நிறுவியில்லாத செயலி, `npm run dist` நிறுவும் தொகுப்புகள். `npm run test:local -- ollama` உள்ளூர் மாதிரியைச் சோதிக்கும். `npm run test:gemini` உண்மை API பயன்படுத்தும், கட்டணம் வரலாம்.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky தனித்த திட்டம். [MIT உரிமத்தின்](../../LICENSE) கீழ் பயன்படுத்தலாம், மாற்றலாம், கிளை உருவாக்கலாம். Opensky கணக்கோ தனிச் சேவையகமோ தேவையில்லை. மூன்றாம் தரப்புச் சேவைகளுக்கும் மாதிரிகளுக்கும் தனி விதிகள் உண்டு. [சோதனைகளுக்குப் பங்களித்தவர்கள்](../../demo/README.md#credits).

© 2026 Saad Kamal
