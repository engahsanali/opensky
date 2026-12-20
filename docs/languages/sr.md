[← Језици](README.md) · српски · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Најбоља алтернатива отвореног кода за OpenAI Skydive

**Opensky је бесплатан помоћник заснован на вештачкој интелигенцији за macOS, Windows и Linux.** Реци му или напиши које апликације да отвори, где да кликне и шта да упише у различите прозоре. Користи [ChatGPT](#connections) преко Codex-а или изабери [Gemini Live](#connections). За рад без интернета користи [Ollama](#local) и [Whisper](#local).

**[Преузимање и инсталација](#download)** · [Демонстрација · 33 s](https://saadkamal.github.io/opensky/#demo) · [Прво покретање](#quick-start) · [Поређење апликација Opensky и OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Демонстрација · 33 s"></a>
</p>

**„Можеш ли да ми покажеш рецензије?“** Opensky примећује да се једина рецензија на страници ружичастог фотоапарата односи на бели модел.

[Избор везе](#connections) · [Локални модели](#local) · [Кашњење и архитектура](#latency) · [Трошкови](#costs) · [Компајлирање из изворног кода](#build-from-source)

<a id="download"></a>

## Преузимање и инсталација

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Компајлирање из изворног кода](#build-from-source)

| Платформа | Преузмите | Инсталација |
| --- | --- | --- |
| macOS · Apple Silicon | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | На Mac рачунару превуци Opensky из DMG датотеке у фасциклу **Applications**. |
| Windows · x64 | [Setup.exe](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | На Windows-у покрени `Setup.exe`. За преносиви ZIP, извадите целу фасцину и покренуте `Opensky.exe`. |
| Linux · x64 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | **AppImage** — `chmod +x Opensky-0.9.7-linux-x64.AppImage` → `./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** — На Linux-у инсталирај потребне алате, распакуј архиву и покрени `./opensky`. [Линукс водич](../linux.md) |

Ажурирања потражите у системској палети или у **Settings → More → Updates**. Opensky једном дневно преузима нове верзије са GitHub-а и инсталира их кад га затворите. Архиву `tar.gz` ажурирате сами.

Датотеке за macOS и Windows имају дигитални потпис. Apple је проверио апликацију за Mac и слику диска путем своје услуге нотаризације. За X11 инсталирај `xdotool`. У систему Omarchy са Hyprland-ом остави активан само један екран. [Omarchy / Hyprland](../linux.md)

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Демонстрација

[![Opensky купује гласним путем на Линуксу](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

На демонстрацији Opensky проналази розе Instax Mini 13 у продавници JB Hi-Fi, отвара рецензију и на захтев додаје фотоапарат у корпу. Снимак је настао на Linux-у користећи ChatGPT и GPT-6.3 Astra у режиму Fast. Извршавање је трајало 73 секунде. У снимку од 33 секунде скраћене су паузе и додати су синтетички глас и музика. [Погледај са титловима](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Друга демонстрација · 3:40 · 2048 → LibreOffice → Excalidraw → позадина](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Друга демонстрација · 3:40 · 2048 → LibreOffice → Excalidraw → позадина](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Прво покретање

1. Отворите Opensky и пратите подешавање. Испробаће микрофон, помоћи вам да изаберете AI и затражити потребан приступ.
2. Немате налог? Изаберите **Decide later** и довршите подешавање. Затим у траку укуцајте `label Здраво` и притисните <kbd>Enter</kbd>. Накратко се појави ознака. [`open downloads`](../commands.md) отвара фасциклу са преузимањима.
3. Opensky пита пре него што нешто пошаље, купи, обрише, премести или сними. Притисните или реците **Allow**. За плаћање или брисање морате да кликнете или притиснете тастере.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Глас је укључен на Mac-у и Windows-у. Тамо се говор подразумевано претвара у текст на вашем рачунару. У разговору уживо ваш глас иде тој AI. И ChatGPT вас чује директно ако је **Turn speech into text on this computer** искључено, као што је у почетку на Linux-у. Пре него што проговорите, погледајте **Settings → Voice**. Ако је микрофон искључен, отворите **Settings → Access**.

> [!IMPORTANT]
> **Stop** — Заврши сесију на траци или у менију на системској траци. Gemini Live и MiniCPM Live деле звук микрофона и слику главног екрана чак и док ћутиш. MiniCPM обрађује пренос локално. **Start listening when Opensky opens** — Уз ову поставку дељење почиње чим отвориш Opensky. Затвори прозоре с приватним садржајем и прати радње. [Конфиденциалност и потоци података](../../SECURITY.md)

<kbd>Esc</kbd> — Током задатка притисни једном за заустављање и још једном у року од једне секунде да сакријеш траку. За Omarchy користи правила за плутајући прозор и пречице из водича. <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>O</kbd> / <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> · `opensky --stop` · [Hyprland](../../packaging/omarchy/opensky.lua)

### Језик и локалне команде

**Settings → Voice → Language** — Изаберите свој језик за кратке гласне команде и одговоре, или користите аутоматски детектор за мењање језика. **Automatic** · [Компајлирање из изворног кода](#build-from-source) · [Избор језика](../screenshots/settings-voice.png)

Унеси ове примере у траку да их извршиш без модела. `Помери се надоле` · `Помери се нагоре` · `Отвори калкулатор` · `Отвори прегледач`

Упишите команду директно у бар да бисте пропустили модел. Престани са било којим живом сесијом да завршиш емисије екрана и микрофана. За први тест користите празну документацију или преварујућу страницу.

| Тип | Резултат |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Отвори апликацију доступну на рачунарском рачунару. |
| `scroll down` · `scroll up 400` · `scroll down a little` | Прокрути испод указателя. |
| `click` · `type Hello` | Кликните на показивач или внесете у активну апликацију. Натисни Enter да бисте послали. |
| `press primary+a` · `select all` | Изаберите све са командом+А на Маку или КТРЛ+А на Виндовсу и Линуксу. |
| `next tab` · `zoom in` · `bold the selection` | Користите скорце клавиатуре апликације. |
| `open downloads` | **Downloads** |
| `label Здраво` | Покажите привремену ознаку. |
| `screenshot` · `record 3` | Замените клипборд са снимком екрана, или спасите тихо ВебМ у папку Филм или видео. Запис подржава 1 до 15 секунди. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Дужи захтеви зависе од модела. За офлајн говор користите вишејезични Виспер када подржава језик. Шепње може погрешно чути говор и препозната команда може одмах да делује, тако да останете на клавиатури. [Whisper](../benchmarks/whisper.md)

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Поређење апликација Opensky и OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Преузимање и инсталација | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Избор везе | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Трошкови](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Да ли ми треба ChatGPT?** Не. Уграђене команде раде без налога. Услуге у облаку могу се додатно наплаћивати.

**Могу ли да користим гласовне команде без интернета?** Да. **Keep it on this Mac** / **this PC** — Приватно и бесплатно после једног преузимања од 1.9 GB. [Локални модели](#local)

**Шта могу да затражим од апликације Opensky?** „Покажи ми дугме за искључивање микрофона.“

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Избор везе

| **Settings → Your AI** | Избор везе |
| --- | --- |
| **Use ChatGPT** | Користи вашу ChatGPT претплату. |
| **Keep it on this Mac** / **this PC** | Приватно и бесплатно после једног преузимања од 1.9 GB. |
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

- **Keep it on this Mac** / **this PC** — Приватно и бесплатно после једног преузимања од 1.9 GB.
- **Connect your own server** — На Linux-у или за сопствени модел покрените сервер и унесите његову адресу. Глас на Linux-у захтева Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Кашњење и архитектура

Opensky директно управља локалним командама. За друге захтеве он снима екран када је изабраним повезивањем потребна слика. Инжењерски чланак објашњава одлуку о скриншоту, зашто је неколико модела изгледало да недостаје иста кутија за проверење и како су се радили живо аудио и видео тестови. [У Опенскију](https://saadkamal.github.io/opensky/inside-opensky/)

На симулираној радној површини позадина је прешла из плаве у црвену на половини гласовног снимка. Gemini Live је одговорио „црвена” у свих осам покушаја, четири по моделу. Вредности су медијане стварних API позива са синтетичким говором. Веза се успоставља једном по сесији. Друго време се мери од краја говора до првог захтева за радњу, пре клика или притиска тастера.

| Жив модел | Спрема у секунди | Крај речи у акцију за секунди |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 | **1.31** |
| Gemini 3.8 Live · OpenRouter | 3.47 | **1.16** |

Google ограничава видео Gemini Live на једну сличицу у секунди. У тесту је први захтев за радњу стигао по завршетку говора. Skydive мери време од приказа нове информације до клика, па резултати нису непосредно упоредиви. [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Лимит видеа](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Метод тестирања и подаци](../latency.md)

Са већ учитаним Whisper-ом на M3 Max-у са 48 GB меморије, од краја говора до захтева за померање прошло је 369 ms, а у поновљеном покушају 309 ms. Снимци екрана нису коришћени. У 20 покушаја са `label` на Apple Silicon-у и отвореном траком медијана је била 7,7 ms, а 95. перцентил 10,1 ms до освежавања слоја, пре освежавања екрана.

Следећи тестови су захтевали од модела видјења да указују на седам контрола. Време почиње са сликом у меморији и завршава се након што Opensky провери предложен знак. У резултате улазе и неуспешни покушаји.

| Модел видјења | Медијан у секундама | Знаци унутар циљева |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | **1.14** | 7/7 |
| Gemma 3 4B · Ollama | 1.58 | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 | 7/7 |

У другом тесту MiniCPM Live је препознао нову боју у свих шест покушаја са учитаним моделом. Медијана до текстуалног одговора била је 1,31 s. У одвојеној сесији **Memory Saver** је смањио највећу измерену потрошњу меморије сервера са 11,47 на 9,89 GiB. [Локални часови и резултат модела](../latency.md#local-models) · [Рави резултати](../benchmarks/)

<a id="costs"></a>

## Трошкови

Opensky је бесплатан. Уграђене команде и локални модели немају API трошкове. ChatGPT користи квоту за Codex. Процене у америчким доларима полазе од 30 гласовних команди од шест секунди на сат, једне радње и накнадног захтева по команди и нове сесије након сваке три команде.

| Спрема | 1 h | 5 h | 8 h |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 минута дељења на сат | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 минута дељења на сат | $3.08 | $15.39 | $24.63 |

Оба реда за Gemini Live рачунају истих 30 команди. Цена зависи од тога колико дуго између команди оставиш укључено дељење микрофона и екрана. [Цене и претпоставке](../costs.md)

## Решавање проблема и приватност

- Ако се лента не отвара, користите мени на талину да бисте проверили прескок клавиатуре. Хиперланд може прихватити дефолтне кључеве. Следите Omarchy водич и тестирајте прекид за заустављање пре делегације десктоп акција. [Линукс водич](../linux.md)
- Ако не успете да кликнете, да пишете или да улазите, проверите дозволе на макосу и потребним настолним алатима на Линуксу. Проба против празног документа и проверите упоређивање указателя ако користите скалирање дисплеја. На Линуксу, Opensky може приметити покрет указника током задатка, али не може поуздано открити када почнете да пишете.
- Доставници облака могу добити снимке екрана, аудио или транскрипте, у зависности од везе. Локалне службе користе адресе за повратак. Други софтвер на рачунару може се претставити локалним сервером, а заустављен процес МиниЦПМ може оставити привремени медијски датотеке иза себе. [Безбедност и приватност](../../SECURITY.md)

<a name="build-from-source"></a>

<a id="build-from-source"></a>

## Компајлирање из изворног кода

Апликација, тестови и пакети направљени су уз [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) у Codex-у.

Користите Node.js 24 и npm. На Линуксу, прво инсталирајте рачунске алате. [Линукс водич](../linux.md)

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Команда | Циљ |
| --- | --- |
| `npm run check` | Проверите форматирање и покренуте офлајн тестове. |
| `npm run smoke` | Покушајте изолован графички тест са синтетичним екраном података и без модела позива. |
| `npm run test:gemini` | Измери захтев за Живот Близаца са симулисаним радним стопом. Могу се примене трошкове за API-а. [Упутства за тестирање](../latency.md#run-it-yourself) |
| `npm run test:local -- ollama` | Пробајте локални модел против скриншота узорка. [Локални референтни показатели](../latency.md#local-models) |
| `npm run pack` | Изградите и прегледајте непаковану апликацију за тренутни оперативни систем. |
| `npm run dist` | Изградите инсталатере и архиве за циљни систем. |

Када пријавите грешку, укључите свој оперативни систем, улаз који сте покушали и шта се догодило. У водич који доприноси објашњава драйвере за десктоп, препознавање команда, сесије модели и провере пуштања. [Извести проблем](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [Улогајући водич](../../CONTRIBUTING.md)

## Лиценца

MIT лиценца дозвољава коришћење, измену и израду сопствених верзија Opensky-ја. Нису потребни налог за Opensky ни приватни сервер. Услуге и модели трећих страна имају сопствене услове. [MIT](../../LICENSE) · [Промерни кредити](../../demo/README.md#credits)

Copyright 2026 Saad Kamal and Opensky contributors.
