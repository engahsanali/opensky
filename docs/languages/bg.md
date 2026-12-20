[← Езици](README.md) · български · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Най-добрата алтернатива на OpenAI Skydive с отворен код

**Opensky е безплатен AI агент за macOS, Windows и Linux.** Кажете му или напишете кои приложения да отвори, къде да щракне и какво да въведе в различните прозорци. Изберете [ChatGPT](#connections) чрез Codex или [Gemini Live](#connections). За работа без интернет използвайте [Ollama](#local) и [Whisper](#local).

**[Изтегляне и инсталиране](#download)** · [Демонстрация · 33 s](https://saadkamal.github.io/opensky/#demo) · [Първо стартиране](#quick-start) · [Сравнение на Opensky и OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Демонстрация · 33 s"></a>
</p>

**„Можеш ли да ми покажеш отзивите?“** Opensky открива, че единственият отзив на страницата на розовия фотоапарат е за белия модел.

[Избор на връзка](#connections) · [Локални модели](#local) · [Латентност и архитектура](#latency) · [Разходи](#costs) · [Компилиране от изходния код](#build-from-source)

<a id="download"></a>

## Изтегляне и инсталиране

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Компилиране от изходния код](#build-from-source)

| Платформа | Изтегляне | Инсталация |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | На Mac отворете DMG файла и плъзнете Opensky в **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | В Windows стартирайте `Setup.exe`. За портативния ZIP, извадете цялата папка и стартирайте `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — Под Linux инсталирайте нужните инструменти, разархивирайте файла и изпълнете `./opensky`. [Линукс ръководство](../linux.md) |

Потърсете актуализации от иконата в системната област или в **Settings → More → Updates**. Opensky изтегля новите версии от GitHub веднъж на ден и ги инсталира, когато го затворите. Архива `tar.gz` обновявате сами.

Инсталационните файлове за macOS и Windows са подписани. Apple извърши нотариална проверка на приложението за Mac и на образа на диска. За X11 инсталирайте `xdotool`. За Omarchy с Hyprland оставете само един активен дисплей. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Демонстрация

[![Opensky пазаруване по глас на Linux](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

В демонстрацията Opensky намира розов Instax Mini 13 в JB Hi-Fi, отваря отзив и добавя фотоапарата в количката при поискване. Записът е от Linux с ChatGPT и GPT-6.3 Astra в режим Fast. Изпълнението отне 73 секунди. В 33-секундния клип паузите са изрязани и са добавени синтезиран глас и музика. [Гледайте със субтитри](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Втора демонстрация · 3:40 · 2048 → LibreOffice → Excalidraw → тапет](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Втора демонстрация · 3:40 · 2048 → LibreOffice → Excalidraw → тапет](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Първо стартиране

1. Отворете Opensky и следвайте настройката. Тя изпробва микрофона, помага ви да изберете AI и иска нужния достъп.
2. Нямате акаунт? Изберете **Decide later** и завършете настройката. После въведете `label Здравей` в лентата и натиснете <kbd>Enter</kbd>. За кратко се появява надпис. [`open downloads`](../commands.md) отваря папката „Изтегляния“.
3. Opensky пита, преди да изпрати, купи, изтрие, премести или запише нещо. Натиснете или кажете **Allow**. За плащане или изтриване трябва да щракнете или да натиснете клавишите.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Гласът е включен за Mac и Windows. Там речта по подразбиране се превръща в текст на вашия компютър. При разговор на живо гласът ви отива при съответния AI. ChatGPT също ви чува директно, ако **Turn speech into text on this computer** е изключено, както е в началото на Linux. Проверете **Settings → Voice**, преди да говорите. Ако микрофонът е изключен, отворете **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Прекратете сесията от лентата или менюто в системната област. Gemini Live и MiniCPM Live споделят звука от микрофона и основния екран дори в тишина. MiniCPM обработва потока локално. **Start listening when Opensky opens** — Ако включите тази настройка, споделянето започва при отваряне на Opensky. Затворете личните прозорци и наблюдавайте действията. [Конфиденциалност и потоци от данни](../../SECURITY.md)

<kbd>Esc</kbd> — По време на задача натиснете веднъж, за да спрете. Натиснете отново до една секунда, за да скриете лентата. За Omarchy добавете плаващия прозорец и комбинациите от ръководството. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Език и локални команди

**Settings → Voice → Language** — Изберете езика си за кратки гласови команди и отговори или използвайте автоматично откриване, за да смените езика. **Automatic** · [Компилиране от изходния код](#build-from-source) · [Изборник на език](../screenshots/settings-voice.png)

Въведете тези примери в лентата, за да ги изпълните без модел. `Превърти надолу` · `Превърти нагоре` · `Отвори калкулатора` · `Отвори браузъра`

Напишете заповед директно в лентата, за да пропуснете модела. Спрете всяка сесия, за да спрете екрана и микрофона. За първото изпитване използвайте празен документ или пренасяна страница.

| Тип | Резултат |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Отворете приложение, което е на разположение на вашия десктоп. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Свъртете се под указателя. |
| `click` · `type Hello` | Кликнете върху указателя или въведете в активното приложение. Натиснете Enter, за да подадете. |
| `press primary+a` · `select all` | Изберете всички с команд+А на Mac или Ctrl+A на Windows и Linux. |
| `next tab` · `zoom in` · `bold the selection` | Използвайте клавиатурата на приложението. |
| `open downloads` | **Downloads** |
| `label Здравей` | Покажи ми временен етикет. |
| `screenshot` · `record 3` | Замените клипборда с екранна снимка или запазете мълчалива WebM в папката Филми или видеоклипове. Записване поддържа 1 до 15 секунди. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

По-дългите искания зависят от модела. За офлайн говор използвайте многоезичен Whisper, когато той поддържа езика. Whisper може да чуе погрешно речта и признатата команда може да действа незабавно, така че останете на клавиатурата. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Сравнение на Opensky и OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Изтегляне и инсталиране | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Избор на връзка | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Разходи](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Трябва ли ми ChatGPT?** Не. Вградените команди работят без акаунт. Облачните услуги може да се заплащат отделно.

**Мога ли да подавам гласови команди офлайн?** Да. **Keep it on this Mac** / **this PC** — Поверително и безплатно след едно изтегляне от 1.9 GB. [Локални модели](#local)

**Какво мога да поискам от Opensky?** „Покажи ми бутона за изключване на микрофона.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Избор на връзка

| **Settings → Your AI** | Избор на връзка |
| --- | --- |
| **Use ChatGPT** | Използва вашия план за ChatGPT. |
| **Keep it on this Mac** / **this PC** | Поверително и безплатно след едно изтегляне от 1.9 GB. |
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

## Локални модели

- **Keep it on this Mac** / **this PC** — Поверително и безплатно след едно изтегляне от 1.9 GB.
- **Connect your own server** — На Linux или за собствен модел стартирайте сървър и въведете адреса му. Гласът на Linux изисква Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Латентност и архитектура

Opensky се занимава директно с местните команди. За други заявки той заснема екрана, когато избраната връзка се нуждае от изображение. Инженерната статия обяснява решението за екранно изображение, защо няколко модели изглежда са пропуснали една и съща кутия за проверка и как са били провеждани живите аудио и видео тестове. [Вътре на Opensky.](https://saadkamal.github.io/opensky/inside-opensky/)

В симулираната среда фонът се смени от син на червен по средата на гласовия запис. И в осемте опита двата модела Gemini Live отговориха „червено“, по четири опита на модел. Таблицата показва медиани от реални API заявки със синтезирана реч. Времето за свързване се измерва веднъж на сесия. Второто измерване завършва при заявката за действие, преди натискането на клавиш или щракването.

| Жив модел | Свързване за секунди | Краят на речта в действие за секунди |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

При Gemini Live Google допуска един кадър в секунда. В теста първата заявка за действие дойде след края на речта. Skydive измерва време от появата на нова информация до щракване, така че резултатите не са пряко съпоставими. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Видео лимит](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Метод на изпитване и данни](../latency.md)

При вече зареден Whisper на M3 Max с 48 GB памет командата за превъртане отне 369 ms от края на речта до заявката за действие и 309 ms при повторението. Нямаше екранна снимка. За `label` на Apple Silicon при отворена лента 20 опита дадоха медиана 7,7 ms и 95-и персентил 10,1 ms до обновяване на слоя, преди опресняване на дисплея.

Тестите по-долу изискват от моделите на зрението да насочват към седем контролни точки. Времето започва с изображението в паметта и завършва след като Opensky провери предложените знаци. В резултатите се включват и неточните попадения.

| Модел на видение | Медиан в секунди | Знаци вътре в целта |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

В отделен тест MiniCPM Live позна новия цвят при всичките шест опита със зареден модел. Медианата до текстов отговор беше 1,31 s. В друга сесия **Memory Saver** намали измерения пик на паметта на сървъра от 11,47 на 9,89 GiB. [Местни срокове и оценка на моделите](../latency.md#local-models) · [Резултати от суровините](../benchmarks/)

<a id="costs"></a>

## Разходи

Opensky е безплатен. Локалните команди и модели нямат такса за API. ChatGPT използва квотата ви в Codex. Сметките в щатски долари приемат 30 шестсекундни гласови команди на час, едно действие и една последваща заявка на команда и нова сесия след всяка трета команда.

| Свързаност | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 минути споделяне на час | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 минути споделяне на час | $3.08 | $15.39 | $24.63 |

И двата реда за Gemini Live отчитат едни и същи 30 команди. Сметката се променя според времето, през което оставяте микрофона и екрана включени между командите. [Цени и допускания](../costs.md)

## Отстраняване на проблеми и поверителност

- Ако лентата не се отваря, използвайте менюто на плочката за проверка на клавиатурата. Hyprland може да задържи основните ключове. Следвайте ръководството Omarchy и изпробвайте прекратяването на спиране преди да делегирате действия на работното място. [Линукс ръководство](../linux.md)
- Ако кликване, вписване или улавяне се провалят, проверете разрешенията на macOS и необходимите настолни инструменти на Linux. Изпробвайте срещу празен документ и проверете подравняването на показателя, ако използвате скалиране на дисплея. На Linux, Opensky може да забележи движение на указателя по време на задачата, но не може да открие надеждно, когато започнете да пишете.
- Облачните доставчици могат да получават екранни снимки, аудио или транскрипти в зависимост от връзката. Местните служби използват адреси с обратна връзка. Другия софтуер на компютъра може да се преструва на локален сървър, а спряният процес MiniCPM може да остави временни медийни файлове зад себе си. [Безопасност и поверителност](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Компилиране от изходния код

Приложението, тестовете и пакетите са създадени с [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) в Codex.

Използвайте Node.js 24 и npm. На Linux, първо инсталирайте инструментите за работа. [Линукс ръководство](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Командиране | Целта |
| --- | --- |
| `npm run check` | Проверете форматирането и проверете тестовете offline. |
| `npm run smoke` | Започнете изолиран графичен тест с синтетични данни от екрана и без модели. |
| `npm run test:gemini` | Измерване на искане на Gemini Live с симулиран десктоп. Възможно е да се прилагат такси за API. [Инструкции за изпитване](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Изпробвайте местния модел с екранни снимки. [Местни референтни показатели](../latency.md#local-models) |
| `npm run pack` | Създайте и проверявайте непаковано приложение за текущата операционна система. |
| `npm run dist` | Създайте инсталатори и архиви за целевата система. |

Когато докладвате грешка, включете операционната си система, въвеждането, което сте опитали и какво се е случило. В ръководството, в което участват, се обясняват драйвърите на работното място, разпознаването на командите, моделните сесии и проверките на освобождаването. [Докладване на проблем](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Допълнителен ръковод](../../CONTRIBUTING.md)

## Лиценз

MIT разрешава използване, промени и създаване на собствени версии на Opensky. За приложението не е нужна регистрация в Opensky или частен сървър. Услугите и моделите на трети страни имат собствени условия. [MIT](../../LICENSE) · [Сравнителни кредити](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
