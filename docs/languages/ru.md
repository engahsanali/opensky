[← Языки](README.md) · Русский · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Лучшая альтернатива OpenAI Skydive с открытым исходным кодом

**Opensky — бесплатный ИИ-агент для macOS, Windows и Linux.** Скажите или напишите, какие приложения открыть, куда нажать и что ввести в разных окнах. Используйте [ChatGPT](#connections) через Codex или выберите [Gemini Live](#connections). С [Ollama](#local) и [Whisper](#local) можно работать без интернета.

**[Скачать](#download)** · [Покупки голосом · 33 с](https://saadkamal.github.io/opensky/#demo) · [Быстрый старт](#quick-start) · [Сравнение Opensky и OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Покупки голосом · 33 с"></a>
</p>

**«Покажешь отзывы?»** Opensky находит на странице розового фотоаппарата единственный отзыв и замечает, что он о белой модели.

[Подключения и модели](#connections) · [Запуск на своём компьютере](#local) · [Время отклика](#latency) · [Стоимость](#costs) · [Сборка из исходников](#build-from-source)

<a id="download"></a>

## Скачать

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Ищите обновления в области уведомлений или в **Settings → More → Updates**. Opensky раз в день загружает новые версии с GitHub и устанавливает их, когда вы его закрываете. Архив `tar.gz` обновляйте сами.

| OS | Скачать | Установка |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Откройте DMG и перетащите Opensky в **Applications**. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Запустите установщик. Если скачали ZIP, распакуйте всю папку и откройте `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Для AppImage выполните `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · Установите [утилиты для рабочего стола](../linux.md), распакуйте архив и запустите `./opensky`. |

Загрузки для Mac и Windows подписаны. Apple также нотариально заверила приложение и образ диска Mac. В Omarchy с Hyprland оставьте активным только один дисплей. В X11 используется `xdotool`.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Покупки голосом

Я попросил Opensky найти розовый Instax Mini 13 на сайте JB Hi-Fi, открыть отзывы и положить камеру в корзину. На этом сеанс закончился. Ролик с субтитрами занимает 33 секунды. Сам сеанс на Linux с ChatGPT и GPT-6.3 Astra в режиме **Fast** длился 73 секунды. Я вырезал паузы и добавил в видео синтезированный голос и музыку. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Покупки голосом](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Демонстрация рабочего стола · 3 мин 40 с · 2048 → LibreOffice → Excalidraw → обои](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Демонстрация рабочего стола · 3 мин 40 с · 2048 → LibreOffice → Excalidraw → обои](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Быстрый старт

1. Откройте Opensky и пройдите настройку. Она проверит микрофон, поможет выбрать ИИ и попросит нужный доступ.
2. Нет аккаунта? Выберите **Decide later** и завершите настройку. Затем введите `label Привет` в строке и нажмите <kbd>Enter</kbd>. Ненадолго появится подпись. [`open downloads`](../commands.md) открывает папку загрузок.
3. Opensky спрашивает, прежде чем что-то отправить, купить, удалить, переместить или записать. Нажмите **Allow** или скажите это. Для оплаты и удаления нужно щёлкнуть мышью или нажать клавиши.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

На Mac и в Windows голосовое управление уже встроено. Там речь по умолчанию превращается в текст на вашем компьютере. В живом разговоре ваш голос отправляется выбранному ИИ. ChatGPT тоже слышит вас напрямую, если **Turn speech into text on this computer** выключено, как это бывает сначала в Linux. Прежде чем говорить, проверьте **Settings → Voice**. Если микрофон выключен, откройте **Settings → Access**.

> [!IMPORTANT]
> Кнопка **Stop** на панели или в трее завершает сеанс. При работающих глобальных сочетаниях <kbd>Esc</kbd> останавливает задачу, а повторное нажатие в течение секунды скрывает панель. В Hyprland назначьте `opensky --stop`, например на <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live и MiniCPM Live передают звук с микрофона и основной экран даже в тишине.** MiniCPM обрабатывает их на компьютере. Если включить **Start listening when Opensky opens**, передача начнётся при открытии приложения. Закройте личные окна и следите за действиями. Остановка не отменяет уже выполненный щелчок или нажатие клавиши.

[Opensky · Security](../../SECURITY.md)

### Язык команд

Откройте **Settings → Voice → Language**. Выберите **Automatic** для переключения языков или русский для коротких голосовых запросов и ответов. Наберите `Прокрути вниз` · `Прокрути вверх` · `Открой калькулятор` · `Открой браузер`, чтобы выполнить команды локально. Языки речи и сложных запросов зависят от модели.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Интерфейс

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Сравнение Opensky и OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Скачать | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Подключения и модели | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Стоимость](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Нужен ли ChatGPT?** Нет. Встроенные команды работают без учётной записи. Облачные сервисы могут взимать отдельную плату.

**Можно ли управлять компьютером голосом без интернета?** Да. **Keep it on this Mac** / **this PC** — Приватно и бесплатно после одной загрузки 1.9 GB. [Запуск на своём компьютере](#local)

**О чём можно попросить Opensky?** «Покажи кнопку отключения микрофона.»

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Подключения и модели

| **Settings → Your AI** | Подключения и модели |
| --- | --- |
| **Use ChatGPT** | Использует вашу подписку ChatGPT. |
| **Keep it on this Mac** / **this PC** | Приватно и бесплатно после одной загрузки 1.9 GB. |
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

## Запуск на своём компьютере

- **Keep it on this Mac** / **this PC** — Приватно и бесплатно после одной загрузки 1.9 GB.
- **Connect your own server** — В Linux или для собственной модели запустите сервер и введите его адрес. Для голоса в Linux нужен Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Время отклика

Я написал, как приложение выбирает момент для снимка, почему сразу несколько моделей промахнулись по одному флажку и что показали испытания потокового звука и видео. [Техническая статья](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive наблюдает за экраном и слушает во время работы. Я не нашёл публичного API OpenAI для полноценного настольного сеанса. Gemini Live может обновлять звук и изображение во время действий, но видео ограничено одним кадром в секунду. Opensky сначала распознаёт встроенные команды, затем решает, потребуется ли снимок.

В тесте имитация рабочего стола менялась с синей на красную на середине фразы. Все восемь попыток дали красный цвет. Медиана соединения Gemini 4 Live и Gemini 3.8 Live составила 0,83 и 3,47 с, время от конца речи до запроса первого действия 1,31 и 1,16 с. Использовались синтезированный звук и настоящий API, отсчёт останавливался до клика или ввода, в отличие от теста Skydive.

На M3 Max с 48 ГБ прогретый Whisper выдал запрос прокрутки за 369 мс и за 309 мс при повторе, без снимка. В таблице медиана времени от изображения в памяти до проверки координат и число попаданий в семь элементов интерфейса. Промахи учитывались в замере.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live назвал новый цвет в шести из шести прогретых попыток. Медиана ответа текстом составила 1,31 с. В отдельном тесте **Memory Saver** снизил измеренный пик памяти сервера с 11,47 до 9,89 ГиБ.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Стоимость

Opensky бесплатен. Встроенные команды и локальные модели не требуют оплаты API. ChatGPT использует лимит Codex. Таблица в долларах США рассчитана на 30 шестисекундных голосовых команд в час, одно действие и продолжение на команду, новый сеанс каждые три команды. Две оценки Gemini Live различаются временем непрерывной передачи при одинаковом числе команд.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Встроенные команды

Если экран или микрофон ещё передаются, нажмите **Stop**. Наберите `open calculator`, `open files` или `open browser` для запуска доступных приложений. `scroll down`, `scroll up 400` и `scroll down a little` прокручивают область под указателем.

Попробуйте `next tab`, `zoom in`, `open downloads`, `select all` и `bold the selection`. Отправьте `click` клавишей <kbd>Enter</kbd> для щелчка под указателем. `type Hello` вводит текст в активное приложение. `press primary+a` соответствует Command+A на Mac или Ctrl+A в Windows и Linux. `label Look here` показывает временную метку.

`screenshot` заменяет содержимое буфера обмена снимком. `record 3` сохраняет WebM без звука в Movies или Videos, допустимо от 1 до 15 секунд. В 20 испытаниях `label` на Mac с Apple Silicon и открытой панелью медиана обновления слоя составила 7,7 мс, 95-й процентиль 10,1 мс. Обновление экрана не включено.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Решение проблем

На Mac и в Windows голосовое управление уже встроено. Там речь по умолчанию превращается в текст на вашем компьютере. В живом разговоре ваш голос отправляется выбранному ИИ. ChatGPT тоже слышит вас напрямую, если **Turn speech into text on this computer** выключено, как это бывает сначала в Linux. Прежде чем говорить, проверьте **Settings → Voice**. Если микрофон выключен, откройте **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Сборка из исходников

Приложение, тесты и пакеты для трёх платформ созданы с помощью [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) в Codex.

Нужны Node.js 24 и npm. В Linux сначала установите [утилиты рабочего стола](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` проверяет формат и запускает автономные тесты, `npm run smoke` открывает изолированный графический тест с имитацией экрана, `npm run pack` собирает приложение без установщика, `npm run dist` создаёт пакеты. `npm run test:local -- ollama` проверяет локальную модель. `npm run test:gemini` обращается к реальному API, возможна оплата.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky — независимый проект под [лицензией MIT](../../LICENSE). Разрешено использовать, изменять и создавать форки. Своя учётная запись Opensky и частный сервер не нужны. У сторонних моделей и сервисов свои условия. [Благодарности участникам тестирования](../../demo/README.md#credits).

© 2026 Saad Kamal
