[← زبان‌ها](README.md) · فارسی · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — بهترین جایگزین متن‌باز برای OpenAI Skydive

**Opensky یک دستیار هوش مصنوعی رایگان برای macOS، Windows و Linux است.** با صدا یا متن از آن بخواهید برنامه‌ها را باز کند، کلیک کند و در پنجره‌های مختلف بنویسد. از [ChatGPT](#connections) از طریق Codex استفاده کنید یا [Gemini Live](#connections) را انتخاب کنید. برای کار آفلاین از [Ollama](#local) و [Whisper](#local) استفاده کنید.

**[دانلود](#download)** · [خرید با صدا · ۳۳ ثانیه](https://saadkamal.github.io/opensky/#demo) · [راه‌اندازی اولیه](#quick-start) · [مقایسهٔ Opensky و OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="خرید با صدا · ۳۳ ثانیه"></a>
</p>

**«می‌توانی نظرهای خریداران را نشانم بدهی؟»** Opensky تنها نظر صفحهٔ دوربین صورتی را پیدا می‌کند و متوجه می‌شود که دربارهٔ مدل سفید است.

[فرمان‌های محلی](#commands) · [انتخاب اتصال](#connections) · [اجرای مدل‌های محلی](#local) · [سرعت پاسخ](#latency) · [هزینه‌ها](#costs) · [ساخت از کد منبع](#build-from-source)

<a id="download"></a>

## دانلود

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| سیستم‌عامل | دانلود | نصب |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG را باز کنید و Opensky را به **Applications** بکشید. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | `Setup.exe` را اجرا کنید. برای ZIP همهٔ پوشه را استخراج کنید و `Opensky.exe` را باز کنید. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | [ابزارهای دسکتاپ](../linux.md) را نصب کنید، آرشیو را باز کنید و `./opensky` را اجرا کنید. برای اجرای AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

بسته‌های مک و ویندوز امضاشده‌اند. اپل برنامهٔ مک و تصویر دیسک را تأیید کرده است. X11 به `xdotool` نیاز دارد. در Omarchy از راهنمای Hyprland برای شناورسازی نوار و تنظیم میان‌برها استفاده کنید. در Hyprland فقط یک نمایشگر را فعال نگه دارید.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

به‌روزرسانی‌ها را از سینی سیستم یا **Settings → More → Updates** پیدا کنید. Opensky روزی یک بار نسخه‌های جدید را از GitHub می‌گیرد و وقتی آن را ببندید نصب می‌کند. فایل `tar.gz` را خودتان به‌روز کنید.

<a id="quick-start"></a>

## راه‌اندازی اولیه

1. Opensky را باز کنید و مراحل راه‌اندازی را دنبال کنید. میکروفون را آزمایش می‌کند، در انتخاب هوش مصنوعی کمک می‌کند و دسترسی‌های لازم را می‌خواهد.
2. حساب ندارید؟ **Decide later** را انتخاب کنید و راه‌اندازی را تمام کنید. سپس در نوار `label سلام` را بنویسید و <kbd>Enter</kbd> را بزنید. برچسبی کوتاه دیده می‌شود. [`open downloads`](../commands.md) پوشهٔ دانلودها را باز می‌کند.
3. Opensky پیش از ارسال، خرید، حذف، جابه‌جایی یا ضبط هر چیزی می‌پرسد. **Allow** را بزنید یا بگویید. برای پرداخت یا حذف باید کلیک کنید یا کلیدها را بزنید.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

صدا در Mac و Windows همراه برنامه است. آنجا گفتار شما به‌طور پیش‌فرض روی رایانهٔ خودتان به متن تبدیل می‌شود. در گفت‌وگوی زنده، صدایتان به همان هوش مصنوعی می‌رسد. اگر **Turn speech into text on this computer** خاموش باشد، ChatGPT هم مستقیم صدای شما را می‌شنود. در Linux در آغاز همین‌طور است. پیش از صحبت، **Settings → Voice** را ببینید. اگر میکروفون خاموش است، **Settings → Access** را باز کنید.

### به زبان خودتان

**Settings → Voice → Language** را باز کنید. **Automatic** زبان را با درخواست تغییر می‌دهد. فارسی را برای فرمان و پاسخ کوتاه انتخاب کنید. `به پایین اسکرول کن` به‌صورت محلی صفحه را پیمایش می‌کند. درخواست‌های پیچیده‌تر به مدلی نیاز دارند که فارسی بفهمد.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## فرمان‌های محلی

| فرمان | نتیجه |
| --- | --- |
| `open calculator` · `open files` · `open browser` | یکی از برنامه‌های موجود را باز می‌کند. |
| `scroll down` · `scroll up 400` | زیر نشانگر پیمایش می‌کند. |
| `click` | جای نشانگر کلیک می‌کند. با Enter بفرستید. |
| `type Hello` | «Hello» را در برنامهٔ فعال می‌نویسد. |
| `press primary+a` | در مک Command+A و در ویندوز و لینوکس Ctrl+A می‌فرستد. |
| `label سلام` · `label Look here` | برچسب موقت نشان می‌دهد. |
| `screenshot` | محتوای کلیپ‌بورد را با تصویر صفحه جایگزین می‌کند. |
| `record 3` | WebM بی‌صدا را در Movies یا Videos ذخیره می‌کند. بازه ۱ تا ۱۵ ثانیه است. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

برای بستن جریان پیش از نوشتن فرمان محلی، در نوار یا سینی **Stop** را بزنید. اگر میان‌بر سراسری فعال است، <kbd>Esc</kbd> کار را متوقف می‌کند و فشار دوم ظرف یک ثانیه نوار را پنهان می‌کند. در Hyprland، [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) را تنظیم کنید یا `opensky --stop` را اجرا کنید. کلیک یا تایپ انجام‌شده برنمی‌گردد.

## خرید با صدا

در دمو، Opensky دوربین صورتی Instax Mini 13 را در JB Hi-Fi پیدا کرد، نظرها را باز کرد و به درخواست کاربر آن را به سبد افزود. آزمون لینوکس با GPT-6.3 Astra و حالت **Fast** ۷۳ ثانیه طول کشید. مکث‌ها کوتاه شده‌اند و گفتار و موسیقی افزوده شده است.

[![خرید با صدا · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**خرید با صدا · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → پس‌زمینهٔ تازهٔ دسکتاپ](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → پس‌زمینهٔ تازهٔ دسکتاپ**](https://saadkamal.github.io/opensky/#stargazing)

### نماهای Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## مقایسهٔ Opensky و OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| دانلود | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| انتخاب اتصال | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [هزینه‌ها](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**آیا به ChatGPT نیاز دارم؟** خیر. فرمان‌های داخلی بدون حساب کار می‌کنند. خدمات ابری ممکن است هزینهٔ جداگانه داشته باشند.

**می‌توانم بدون اینترنت فرمان صوتی بدهم؟** بله. **Keep it on this Mac** / **this PC** — خصوصی و رایگان، پس از یک بار دانلود 1.9 GB. [اجرای مدل‌های محلی](#local)

**چه درخواستی می‌توانم از Opensky بکنم؟** «دکمهٔ قطع صدای میکروفن را نشانم بده.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## انتخاب اتصال

| **Settings → Your AI** | انتخاب اتصال |
| --- | --- |
| **Use ChatGPT** | از اشتراک ChatGPT شما استفاده می‌کند. |
| **Keep it on this Mac** / **this PC** | خصوصی و رایگان، پس از یک بار دانلود 1.9 GB. |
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

## اجرای مدل‌های محلی

- **Keep it on this Mac** / **this PC** — خصوصی و رایگان، پس از یک بار دانلود 1.9 GB.
- **Connect your own server** — در Linux یا برای مدل خودتان، یک سرور اجرا کنید و نشانی آن را وارد کنید. صدا در Linux به Whisper نیاز دارد.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## حریم خصوصی

Gemini Live و MiniCPM Live صدا و نمایشگر اصلی را حتی در سکوت به اشتراک می‌گذارند. MiniCPM محلی پردازش می‌کند و در توقف ناگهانی ممکن است فایل موقت بماند. **Start listening when Opensky opens** اشتراک را با بازکردن برنامه آغاز می‌کند. پنجره‌های خصوصی را ببندید و اقدامات را زیر نظر بگیرید. مدل ممکن است هدف را اشتباه تشخیص دهد یا نوشتهٔ صفحه را دستور بداند. اتصال محلی خودکار به ابر منتقل نمی‌شود.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## سرعت پاسخ

در آزمون دسکتاپ شبیه‌سازی‌شده، پس‌زمینه هنگام گفتار از آبی به قرمز تغییر کرد. هر هشت پاسخ قرمز بود. میانهٔ اتصال و فاصلهٔ پایان گفتار تا درخواست نخستین اقدام برای Gemini 4 Live گوگل ۰٫۸۳ و ۱٫۳۱ ثانیه، و برای Gemini 3.8 Live از OpenRouter ۳٫۴۷ و ۱٫۱۶ ثانیه بود. خود کلیک در این زمان نیست. Gemini Live حداکثر [یک قاب در ثانیه](https://aistudio.google.com/docs/live-api/capabilities#sending-video) می‌فرستد. آزمون [Skydive](https://learn.chatgpt.com/docs/features/skydive) دیدن تغییر و کلیک را می‌سنجد.

در M3 Max با ۴۸ گیگابایت حافظه و Whisper آماده، از آخرین صدا تا درخواست پیمایش ۳۶۹ میلی‌ثانیه و در تکرار ۳۰۹ میلی‌ثانیه بود. نیازی به تصویر نبود. میانهٔ `label` در ۲۰ آزمون با نوار باز ۷٫۷ میلی‌ثانیه بود. جدول هفت کوشش هر مدل را از تصویر در حافظه تا بررسی نشان حساب می‌کند. MiniCPM شش بار از شش بار رنگ تازه را با میانهٔ ۱٫۳۱ ثانیه گزارش کرد. در جلسه‌ای جداگانه Memory Saver اوج حافظه را از ۱۱٫۴۷ به ۹٫۸۹ GiB رساند.

| مدل بینایی | زمان میانه | نشانِ داخل هدف |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## هزینه‌ها

Opensky رایگان است. برای فرمان‌ها و مدل‌های محلی هزینهٔ API وجود ندارد. ChatGPT از سهمیهٔ Codex استفاده می‌کند. برآورد دلاری بر پایهٔ ۳۰ فرمان شش‌ثانیه‌ای در ساعت، یک اقدام و یک پیگیری برای هر فرمان و یک جلسه در هر سه فرمان است. دو ردیف Gemini Live شمار فرمان برابر و زمان اشتراک متفاوت دارند.

| اتصال | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## عیب‌یابی

صدا در Mac و Windows همراه برنامه است. آنجا گفتار شما به‌طور پیش‌فرض روی رایانهٔ خودتان به متن تبدیل می‌شود. در گفت‌وگوی زنده، صدایتان به همان هوش مصنوعی می‌رسد. اگر **Turn speech into text on this computer** خاموش باشد، ChatGPT هم مستقیم صدای شما را می‌شنود. در Linux در آغاز همین‌طور است. پیش از صحبت، **Settings → Voice** را ببینید. اگر میکروفون خاموش است، **Settings → Access** را باز کنید. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## ساخت از کد منبع

برنامه، آزمون‌ها و بسته‌ها با [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) در Codex ساخته شدند.

Node.js 24 و npm لازم است. در لینوکس نخست [ابزارهای دسکتاپ](../linux.md) را نصب کنید.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

برای قالب و آزمون آفلاین `npm run check`، برای آزمون تصویری `npm run smoke` و برای مدل محلی `npm run test:local -- ollama` را اجرا کنید. `npm run pack` و `npm run dist -- --publish never` بسته می‌سازند. `npm run test:gemini` ممکن است هزینهٔ API داشته باشد.

## مشارکت و مجوز

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky پروژه‌ای مستقل با مجوز MIT است. می‌توانید آن را به کار ببرید، تغییر دهید و فورک کنید. حساب Opensky یا سرور خصوصی لازم نیست. مدل‌ها و خدمات دیگر شرایط خودشان را دارند. حق نشر ۲۰۲۶ سعد کمال و مشارکت‌کنندگان Opensky.
