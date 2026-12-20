[← زبانیں](README.md) · اردو · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive کا بہترین اوپن سورس متبادل

**Opensky، macOS، Windows اور Linux کے لیے ایک مفت AI ڈیسک ٹاپ اسسٹنٹ ہے۔** اسے بول کر یا لکھ کر ایپس کھولنے، مختلف ونڈوز میں کلک کرنے اور ٹائپ کرنے کو کہیں۔ Codex کے ذریعے [ChatGPT](#connections) استعمال کریں یا [Gemini Live](#connections) منتخب کریں۔ انٹرنیٹ کے بغیر کام کرنے کے لیے [Ollama](#local) اور [Whisper](#local) استعمال کریں۔

**[ڈاؤن لوڈ](#download)** · [آواز سے خریداری · ۳۳ سیکنڈ](https://saadkamal.github.io/opensky/#demo) · [پہلی بار چلائیں](#quick-start) · [Opensky اور OpenAI Skydive کا موازنہ](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="آواز سے خریداری · ۳۳ سیکنڈ"></a>
</p>

**“کیا تم مجھے خریداروں کی رائے دکھا سکتے ہو؟”** Opensky نے گلابی کیمرے کے صفحے پر موجود واحد تبصرہ دیکھ کر بتایا کہ یہ سفید ماڈل کے بارے میں ہے۔

[مقامی احکامات](#commands) · [کنکشن کا انتخاب](#connections) · [مقامی ماڈل چلائیں](#local) · [جواب کی رفتار](#latency) · [لاگت](#costs) · [سورس سے بنائیں](#build-from-source)

<a id="download"></a>

## ڈاؤن لوڈ

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| نظام | ڈاؤن لوڈ | انسٹالیشن |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG کھولیں اور Opensky کو **Applications** میں گھسیٹیں۔ |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | `Setup.exe` چلائیں۔ ZIP کے لیے پورا فولڈر نکالیں اور `Opensky.exe` کھولیں۔ |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | [ڈیسک ٹاپ اوزار](../linux.md) لگائیں، آرکائیو کھولیں اور `./opensky` چلائیں۔ AppImage چلانے کے لیے (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Mac اور Windows کے پیکیج دستخط شدہ ہیں۔ Apple نے Mac ایپ اور ڈسک امیج کی تصدیق کی ہے۔ X11 میں `xdotool` استعمال ہوتا ہے۔ Omarchy میں بار کو تیرتا رکھنے اور شارٹ کٹ کے لیے Hyprland گائیڈ دیکھیں۔ Hyprland میں صرف ایک ڈسپلے فعال رکھیں۔

[GNOME / Wayland](../linux.md#gnome-on-wayland)

اپ ڈیٹ ٹرے سے یا **Settings → More → Updates** میں دیکھیں۔ Opensky دن میں ایک بار GitHub سے نئے ورژن لاتا ہے اور آپ کے بند کرنے پر انسٹال کرتا ہے۔ `tar.gz` خود اپ ڈیٹ کریں۔

<a id="quick-start"></a>

## پہلی بار چلائیں

1. Opensky کھولیں اور سیٹ اپ پر عمل کریں۔ یہ مائیکروفون آزماتا ہے، AI چننے میں مدد کرتا ہے اور ضروری اجازت مانگتا ہے۔
2. اکاؤنٹ نہیں ہے؟ **Decide later** چنیں اور سیٹ اپ مکمل کریں۔ پھر بار میں `label سلام` لکھیں اور <kbd>Enter</kbd> دبائیں۔ تھوڑی دیر کے لیے ایک لیبل نظر آئے گا۔ [`open downloads`](../commands.md) آپ کا ڈاؤن لوڈز فولڈر کھولتا ہے۔
3. کچھ بھیجنے، خریدنے، حذف کرنے، منتقل کرنے یا ریکارڈ کرنے سے پہلے Opensky پوچھتا ہے۔ **Allow** دبائیں یا بولیں۔ ادائیگی یا حذف کے لیے کلک کرنا یا کلیدیں دبانا ضروری ہے۔

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac اور Windows میں آواز شامل ہے۔ وہاں آپ کی بات عام طور پر آپ کے کمپیوٹر پر ہی متن بنتی ہے۔ لائیو گفتگو میں آپ کی آواز اسی AI تک جاتی ہے۔ **Turn speech into text on this computer** بند ہو تو ChatGPT بھی آپ کو براہِ راست سنتا ہے۔ Linux پر شروع میں یہ بند ہوتا ہے۔ بولنے سے پہلے **Settings → Voice** دیکھیں۔ مائیکروفون بند ہو تو **Settings → Access** کھولیں۔

### اپنی زبان استعمال کریں

**Settings → Voice → Language** کھولیں۔ زبان بدلنے کے لیے **Automatic** یا مختصر احکامات اور جوابات کے لیے اردو چنیں۔ `نیچے اسکرول کرو` مقامی طور پر اسکرول کرتا ہے۔ پیچیدہ درخواستوں کے لیے اردو سمجھنے والا ماڈل درکار ہے۔

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## مقامی احکامات

| حکم | نتیجہ |
| --- | --- |
| `open calculator` · `open files` · `open browser` | دستیاب ایپ کھولتا ہے۔ |
| `scroll down` · `scroll up 400` | پوائنٹر کے نیچے اسکرول کرتا ہے۔ |
| `click` | پوائنٹر کی جگہ کلک کرتا ہے۔ Enter سے بھیجیں۔ |
| `type Hello` | فعال ایپ میں «Hello» لکھتا ہے۔ |
| `press primary+a` | Mac پر Command+A اور Windows یا Linux پر Ctrl+A بھیجتا ہے۔ |
| `label سلام` · `label Look here` | عارضی لیبل دکھاتا ہے۔ |
| `screenshot` | کلپ بورڈ پر اسکرین شاٹ لکھتا ہے۔ |
| `record 3` | بے آواز WebM کو Movies یا Videos میں محفوظ کرتا ہے۔ 1–15 سیکنڈ منتخب کریں۔ |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

مقامی حکم لکھنے سے پہلے جاری شیئرنگ بند کرنے کے لیے بار یا ٹرے میں **Stop** دبائیں۔ عالمی شارٹ کٹ کام کرے تو <kbd>Esc</kbd> کام روکتا ہے اور ایک سیکنڈ میں دوسری دبائیں بار چھپاتی ہے۔ Hyprland میں [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) مقرر کریں یا `opensky --stop` چلائیں۔ ہو چکا کلک یا ٹائپ واپس نہیں ہوتا۔

## آواز سے خریداری

ڈیمو میں Opensky نے JB Hi-Fi پر گلابی Instax Mini 13 ڈھونڈا، تبصرے کھولے اور کہنے پر کیمرہ ٹوکری میں ڈال دیا۔ Linux پر GPT-6.3 Astra اور **Fast** کے ساتھ کام میں 73 سیکنڈ لگے۔ ویڈیو سے وقفے تراشے ہیں اور آواز اور موسیقی شامل کی ہے۔

[![آواز سے خریداری · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**آواز سے خریداری · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → نیا ڈیسک ٹاپ وال پیپر](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → نیا ڈیسک ٹاپ وال پیپر**](https://saadkamal.github.io/opensky/#stargazing)

### Opensky کی ونڈوز

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky اور OpenAI Skydive کا موازنہ

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ڈاؤن لوڈ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| کنکشن کا انتخاب | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [لاگت](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**کیا ChatGPT ضروری ہے؟** نہیں۔ ایپ میں موجود کمانڈز بغیر اکاؤنٹ کے چلتی ہیں۔ کلاؤڈ سروسز کے لیے الگ فیس لگ سکتی ہے۔

**کیا میں انٹرنیٹ کے بغیر آواز سے ہدایات دے سکتا ہوں؟** جی ہاں۔ **Keep it on this Mac** / **this PC** — ایک بار 1.9 GB ڈاؤن لوڈ کے بعد نجی اور مفت۔ [مقامی ماڈل چلائیں](#local)

**میں Opensky سے کیا کہہ سکتا ہوں؟** “مجھے مائیک بند کرنے والا بٹن دکھاؤ۔”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## کنکشن کا انتخاب

| **Settings → Your AI** | کنکشن کا انتخاب |
| --- | --- |
| **Use ChatGPT** | آپ کا ChatGPT پلان استعمال کرتا ہے۔ |
| **Keep it on this Mac** / **this PC** | ایک بار 1.9 GB ڈاؤن لوڈ کے بعد نجی اور مفت۔ |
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

## مقامی ماڈل چلائیں

- **Keep it on this Mac** / **this PC** — ایک بار 1.9 GB ڈاؤن لوڈ کے بعد نجی اور مفت۔
- **Connect your own server** — Linux پر یا اپنے ماڈل کے لیے سرور چلائیں اور اس کا پتہ درج کریں۔ Linux پر آواز کے لیے Whisper چاہیے۔

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## رازداری

Gemini Live اور MiniCPM Live خاموشی میں بھی مائیک اور بنیادی اسکرین شیئر کرتے ہیں۔ MiniCPM مقامی طور پر ڈیٹا سنبھالتا ہے اور کریش پر عارضی فائلیں رہ سکتی ہیں۔ **Start listening when Opensky opens** آغاز پر شیئرنگ شروع کرتا ہے۔ نجی ونڈوز بند کریں اور کارروائی دیکھتے رہیں۔ ماڈل غلط بٹن یا صفحے پر لکھی ہدایات چن سکتا ہے۔ مقامی کنکشن خود بخود کلاؤڈ پر نہیں جاتے۔

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## جواب کی رفتار

فرضی ڈیسک ٹاپ میں بولتے وقت پس منظر نیلے سے سرخ ہوا۔ آٹھوں جوابات سرخ تھے۔ کنکشن اور آواز کے اختتام سے پہلی کارروائی کی درخواست تک درمیانی وقت Google Gemini 4 Live میں 0.83 اور 1.31 سیکنڈ، اور OpenRouter Gemini 3.8 Live میں 3.47 اور 1.16 تھا۔ کلک خود شامل نہیں۔ Gemini Live کی حد [ایک فریم فی سیکنڈ](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ہے۔ [Skydive](https://learn.chatgpt.com/docs/features/skydive) کی پیمائش تبدیلی دیکھنے اور کلک کرنے کا وقت لیتی ہے۔

48 GB یادداشت والے M3 Max پر تیار Whisper سے آخری صوت کے بعد اسکرول کی درخواست میں 369 ملی سیکنڈ، دوبارہ 309 ملی سیکنڈ لگے۔ تصویر درکار نہ تھی۔ کھلی بار پر 20 مرتبہ `label` چلانے کا درمیانی وقت 7.7 ملی سیکنڈ تھا۔ جدول ہر ماڈل کی سات کوششیں، یادداشت میں تصویر سے نشان کی جانچ تک، دکھاتا ہے۔ MiniCPM نے چھ میں سے چھ بار نیا رنگ بتایا، درمیانی وقت 1.31 سیکنڈ۔ الگ آزمائش میں Memory Saver نے زیادہ سے زیادہ یادداشت 11.47 سے 9.89 GiB کر دی۔

| بصری ماڈل | درمیانی وقت | درست نشانات |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## لاگت

Opensky مفت ہے۔ مقامی احکامات اور ماڈلوں کے API اخراجات نہیں۔ ChatGPT سے Codex کی حد استعمال ہوتی ہے۔ USD تخمینے میں فی گھنٹہ چھ سیکنڈ کے 30 احکام، فی حکم ایک عمل اور اگلا جواب، اور ہر تین احکام کے بعد نیا سیشن ہے۔ Gemini Live کی دو سطروں میں احکام برابر ہیں، شیئر کرنے کا وقت مختلف ہے۔

| کنکشن | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## مسائل کا حل

Mac اور Windows میں آواز شامل ہے۔ وہاں آپ کی بات عام طور پر آپ کے کمپیوٹر پر ہی متن بنتی ہے۔ لائیو گفتگو میں آپ کی آواز اسی AI تک جاتی ہے۔ **Turn speech into text on this computer** بند ہو تو ChatGPT بھی آپ کو براہِ راست سنتا ہے۔ Linux پر شروع میں یہ بند ہوتا ہے۔ بولنے سے پہلے **Settings → Voice** دیکھیں۔ مائیکروفون بند ہو تو **Settings → Access** کھولیں۔ [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## سورس سے بنائیں

ایپ، ٹیسٹ اور پیکیج Codex میں [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) سے بنائے گئے۔

Node.js 24 اور npm استعمال کریں۔ Linux پر پہلے [ڈیسک ٹاپ اوزار](../linux.md) لگائیں۔

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

فارمیٹ اور آف لائن ٹیسٹ کے لیے `npm run check`، گرافیکل ٹیسٹ کے لیے `npm run smoke` اور مقامی ماڈل کے لیے `npm run test:local -- ollama` چلائیں۔ `npm run pack` اور `npm run dist -- --publish never` پیکیج بناتے ہیں۔ `npm run test:gemini` پر API خرچ آ سکتا ہے۔

## تعاون اور لائسنس

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky MIT لائسنس کے تحت ایک آزاد منصوبہ ہے۔ اسے استعمال، تبدیل اور فورک کر سکتے ہیں۔ Opensky اکاؤنٹ یا نجی سرور درکار نہیں۔ تیسرے فریق کے ماڈل اور خدمات کی اپنی شرائط ہیں۔ حقوقِ اشاعت 2026 سعد کمال اور Opensky کے معاونین۔
