[← Мови](README.md) · українська · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Найкраща альтернатива OpenAI Skydive з відкритим кодом

**Opensky — безплатний ШІ-агент для macOS, Windows і Linux.** Скажіть або напишіть, які програми відкрити, де клацнути та що ввести в різних вікнах. Використовуйте [ChatGPT](#connections) через Codex або виберіть [Gemini Live](#connections). З [Ollama](#local) та [Whisper](#local) можна працювати без інтернету.

**[Завантаження й установлення](#download)** · [Демонстрація · 33 с](https://saadkamal.github.io/opensky/#demo) · [Перший запуск](#quick-start) · [Порівняння Opensky та OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Демонстрація · 33 с"></a>
</p>

**«Покажеш відгуки?»** Opensky знаходить єдиний відгук на сторінці рожевого фотоапарата й помічає, що він стосується білої моделі.

[Вибір підключення](#connections) · [Локальні моделі](#local) · [Затримка й архітектура](#latency) · [Вартість](#costs) · [Збирання з вихідного коду](#build-from-source)

<a id="download"></a>

## Завантаження й установлення

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Збирання з вихідного коду](#build-from-source)

| Платформа | Завантаження | Інсталяція |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | На Mac відкрийте файл DMG і перетягніть Opensky до папки **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | У Windows запустіть `Setup.exe`. Для портативного ZIP витягнути всю папку і запустити `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — У Linux установіть потрібні інструменти, розпакуйте архів і виконайте `./opensky`. [Руководство Linux](../linux.md) |

Шукайте оновлення в системному лотку або в **Settings → More → Updates**. Opensky раз на день завантажує нові версії з GitHub і встановлює їх, коли ви його закриваєте. Архів `tar.gz` оновлюйте самостійно.

Файли для macOS і Windows мають цифровий підпис. Apple перевірила програму для Mac та образ диска через свою службу нотаризації. Для X11 встановіть `xdotool`. В Omarchy з Hyprland залиште активним лише один дисплей. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Демонстрація

[![Opensky покупки голосом на Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

У демонстрації Opensky знаходить рожевий Instax Mini 13 у магазині JB Hi-Fi, відкриває відгук і на прохання додає камеру до кошика. Відео записано в Linux із ChatGPT та GPT-6.3 Astra в режимі Fast. Виконання тривало 73 секунди. У 33-секундному ролику паузи вирізано й додано синтезований голос і музику. [Дивитися із субтитрами](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Друге демо · 3:40 · 2048 → LibreOffice → Excalidraw → шпалери](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Друге демо · 3:40 · 2048 → LibreOffice → Excalidraw → шпалери](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Перший запуск

1. Відкрийте Opensky і пройдіть налаштування. Воно перевірить мікрофон, допоможе вибрати ШІ й попросить потрібний доступ.
2. Немає облікового запису? Виберіть **Decide later** і завершіть налаштування. Потім введіть `label Привіт` у рядку й натисніть <kbd>Enter</kbd>. Ненадовго з’явиться підпис. [`open downloads`](../commands.md) відкриває теку завантажень.
3. Opensky запитує, перш ніж щось надіслати, купити, видалити, перемістити чи записати. Натисніть **Allow** або скажіть це. Для оплати чи видалення потрібно клацнути або натиснути клавіші.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

На Mac і в Windows голосове керування вже вбудоване. Там мовлення типово перетворюється на текст на вашому комп’ютері. У живій розмові ваш голос надсилається вибраному ШІ. ChatGPT теж чує вас напряму, якщо **Turn speech into text on this computer** вимкнено, як це спочатку буває в Linux. Перш ніж говорити, перевірте **Settings → Voice**. Якщо мікрофон вимкнено, відкрийте **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Завершіть сеанс із панелі або меню в області сповіщень. Gemini Live та MiniCPM Live передають звук мікрофона й зображення основного екрана навіть у тиші. MiniCPM обробляє потік локально. **Start listening when Opensky opens** — Коли цей параметр увімкнений, передавання починається одразу після запуску Opensky. Закрийте приватні вікна й стежте за діями. [Конфиденциальність та потоки даних](../../SECURITY.md)

<kbd>Esc</kbd> — Під час завдання натисніть один раз для зупинки, а потім ще раз протягом секунди, щоб приховати панель. Для Omarchy скористайтеся правилами плаваючого вікна й сполученнями клавіш із посібника. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Мова та локальні команди

**Settings → Voice → Language** — Виберіть свою мову для коротких голосових команд і відповідей або використовуйте автоматичне виявлення для обміну мовами. **Automatic** · [Збирання з вихідного коду](#build-from-source) · [Вибір мови](../screenshots/settings-voice.png)

Введіть ці приклади в панель, щоб виконати команди без моделі. `Прокрути вниз` · `Прокрути вгору` · `Відкрий калькулятор` · `Відкрий браузер`

Запишіть команду прямо в панель, щоб пропустити модель. Перш за все зупиніть будь-яку живу сесію, щоб припинити трансляцію екрану і мікрофона. Для першого випробування використовуйте порожній документ або переміщаючу сторінку.

| Тип | Результат |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Відкрийте додаток, доступний на робочому столі. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Прокрутіть під показником. |
| `click` · `type Hello` | Націсніть на показник або введіть в активне додаток. Натисніть Enter, щоб подати. |
| `press primary+a` · `select all` | Виберіть все за допомогою команди + А на Mac або Ctrl + A на Windows і Linux. |
| `next tab` · `zoom in` · `bold the selection` | Використовуйте клавіатурні скорочення в додатку. |
| `open downloads` | **Downloads** |
| `label Привіт` | Покажіть тимчасову етикетку. |
| `screenshot` · `record 3` | Замінюйте кліпборд скриншотом або збережте мовчазну WebM в папці Фільми або відео. Запис підтримує від 1 до 15 секунд. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Більш довгі запити залежать від моделі. Для офлайн-мовлення використовуйте багатомовний Whisper, коли він підтримує мову. Шіпот може неправильно почути мову і визнана команда може діяти відразу, тому залишайтеся на клавіаторії. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Порівняння Opensky та OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Завантаження й установлення | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Вибір підключення | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Вартість](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Чи потрібен мені ChatGPT?** Ні. Вбудовані команди працюють без облікового запису. Хмарні сервіси можуть стягувати додаткову плату.

**Чи працює голосове керування без інтернету?** Так. **Keep it on this Mac** / **this PC** — Приватно й безкоштовно після одного завантаження 1.9 GB. [Локальні моделі](#local)

**Про що можна попросити Opensky?** «Покажи кнопку вимкнення мікрофона.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Вибір підключення

| **Settings → Your AI** | Вибір підключення |
| --- | --- |
| **Use ChatGPT** | Використовує вашу підписку ChatGPT. |
| **Keep it on this Mac** / **this PC** | Приватно й безкоштовно після одного завантаження 1.9 GB. |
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

## Локальні моделі

- **Keep it on this Mac** / **this PC** — Приватно й безкоштовно після одного завантаження 1.9 GB.
- **Connect your own server** — У Linux або для власної моделі запустіть сервер і введіть його адресу. Для голосу в Linux потрібен Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Затримка й архітектура

Opensky безпосередньо виконує визнані місцеві команди. Для інших запитів він знімає екран, коли обраний підключенням потрібен зображення. У інженерній статті пояснюється рішення про скриншот, чому кілька моделей, здавалося, пропустили одну і ту ж скриньку і як проводилися живі аудіо- і відеотести. [Внутрі Опенського](https://saadkamal.github.io/opensky/inside-opensky/)

На імітованому робочому столі фон змінився із синього на червоний посеред голосового запису. Gemini Live відповів «червоний» у всіх восьми спробах, по чотири на модель. У таблиці наведено медіани реальних викликів API із синтезованим мовленням. З’єднання встановлюється один раз на сеанс. Другий час вимірюється від кінця мовлення до першого запиту на дію, перед клацанням або натисканням клавіші.

| Жива модель | З'єднання за секунди | Кінець мови до дії за секунди |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google обмежує відео Gemini Live одним кадром на секунду. У випробуваннях перший запит на дію надійшов після завершення мовлення. Skydive вимірює час від появи нової інформації до клацання, тому результати безпосередньо не порівнюються. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Ограничення відео](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Метод випробувань і дані](../latency.md)

З уже завантаженим Whisper на M3 Max із 48 ГБ пам’яті від кінця мовлення до запиту на прокручування минуло 369 мс, а при повторі 309 мс. Знімок екрана не знадобився. У 20 спробах із `label` на Apple Silicon з відкритою панеллю медіана до оновлення шару склала 7,7 мс, 95-й перцентиль 10,1 мс, до оновлення дисплея.

У наступних випробуваннях моделі зору вказували на сім контрольних элементів. Час починається з зображення в пам'яті і закінчується після того, як Opensky перевірить запропоновану ознаку. Результати враховують і невдалі спроби.

| Модель зору | Медіан у секундах | Знаки всередині цілі |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

В іншому тесті MiniCPM Live назвав новий колір у всіх шести спробах із завантаженою моделлю. Медіана часу до текстової відповіді становила 1,31 с. В окремому сеансі **Memory Saver** зменшив виміряне пікове споживання пам’яті сервера з 11,47 до 9,89 ГіБ. [Місцеві модельні часи та оцінка](../latency.md#local-models) · [Рослини](../benchmarks/)

<a id="costs"></a>

## Вартість

Opensky безкоштовний. За вбудовані команди й локальні моделі плата за API не стягується. ChatGPT використовує квоту Codex. Розрахунки в доларах США припускають 30 шестисекундних голосових команд на годину, одну дію й один додатковий запит на команду та новий сеанс через кожні три команди.

| З'єднання | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 хвилин розподілу на годину | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 хвилин розподілу на годину | $3.08 | $15.39 | $24.63 |

В обох рядках для Gemini Live враховано ті самі 30 команд. Вартість залежить від того, скільки часу між командами залишаються ввімкненими мікрофон і передавання екрана. [Ціни й припущення](../costs.md)

## Усунення проблем і конфіденційність

- Якщо штрих не відкривається, використовуйте меню тарілка для перевірки клавіатури. Hyprland може перехоплювати дефолтові ключі. Слідкуйте за керівництвом Omarchy і перевіряйте скорочення зупинення перед делегацією настольних дій. [Руководство Linux](../linux.md)
- Якщо натискання, впис або захоплення не спрацюють, перевіріть дозволи на macOS і необхідні настільні інструменти на Linux. Проверяйте проти порожнього документа і перевіріть вирівнювання показників, якщо використовується масштабування дисплею. На Linux, Opensky може помітити рух вказівника під час завдання, але не може надійно виявити, коли ви починаєте друкувати.
- Постачальники облаку можуть отримувати зйомки екрану, аудіо або транскрипти в залежності від підключення. Місцеві служби використовують адреси. Інше програмне забезпечення на комп'ютері може притворитися локальним сервером, а зупинена процес MiniCPM може залишити тимчасові медіа-файли позаду. [Безпека і конфіденційність](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Збирання з вихідного коду

Застосунок, тести й пакети зібрані за допомогою [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) у Codex.

Використовуйте Node.js 24 і npm. На Linux спочатку встановити настільні інструменти. [Руководство Linux](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Командування | Мета |
| --- | --- |
| `npm run check` | Перевірте форматизацію і виконайте тестування офлайн. |
| `npm run smoke` | Запустити ізольований графічний тест з синтетичними даними екрану і без модельних дзвінків. |
| `npm run test:gemini` | Вимірюйте запит Gemini Live за допомогою симулюваного робочого столу. Виплати за API можуть застосовуватися. [Інструкції про тестування](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Проверяйте місцеву модель з екранними знімками. [Локальні еталонні показники](../latency.md#local-models) |
| `npm run pack` | Створюйте і перевіряйте незапаковане додаток для поточної операційної системи. |
| `npm run dist` | Створюйте установки та архіви для цільової системи. |

При повідомленні про помилку включайте операційну систему, вхід, який ви спробували і що сталося. У даному керівництві пояснюються драйвери для настільного комп'ютера, розпізнавання команд, модельні сесії та перевірки випуску. [Повідомлення про проблему](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Докладний гід](../../CONTRIBUTING.md)

## Ліцензія

Ліцензія MIT дозволяє користуватися Opensky, змінювати його й створювати власні версії. Обліковий запис Opensky та приватний сервер не потрібні. Сторонні сервіси й моделі мають власні умови. [MIT](../../LICENSE) · [Базові кредити](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
