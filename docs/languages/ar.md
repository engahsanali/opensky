[← اللغات](README.md) · العربية · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — أفضل بديل مفتوح المصدر لـ OpenAI Skydive

**Opensky وكيل ذكاء اصطناعي مجاني لسطح المكتب يعمل على macOS وWindows وLinux.** اطلب منه صوتيًا أو كتابةً أن يفتح التطبيقات وينقر ويكتب في نوافذ مختلفة. استخدم [ChatGPT](#connections) عبر Codex أو اختر [Gemini Live](#connections). وللعمل دون اتصال بالإنترنت، استخدم [Ollama](#local) و[Whisper](#local).

**[التنزيل](#download)** · [التسوّق بالصوت · ٣٣ ثانية](https://saadkamal.github.io/opensky/#demo) · [الإعداد الأول](#quick-start) · [مقارنة بين Opensky وOpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="التسوّق بالصوت · ٣٣ ثانية"></a>
</p>

**«هل يمكنك عرض آراء المشترين؟»** وجد Opensky مراجعة واحدة في صفحة الكاميرا الوردية ولاحظ أنها تخصّ النسخة البيضاء.

[الأوامر المحلية](#commands) · [اختيار الاتصال](#connections) · [تشغيل النماذج محليًا](#local) · [سرعة الاستجابة](#latency) · [التكاليف](#costs) · [البناء من المصدر](#build-from-source)

<a id="download"></a>

## التنزيل

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| النظام | التنزيل | التثبيت |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | افتح ملف DMG واسحب Opensky إلى **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | شغّل `Setup.exe`. لاستخدام ZIP، استخرج المجلد كله وافتح `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | ثبّت [أدوات سطح المكتب](../linux.md) وفكّ ضغط الأرشيف، ثم شغّل `./opensky`. لتشغيل AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

ملفات Mac وWindows موقّعة. وثّقت Apple تطبيق Mac وصورة القرص. يتطلّب X11 أداة `xdotool`. على Omarchy اتّبع دليل Hyprland لضبط الشريط العائم والاختصارات. استخدم شاشة نشطة واحدة فقط مع Hyprland.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

ابحث عن التحديثات من علبة النظام أو من **Settings → More → Updates**. يجلب Opensky الإصدارات الجديدة من GitHub مرة يوميًا، ويثبّتها عند إغلاقه. حدّث ملف `tar.gz` بنفسك.

<a id="quick-start"></a>

## الإعداد الأول

1. افتح Opensky واتبع خطوات الإعداد. يجرّب الميكروفون معك ويساعدك على اختيار ذكاء اصطناعي ويطلب الأذونات التي يحتاجها.
2. ليس لديك حساب؟ اختر **Decide later** وأكمل الإعداد. ثم اكتب `label مرحبًا` في الشريط واضغط <kbd>Enter</kbd>، فتظهر تسمية لوقت قصير. يفتح [`open downloads`](../commands.md) مجلد التنزيلات.
3. يسألك Opensky قبل أن يرسل شيئًا أو يشتريه أو يحذفه أو ينقله أو يسجّله. اضغط **Allow** أو قلها. للدفع أو الحذف عليك النقر أو الضغط على المفاتيح.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

الصوت مضمّن على Mac وWindows، ويتحول كلامك فيهما إلى نص على جهازك افتراضيًا. في المحادثة المباشرة يصل صوتك إلى الذكاء الاصطناعي نفسه. ويسمعك ChatGPT مباشرةً أيضًا إذا كان **Turn speech into text on this computer** مغلقًا، وهو كذلك في البداية على Linux. راجع **Settings → Voice** قبل أن تتكلم. إذا كان الميكروفون مغلقًا فافتح **Settings → Access**.

### استخدام لغتك

افتح **Settings → Voice → Language**. يتيح **Automatic** التبديل بين اللغات، ويمكنك اختيار العربية للأوامر الصوتية القصيرة والردود. جرّب `مرر للأسفل` للتمرير محليًا. تحتاج الطلبات الأكثر تعقيدًا إلى نموذج يدعم العربية.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## الأوامر المحلية

| الأمر | النتيجة |
| --- | --- |
| `open calculator` · `open files` · `open browser` | يفتح تطبيقًا متاحًا. |
| `scroll down` · `scroll up 400` | يمرّر المنطقة تحت المؤشّر. |
| `click` | ينقر عند المؤشّر. أرسل بـ Enter. |
| `type Hello` | يكتب «Hello» في التطبيق النشط. |
| `press primary+a` | يرسل Command+A في Mac أو Ctrl+A في Windows وLinux. |
| `label مرحبًا` · `label Look here` | يعرض تسمية مؤقتة على الشاشة. |
| `screenshot` | يستبدل محتوى الحافظة بلقطة الشاشة. |
| `record 3` | يحفظ WebM صامتًا في Movies أو Videos. اختر 1–15 ثانية. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

اضغط **Stop** في الشريط أو علبة النظام لإيقاف البث قبل إدخال أوامر محلية. إذا عملت الاختصارات العامة، يوقف <kbd>Esc</kbd> المهمة ويُخفي الضغط الثاني خلال ثانية الشريط. في Hyprland اضبط [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) أو شغّل `opensky --stop`. لا يتراجع الإيقاف عن نقرة أو كتابة نُفّذت.

## التسوّق بالصوت

في العرض، وجد Opensky كاميرا Instax Mini 13 وردية في متجر JB Hi-Fi وفتح المراجعات وأضافها إلى السلة عند الطلب. استغرقت التجربة في Linux مع GPT-6.3 Astra ووضع **Fast** نحو 73 ثانية. اختُصرت فترات الانتظار وأُضيف تعليق صوتي وموسيقى.

[![التسوّق بالصوت · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**التسوّق بالصوت · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → خلفية جديدة لسطح المكتب](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → خلفية جديدة لسطح المكتب**](https://saadkamal.github.io/opensky/#stargazing)

### واجهات Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## مقارنة بين Opensky وOpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| التنزيل | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| اختيار الاتصال | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [التكاليف](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**هل أحتاج إلى ChatGPT؟** لا. تعمل الأوامر المدمجة دون حساب. قد تفرض الخدمات السحابية رسومًا إضافية.

**هل يمكنني استخدام الصوت دون إنترنت؟** نعم. **Keep it on this Mac** / **this PC** — خاص ومجاني بعد تنزيل واحد حجمه 1.9 GB. [تشغيل النماذج محليًا](#local)

**ماذا يمكنني أن أطلب من Opensky؟** «أشر إلى زر كتم الصوت.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## اختيار الاتصال

| **Settings → Your AI** | اختيار الاتصال |
| --- | --- |
| **Use ChatGPT** | يستخدم اشتراكك في ChatGPT. |
| **Keep it on this Mac** / **this PC** | خاص ومجاني بعد تنزيل واحد حجمه 1.9 GB. |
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

## تشغيل النماذج محليًا

- **Keep it on this Mac** / **this PC** — خاص ومجاني بعد تنزيل واحد حجمه 1.9 GB.
- **Connect your own server** — على Linux، أو لاستخدام نموذجك الخاص، شغّل خادمًا وأدخل عنوانه. يحتاج الصوت على Linux إلى Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## الخصوصية والتحكّم

يشارك Gemini Live وMiniCPM Live الميكروفون والشاشة الأساسية حتى في الصمت. يعالج MiniCPM البيانات محليًا، وقد يترك ملفات مؤقتة عند تعطّله. يبدأ **Start listening when Opensky opens** المشاركة فور فتح التطبيق. أغلق النوافذ الخاصة وراقب كل إجراء. قد يختار النموذج هدفًا خاطئًا أو يفسّر نص الصفحة كتعليمات. استخدم خوادم محلية موثوقة. الاتصالات المحلية لا تتحوّل تلقائيًا إلى السحابة.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## سرعة الاستجابة

في اختبار على سطح مكتب مُحاكى، تغيّرت الخلفية من الأزرق إلى الأحمر أثناء الكلام. سمّت الإجابات الثماني اللون الأحمر. وسيط الاتصال ثم من نهاية الكلام حتى طلب أول إجراء كان 0.83 و1.31 ثانية لـ Gemini 4 Live من Google و3.47 و1.16 ثانية لـ Gemini 3.8 Live من OpenRouter. يتوقّف القياس قبل النقر. حدّ Gemini Live هو [إطار واحد في الثانية](https://aistudio.google.com/docs/live-api/capabilities#sending-video). يواصل [Skydive](https://learn.chatgpt.com/docs/features/skydive) المشاهدة والاستماع أثناء العمل، ويقيس اختباره رؤية التغيّر والنقر.

على M3 Max بذاكرة 48 GB استغرق التمرير عبر Whisper الجاهز 369 ملّي ثانية من آخر صوت حتى طلب التمرير، و309 في الإعادة. لم يحتج الأمر إلى لقطة. في 20 محاولة مع شريط مفتوح، كان وسيط `label` يساوي 7.7 ملّي ثانية. يحسب الجدول سبع محاولات لكل نموذج، من الصورة في الذاكرة إلى التحقّق من العلامة. تعرّف MiniCPM على اللون الجديد ست مرات من ست، بوسيط 1.31 ثانية للنص. وفي اختبار مستقل خفّض Memory Saver الذروة من 11.47 إلى 9.89 GiB.

| نموذج الرؤية | الزمن الوسيط | علامات داخل الهدف |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## التكاليف

Opensky مجاني. لا رسوم API للأوامر والنماذج المحلية. يستخدم ChatGPT حصّة Codex. التقديرات بالدولار الأمريكي لـ 30 أمرًا من ست ثوانٍ في الساعة، مع إجراء ومتابعة لكل أمر وجلسة جديدة كل ثلاثة أوامر. صفّا Gemini Live يحسبان العدد نفسه من الأوامر مع مدّتي مشاركة مختلفتين.

| الاتصال | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## حل المشكلات

الصوت مضمّن على Mac وWindows، ويتحول كلامك فيهما إلى نص على جهازك افتراضيًا. في المحادثة المباشرة يصل صوتك إلى الذكاء الاصطناعي نفسه. ويسمعك ChatGPT مباشرةً أيضًا إذا كان **Turn speech into text on this computer** مغلقًا، وهو كذلك في البداية على Linux. راجع **Settings → Voice** قبل أن تتكلم. إذا كان الميكروفون مغلقًا فافتح **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## البناء من المصدر

بُني البرنامج واختباراته وحزمه باستخدام [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) في Codex، ولك اختيار نموذج التشغيل.

استخدم Node.js 24 وnpm. على Linux ثبّت [أدوات سطح المكتب](../linux.md) أولًا.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

شغّل `npm run check` للتنسيق والاختبارات المحلية، و`npm run smoke` للاختبار الرسومي، و`npm run test:local -- ollama` للنموذج المحلي. استخدم `npm run pack` و`npm run dist -- --publish never` للتغليف. قد يترتب على `npm run test:gemini` رسوم API.

## المساهمة والترخيص

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky مشروع مستقل بترخيص MIT. يمكنك استخدامه وتعديله وإنشاء نسخة متفرعة منه. لا يتطلّب حساب Opensky أو خادمًا خاصًا. للنماذج والخدمات الخارجية شروطها. حقوق النشر 2026 لسعد كمال والمساهمين في Opensky.
