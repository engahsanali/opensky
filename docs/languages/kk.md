[← Тілдер](README.md) · Қазақ тілі · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive қолданбасының ең үздік ашық кодты баламасы

**Opensky — macOS, Windows және Linux жүйелеріне арналған тегін жасанды интеллект көмекшісі.** Қолданбаларды ашу, әртүрлі терезелерде батырмаларды басу және мәтін теру үшін дауыспен не жазбаша пәрмен беріңіз. [ChatGPT](#connections) қызметін Codex арқылы қолданыңыз немесе [Gemini Live](#connections) таңдаңыз. Интернетсіз жұмыс істеу үшін [Ollama](#local) мен [Whisper](#local) пайдаланыңыз.

**[Жүктеп алу](#download)** · [Дауыспен сатып алу · 33 s](https://saadkamal.github.io/opensky/#demo) · [Жылдам бастау](#quick-start) · [Opensky мен OpenAI Skydive салыстыру](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Дауыспен сатып алу · 33 s"></a>
</p>

**«Пікірлерді көрсете аласың ба?»** Opensky қызғылт камераның бетіндегі жалғыз пікірдің ақ түсті үлгіге қатысты екенін байқайды.

[Қосылым мен модельді таңдау](#connections) · [Жергілікті іске қосу](#local) · [Жауап беру жылдамдығы](#latency) · [Құны](#costs) · [Бастапқы кодтан жинау](#build-from-source)

<a id="download"></a>

## Жүктеп алу

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Жаңартуларды жүйелік тақтадан немесе **Settings → More → Updates** бөлімінен іздеңіз. Opensky күніне бір рет GitHub-тан жаңа нұсқаларды жүктеп алады және оны жапқанда орнатады. `tar.gz` мұрағатын өзіңіз жаңартасыз.

| OS | Жүктеп алу | Орнату |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG файлын ашып, Opensky қолданбасын **Applications** бумасына сүйреңіз. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Орнатқышты іске қосыңыз. ZIP қолдансаңыз, буманы түгел ашып, `Opensky.exe` файлын іске қосыңыз. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage үшін `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [Жұмыс үстелі құралдарын](../linux.md) орнатып, архивті ашыңыз да `./opensky` іске қосыңыз. |

Mac пен Windows файлдарына цифрлық қолтаңба қойылған. Apple Mac қолданбасы мен диск кескінін нотариаттық тексеруден өткізген. Omarchy / Hyprland жүйесінде бір ғана дисплейді белсенді қалдырыңыз. X11 үшін `xdotool` керек.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Дауыспен сатып алу

Opensky-ден JB Hi-Fi сайтынан қызғылт Instax Mini 13 іздеуді, пікірлерді ашуды және камераны себетке салуды сұрадым. Сеанс сол жерде аяқталды. Субтитрі бар бейне 33 секунд. Linux жүйесінде ChatGPT пен GPT-6.3 Astra **Fast** арқылы орындалған әрекет 73 секундқа созылды. Бейнеде үзілістерді қысқартып, синтезделген дауыс пен музыка қостым. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Дауыспен сатып алу](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Десктоп көрсетілімі · 3 минут 40 секунд · 2048 → LibreOffice → Excalidraw → тұсқағаз](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Десктоп көрсетілімі · 3 минут 40 секунд · 2048 → LibreOffice → Excalidraw → тұсқағаз](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Жылдам бастау

1. Opensky-ді ашып, баптау қадамдарын орындаңыз. Ол микрофонды тексереді, ЖИ таңдауға көмектеседі және қажетті рұқсатты сұрайды.
2. Тіркелгіңіз жоқ па? **Decide later** таңдап, баптауды аяқтаңыз. Содан кейін жолаққа `label Сәлем` деп жазып, <kbd>Enter</kbd> басыңыз. Белгі аз уақыт көрінеді. [`open downloads`](../commands.md) жүктеулер қалтасын ашады.
3. Opensky бірдеңені жіберер, сатып алар, жояр, жылжытар немесе жазар алдында сұрайды. **Allow** түймесін басыңыз немесе айтыңыз. Төлеу не жою үшін тышқанмен шерту немесе пернелерді басу керек.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Дауыс Mac пен Windows-та бірге келеді. Онда сөзіңіз әдепкіде өз компьютеріңізде мәтінге айналады. Тікелей әңгімеде дауысыңыз сол ЖИ-ге барады. **Turn speech into text on this computer** өшірулі болса, ChatGPT те сізді тікелей естиді. Linux-та басында солай. Сөйлемес бұрын **Settings → Voice** бөлімін қараңыз. Микрофон өшірулі болса, **Settings → Access** ашыңыз.

> [!IMPORTANT]
> Сеансты жолақтағы не науадағы **Stop** арқылы аяқтаңыз. Жалпы перне тіркесімі істесе, <kbd>Esc</kbd> тапсырманы тоқтатады, бір секунд ішінде қайталап басу жолақты жасырады. Hyprland жүйесінде <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> пернелеріне `opensky --stop` тағайындауға болады. **Gemini Live және MiniCPM Live тіпті үнсіз кезде микрофон мен негізгі экранды бөліседі.** MiniCPM деректі осы компьютерде өңдейді. **Start listening when Opensky opens** қолданба ашылғанда бөлісуді бастайды. Жеке терезелерді жауып, әрекеттерді бақылаңыз. **Stop** орындалып қойған әрекетті кері қайтармайды.

[Opensky · Security](../../SECURITY.md)

### Қазақша пайдалану

**Settings → Voice → Language** ашыңыз. Тіл ауыстырсаңыз **Automatic** қалдырыңыз немесе қысқа дауыстық пәрмен мен жауап үшін қазақ тілін таңдаңыз. `Төмен айналдыр` · `Жоғары айналдыр` · `Калькуляторды аш` · `Браузерді аш` терсеңіз, пәрмен жергілікті орындалады. Күрделі сұраулар мен дауыс тілдері модельге байланысты.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Интерфейс

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky мен OpenAI Skydive салыстыру

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Жүктеп алу | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Қосылым мен модельді таңдау | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Құны](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT қажет пе?** Жоқ. Кірістірілген пәрмендер тіркелгісіз жұмыс істейді. Бұлттық қызметтер үшін қосымша ақы алынуы мүмкін.

**Интернетсіз дауыспен басқаруға бола ма?** Иә. **Keep it on this Mac** / **this PC** — Бір рет 1.9 GB жүктегеннен кейін жеке әрі тегін. [Жергілікті іске қосу](#local)

**Opensky-ден не сұрай аламын?** «Микрофонды өшіретін түймені көрсет.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Қосылым мен модельді таңдау

| **Settings → Your AI** | Қосылым мен модельді таңдау |
| --- | --- |
| **Use ChatGPT** | ChatGPT жоспарыңызды пайдаланады. |
| **Keep it on this Mac** / **this PC** | Бір рет 1.9 GB жүктегеннен кейін жеке әрі тегін. |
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

## Жергілікті іске қосу

- **Keep it on this Mac** / **this PC** — Бір рет 1.9 GB жүктегеннен кейін жеке әрі тегін.
- **Connect your own server** — Linux-та немесе өз моделіңіз үшін серверді іске қосып, мекенжайын енгізіңіз. Linux-та дауысқа Whisper керек.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Жауап беру жылдамдығы

Қолданба экранды қашан түсіретінін, бірнеше модельдің неге бір құсбелгіні өткізіп алғанын және тікелей дыбыс пен бейне сынағынан не байқағанымды жаздым. [Техникалық мақала](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive әрекет кезінде де көріп, естіп отырады. Толық жұмыс үстелі сеансына арналған ашық OpenAI API таппадым. Gemini Live жаңартуларды әрекет кезінде алады, бейне секундына бір кадрмен шектелген. Opensky алдымен кіріктірілген пәрмендерді тексеріп, керек кезде экранды түсіреді.

Сынақта экран дауыс ортасында көктен қызылға өзгерді. Сегіз сынақтың бәрінде қызыл анықталды. Gemini 4 Live және Gemini 3.8 Live қосылуының медианасы 0,83 және 3,47 с, сөз аяқталғаннан әрекет сұрауына дейін 1,31 және 1,16 с болды. Синтезделген дауыс және нақты API қолданылды, уақыт шерту не перне басудан бұрын тоқтатылды.

48 ГБ M3 Max жүйесінде дайын Whisper айналдыруды 369 мс, қайталағанда 309 мс ішінде жіберді. Экран түсірілмеді. Кестеде кескін жадта тұрған сәттен сұралған орын тексерілгенге дейінгі медиана және жеті нысананың қаншасына тигені берілген. Қате көрсетілгендер де есептелді.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live дайын тұрған алты сынақта жаңа түсті дұрыс тауып, мәтін жауабының медианасы 1,31 с болды. Бөлек сынақта **Memory Saver** өлшенген жад максимумын 11,47-ден 9,89 GiB-қа түсірді.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Құны

Opensky тегін. Кіріктірілген пәрмендер мен жергілікті модельдерге API ақысы жоқ. ChatGPT Codex лимитін пайдаланады. АҚШ долларымен есептеу сағатына 6 секундтан 30 дауыстық пәрменді, әр пәрменге бір әрекет және жалғастыруды, әр үш пәрменнен кейін жаңа сеансты болжайды. Gemini Live пәрмендерінің саны бірдей, бөлісу уақыты әртүрлі.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Кіріктірілген пәрмендер

Экран не микрофон бөлісіліп жатса, алдымен **Stop** басыңыз. `open calculator`, `open files`, `open browser` қолжетімді қолданбаларды ашады. `scroll down`, `scroll up 400`, `scroll down a little` меңзер астын айналдырады.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` пәрмендерін де сынаңыз. `click` пәрменін <kbd>Enter</kbd> арқылы жіберіп, меңзер тұсын шертіңіз. `type Hello` белсенді терезеге мәтін енгізеді. `press primary+a` Mac-та Command+A, Windows пен Linux-та Ctrl+A жібереді. `label Look here` уақытша белгі көрсетеді.

`screenshot` алмасу буферін экран кескінімен ауыстырады. `record 3` Movies не Videos ішінде үнсіз WebM сақтайды, 1–15 секунд таңдауға болады. Apple Silicon Mac-та ашық жолақпен `label` пәрменінің 20 сынағында қабат жаңаруының медианасы 7,7 мс, 95-процентилі 10,1 мс болды. Экранның жаңару уақыты есептелмеді.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Ақауларды жою

Дауыс Mac пен Windows-та бірге келеді. Онда сөзіңіз әдепкіде өз компьютеріңізде мәтінге айналады. Тікелей әңгімеде дауысыңыз сол ЖИ-ге барады. **Turn speech into text on this computer** өшірулі болса, ChatGPT те сізді тікелей естиді. Linux-та басында солай. Сөйлемес бұрын **Settings → Voice** бөлімін қараңыз. Микрофон өшірулі болса, **Settings → Access** ашыңыз. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Бастапқы кодтан жинау

Бағдарлама, сынақтар және үш платформаға арналған пакеттер Codex ішіндегі [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) көмегімен жасалды.

Node.js 24 және npm қолданыңыз. Linux үшін алдымен [жұмыс үстелі құралдарын](../linux.md) орнатыңыз.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` пішім мен офлайн сынақтарды тексереді, `npm run smoke` жасанды экранмен оқшауланған графикалық сынақ жүргізеді, `npm run pack` орнатқышсыз қолданба жинайды, `npm run dist` дестелерді жасайды. `npm run test:local -- ollama` жергілікті модельді сынайды. `npm run test:gemini` нақты API-ге қосылады, ақы алынуы мүмкін.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky — тәуелсіз жоба. [MIT лицензиясы](../../LICENSE) бойынша пайдалануға, өзгертуге және тармақ жасауға болады. Opensky тіркелгісі не жеке сервер қажет емес. Сыртқы қызметтер мен модельдердің өз шарттары бар. [Сынаққа үлес қосқандар](../../demo/README.md#credits).

© 2026 Saad Kamal
