[← שפות](README.md) · עברית · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — החלופה הטובה ביותר ל־OpenAI Skydive בקוד פתוח

**Opensky הוא סוכן בינה מלאכותית חינמי לשולחן העבודה ב־macOS, ב־Windows וב־Linux.** בקשו ממנו בקול או בכתב לפתוח יישומים, ללחוץ על כפתורים ולהקליד בחלונות שונים. אפשר להשתמש ב־[ChatGPT](#connections) דרך Codex או לבחור ב־[Gemini Live](#connections). לעבודה ללא חיבור לאינטרנט השתמשו ב־[Ollama](#local) וב־[Whisper](#local).

**[הורדה](#download)** · [קניות בקול · 33 שניות](https://saadkamal.github.io/opensky/#demo) · [הפעלה ראשונה](#quick-start) · [השוואה בין Opensky ל־OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="קניות בקול · 33 שניות"></a>
</p>

**“אפשר להראות לי את חוות הדעת?”** Opensky מוצא חוות דעת אחת בעמוד של המצלמה הוורודה ומציין שהיא מתייחסת לדגם הלבן.

[פקודות מקומיות](#commands) · [בחירת חיבור](#connections) · [מודלים מקומיים](#local) · [זמני תגובה](#latency) · [עלויות](#costs) · [בנייה מהמקור](#build-from-source)

<a id="download"></a>

## הורדה

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| מערכת | הורדה | התקנה |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | פתחו את DMG וגררו את Opensky אל **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | הפעילו `Setup.exe`. בגרסת ZIP חלצו את כל התיקייה ופתחו את `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | התקינו את [כלי שולחן העבודה](../linux.md), חלצו את הארכיון והריצו `./opensky`. להפעלת AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

ההורדות ל־Mac ול־Windows חתומות. Apple אישרה את האפליקציה ואת תמונת הדיסק ל־Mac. ב־X11 נדרש `xdotool`. ב־Omarchy ניתן להגדיר סרגל צף וקיצורים באמצעות מדריך Hyprland. ב־Hyprland יש להשאיר רק צג אחד פעיל.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

חפשו עדכונים ממגש המערכת או תחת **Settings → More → Updates**. Opensky מוריד גרסאות חדשות מ-GitHub פעם ביום ומתקין אותן כשסוגרים אותו. את קובץ ה-`tar.gz` מעדכנים לבד.

<a id="quick-start"></a>

## הפעלה ראשונה

1. פתחו את Opensky ועקבו אחר ההגדרה. היא בודקת את המיקרופון, עוזרת לבחור AI ומבקשת את הגישה הדרושה.
2. אין חשבון? בחרו **Decide later** וסיימו את ההגדרה. אחר כך הקלידו `label שלום` בסרגל ולחצו <kbd>Enter</kbd>. תווית מופיעה לרגע. [`open downloads`](../commands.md) פותח את תיקיית ההורדות.
3. Opensky שואל לפני שהוא שולח, קונה, מוחק, מעביר או מקליט משהו. לחצו **Allow** או אמרו זאת. כדי לשלם או למחוק צריך ללחוץ בעכבר או על המקשים.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

הקול כלול ב-Mac וב-Windows. שם הדיבור הופך לטקסט במחשב שלכם כברירת מחדל. בשיחה חיה הקול שלכם מגיע ל-AI שבחרתם. גם ChatGPT שומע אתכם ישירות אם **Turn speech into text on this computer** כבוי, וכך זה בהתחלה ב-Linux. בדקו את **Settings → Voice** לפני שאתם מדברים. אם המיקרופון כבוי, פתחו את **Settings → Access**.

### שפה

פתחו **Settings → Voice → Language**. בחרו **Automatic** למעבר בין שפות או עברית לפקודות קצרות ותשובות. נסו `גלול למטה` לגלילה מקומית. לבקשות מורכבות דרוש מודל שמבין עברית.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## פקודות מקומיות

| פקודה | פעולה |
| --- | --- |
| `open calculator` · `open files` · `open browser` | פותחת יישום זמין. |
| `scroll down` · `scroll up 400` | גוללת מתחת לסמן. |
| `click` | לוחצת במיקום הסמן. שלחו ב־Enter. |
| `type Hello` | מקלידה ״Hello״ ביישום הפעיל. |
| `press primary+a` | שולחת Command+A ב־Mac או Ctrl+A ב־Windows ובלינוקס. |
| `label שלום` · `label Look here` | מציגה תווית זמנית. |
| `screenshot` | מחליפה את תוכן הלוח בצילום מסך. |
| `record 3` | שומרת WebM שקט ב־Movies או Videos. בחרו 1–15 שניות. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

לסיום השיתוף, לחצו **Stop** בסרגל או במגש. <kbd>Esc</kbd> עוצר משימה כאשר הקיצור זמין, ולחיצה נוספת בתוך שנייה מסתירה את הסרגל. ב־Hyprland הגדירו [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) או הריצו `opensky --stop`. לחיצה או הקלדה שכבר בוצעו נשארות בתוקף.

## קניות בקול

בהדגמה Opensky מצא מצלמת Instax Mini 13 ורודה ב־JB Hi-Fi, פתח ביקורות והוסיף לעגלה לפי בקשה. הניסוי בלינוקס עם GPT-6.3 Astra במצב **Fast** ארך 73 שניות. הסרטון קוצר ונוספו לו קריינות ומוזיקה.

[![קניות בקול · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**קניות בקול · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → טפט חדש לשולחן העבודה](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → טפט חדש לשולחן העבודה**](https://saadkamal.github.io/opensky/#stargazing)

### מסכים ב־Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## השוואה בין Opensky ל־OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| הורדה | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| בחירת חיבור | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [עלויות](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**האם צריך את ChatGPT?** לא. הפקודות המובנות פועלות בלי חשבון. שירותי ענן עשויים לגבות תשלום נוסף.

**אפשר לתת פקודות קוליות בלי אינטרנט?** כן. **Keep it on this Mac** / **this PC** — פרטי וחינמי אחרי הורדה אחת של 1.9 GB. [מודלים מקומיים](#local)

**מה אפשר לבקש מ־Opensky?** “הראה לי את הכפתור להשתקת המיקרופון.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## בחירת חיבור

| **Settings → Your AI** | בחירת חיבור |
| --- | --- |
| **Use ChatGPT** | משתמש במנוי ה-ChatGPT שלכם. |
| **Keep it on this Mac** / **this PC** | פרטי וחינמי אחרי הורדה אחת של 1.9 GB. |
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

## מודלים מקומיים

- **Keep it on this Mac** / **this PC** — פרטי וחינמי אחרי הורדה אחת של 1.9 GB.
- **Connect your own server** — ב-Linux, או עבור מודל משלכם, הפעילו שרת והזינו את הכתובת שלו. קול ב-Linux דורש Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## פרטיות

Gemini Live ו־MiniCPM Live משתפים מיקרופון ומסך ראשי גם בשקט. MiniCPM עובד מקומית וקבצים זמניים יכולים להישאר אחרי קריסה. **Start listening when Opensky opens** מתחיל לשתף בפתיחה. סגרו חלונות פרטיים והשגיחו על כל פעולה. מודל עשוי לטעות בזיהוי יעד או לפרש טקסט בדף כהוראות. חיבור מקומי לא עובר לענן מעצמו.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## זמני תגובה

במבחן שולחן עבודה מדומה הרקע השתנה מכחול לאדום במהלך הדיבור. כל שמונה התשובות היו אדום. זמני החיבור ומסוף הדיבור עד בקשת הפעולה הראשונה היו 0.83 ו־1.31 שניות ל־Gemini 4 Live של Google, ו־3.47 ו־1.16 ל־Gemini 3.8 Live ב־OpenRouter. הלחיצה עצמה לא נמדדה. Gemini Live מוגבל ל[תמונה אחת לשנייה](https://aistudio.google.com/docs/live-api/capabilities#sending-video). במבחן [Skydive](https://learn.chatgpt.com/docs/features/skydive) נמדדים גם זיהוי השינוי והלחיצה.

ב־M3 Max עם 48 GB זיכרון ו־Whisper מוכן, גלילה נדרשה 369 מילישניות מסוף הקול ו־309 בחזרה. צילום לא נדרש. חציון `label` ב־20 ניסיונות עם סרגל פתוח היה 7.7 מילישניות. הטבלה כוללת שבעה ניסיונות למודל, מתמונה בזיכרון עד אימות הסימון. MiniCPM זיהה צבע חדש שש פעמים מתוך שש בחציון 1.31 שניות. במבחן נפרד Memory Saver הוריד את שיא הזיכרון מ־11.47 ל־9.89 GiB.

| מודל ראייה | זמן חציוני | סימונים בתוך היעד |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## עלויות

Opensky חינמי. פקודות ומודלים מקומיים לא מחויבים ב־API. ChatGPT צורך ממכסת Codex. הערכת USD מניחה 30 פקודות של שש שניות בשעה, פעולה ובדיקת המשך לכל פקודה ומפגש חדש בכל שלוש פקודות. בשורות Gemini Live מספר הפקודות זהה ומשך השיתוף שונה.

| חיבור | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## פתרון תקלות

הקול כלול ב-Mac וב-Windows. שם הדיבור הופך לטקסט במחשב שלכם כברירת מחדל. בשיחה חיה הקול שלכם מגיע ל-AI שבחרתם. גם ChatGPT שומע אתכם ישירות אם **Turn speech into text on this computer** כבוי, וכך זה בהתחלה ב-Linux. בדקו את **Settings → Voice** לפני שאתם מדברים. אם המיקרופון כבוי, פתחו את **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## בנייה מהמקור

האפליקציה, הבדיקות והחבילות נבנו ב־Codex עם [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

השתמשו ב־Node.js 24 וב־npm. בלינוקס התקינו תחילה את [כלי שולחן העבודה](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

הריצו `npm run check` לבדיקות לא מקוונות ועיצוב, `npm run smoke` לבדיקה גרפית ו־`npm run test:local -- ollama` למודל מקומי. `npm run pack` ו־`npm run dist -- --publish never` בונים חבילות. `npm run test:gemini` עשוי לגרור חיוב API.

## תרומה ורישיון

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky הוא פרויקט עצמאי ברישיון MIT. אפשר להשתמש בו, לשנות אותו ולהכין גרסה משלכם. אין צורך בחשבון Opensky או בשרת פרטי. לשירותים ולמודלים חיצוניים יש תנאים משלהם. זכויות יוצרים 2026 סעד כמאל והתורמים ל־Opensky.
