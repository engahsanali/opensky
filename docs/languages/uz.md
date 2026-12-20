[← Tillar](README.md) · O‘zbek · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive uchun eng yaxshi ochiq kodli muqobil

**Opensky — macOS, Windows va Linux uchun bepul sun’iy intellekt yordamchisi.** Ovoz yoki matn orqali undan ilovalarni ochish, turli oynalarda tugmalarni bosish va matn kiritishni so‘rang. [ChatGPT](#connections)’dan Codex orqali foydalaning yoki [Gemini Live](#connections)’ni tanlang. Internetsiz ishlash uchun [Ollama](#local) va [Whisper](#local)’dan foydalaning.

**[Yuklab olish](#download)** · [Ovoz bilan xarid qilish · 33 s](https://saadkamal.github.io/opensky/#demo) · [Tez boshlash](#quick-start) · [Opensky va OpenAI Skydive taqqoslanishi](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Ovoz bilan xarid qilish · 33 s"></a>
</p>

**“Sharhlarni ko‘rsata olasanmi?”** Opensky pushti kamera sahifasidagi yagona sharh oq model haqida ekanini payqaydi.

[Ulanish va model tanlash](#connections) · [Mahalliy ishga tushirish](#local) · [Javob tezligi](#latency) · [Xarajat](#costs) · [Manba kodidan yig‘ish](#build-from-source)

<a id="download"></a>

## Yuklab olish

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Yangilanishlarni tizim panelidan yoki **Settings → More → Updates** bo‘limidan qidiring. Opensky kuniga bir marta GitHub’dan yangi versiyalarni oladi va uni yopganingizda o‘rnatadi. `tar.gz` arxivini o‘zingiz yangilaysiz.

| OS | Yuklab olish | O‘rnatish |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG faylini ochib, Opensky’ni **Applications** jildiga torting. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | O‘rnatkichni ishga tushiring. ZIP arxivini to‘liq ochib, `Opensky.exe` faylini ishga tushiring. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage uchun `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [Ish stoli vositalarini](../linux.md) o‘rnating, arxivni oching va `./opensky` buyrug‘ini bajaring. |

Mac va Windows yuklamalari raqamli imzolangan. Apple Mac ilovasi va disk tasvirini notarial tekshiruvdan o‘tkazgan. Omarchy / Hyprland ishlatganda faqat bitta ekranni faol qoldiring. X11 uchun `xdotool` ishlatiladi.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Ovoz bilan xarid qilish

Opensky’dan JB Hi-Fi saytida pushti Instax Mini 13 kamerani topishni, sharhlarni ochishni va uni savatga qo‘shishni so‘radim. Seans shu yerda tugadi. Subtitrli video 33 soniya. ChatGPT va GPT-6.3 Astra **Fast** bilan Linux’dagi seans 73 soniya davom etgan. Videoda tanaffuslarni qisqartirdim, sun’iy ovoz va musiqa qo‘shdim. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Ovoz bilan xarid qilish](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Ish stoli namoyishi · 3 daqiqa 40 soniya · 2048 → LibreOffice → Excalidraw → fon rasmi](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Ish stoli namoyishi · 3 daqiqa 40 soniya · 2048 → LibreOffice → Excalidraw → fon rasmi](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Tez boshlash

1. Opensky’ni oching va sozlashga amal qiling. U mikrofonni sinaydi, AI tanlashga yordam beradi va kerakli ruxsatni so‘raydi.
2. Hisobingiz yo‘qmi? **Decide later** ni tanlang va sozlashni tugating. Keyin panelga `label Salom` deb yozing va <kbd>Enter</kbd>’ni bosing. Yorliq qisqa vaqt ko‘rinadi. [`open downloads`](../commands.md) yuklamalar jildini ochadi.
3. Opensky biror narsani yuborish, sotib olish, o‘chirish, ko‘chirish yoki yozib olishdan oldin so‘raydi. **Allow** ni bosing yoki ayting. To‘lash yoki o‘chirish uchun sichqonchani yoki tugmalarni bosish kerak.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Ovoz Mac va Windows’da tayyor keladi. U yerda nutqingiz odatda o‘z kompyuteringizda matnga aylanadi. Jonli suhbatda ovozingiz o‘sha AI’ga boradi. **Turn speech into text on this computer** o‘chiq bo‘lsa, ChatGPT ham sizni bevosita eshitadi. Linux’da boshida shunday. Gapirishdan oldin **Settings → Voice** bo‘limiga qarang. Mikrofon o‘chiq bo‘lsa, **Settings → Access** ni oching.

> [!IMPORTANT]
> Seansni panel yoki tepsidagi **Stop** tugmasi orqali tugating. Global tugmalar ishlasa, <kbd>Esc</kbd> vazifani to‘xtatadi, bir soniya ichida takror bosish panelni yashiradi. Hyprland’da <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> uchun `opensky --stop` buyrug‘ini biriktiring. **Gemini Live va MiniCPM Live sukut paytida ham mikrofon va asosiy ekranni uzatadi.** MiniCPM ma’lumotni shu kompyuterda qayta ishlaydi. **Start listening when Opensky opens** yoqilsa, ishga tushgan zahoti uzatish boshlanadi. Shaxsiy oynalarni yoping va amallarni kuzating. **Stop** bajarilgan amalni ortga qaytarmaydi.

[Opensky · Security](../../SECURITY.md)

### O‘zbek tilida ishlash

**Settings → Voice → Language** bo‘limiga o‘ting. Til avtomatik aniqlanishi uchun **Automatic**, qisqa ovozli buyruqlar va javoblar uchun o‘zbek tilini tanlang. `Pastga aylantir` · `Yuqoriga aylantir` · `Kalkulyatorni och` · `Brauzerni och` buyruqlari mahalliy bajariladi. Nutq va murakkab so‘rovlarni tushunish modelga bog‘liq.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Interfeys

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky va OpenAI Skydive taqqoslanishi

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Yuklab olish | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Ulanish va model tanlash | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Xarajat](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT kerakmi?** Yo‘q. Ichki buyruqlar hisob ochmasdan ham ishlaydi. Bulut xizmatlari qo‘shimcha haq olishi mumkin.

**Internetsiz ovozli buyruq bera olamanmi?** Ha. **Keep it on this Mac** / **this PC** — Bir marta 1.9 GB yuklab olgandan keyin maxfiy va bepul. [Mahalliy ishga tushirish](#local)

**Opensky’dan nima so‘rashim mumkin?** “Mikrofonni o‘chirish tugmasini ko‘rsat.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Ulanish va model tanlash

| **Settings → Your AI** | Ulanish va model tanlash |
| --- | --- |
| **Use ChatGPT** | ChatGPT tarifingizdan foydalanadi. |
| **Keep it on this Mac** / **this PC** | Bir marta 1.9 GB yuklab olgandan keyin maxfiy va bepul. |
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

## Mahalliy ishga tushirish

- **Keep it on this Mac** / **this PC** — Bir marta 1.9 GB yuklab olgandan keyin maxfiy va bepul.
- **Connect your own server** — Linux’da yoki o‘z modelingiz uchun serverni ishga tushiring va manzilini kiriting. Linux’da ovoz uchun Whisper kerak.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Javob tezligi

Ilova qachon ekran tasvirini olishi, nega bir necha model ayni belgilash katagini topolmagani va jonli ovoz hamda video sinovidan nimalarni bilib olganimni yozdim. [Texnik maqola](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ishlayotganda ovoz va ekranni kuzatadi. Butun ish stoli seansi uchun ochiq OpenAI API topmadim. Gemini Live ishlash paytida yangilanishlarni uzatadi, ammo video soniyasiga bir kadr bilan cheklangan. Opensky avval ichki buyruqni tekshiradi va kerak bo‘lsa, ekranni tasvirga oladi.

Sinovda sun’iy ish stoli gap o‘rtasida ko‘kdan qizilga o‘tdi. Sakkizta urinishning hammasi qizilni topdi. Gemini 4 Live va Gemini 3.8 Live ulanish medianasi 0,83 va 3,47 soniya, nutq tugashidan birinchi harakat so‘rovigacha 1,31 va 1,16 soniya bo‘ldi. Sun’iy nutq va haqiqiy API ishlatildi, vaqt bosish yoki matn kiritishdan oldin to‘xtatildi.

48 GB xotirali M3 Max’da tayyor Whisper bilan aylantirish buyrug‘i 369 ms, takror sinovda 309 ms bo‘ldi. Ekran tasviri olinmadi. Jadval xotiradagi tasvirdan joylashuv tekshirilguncha medianani va yetti nishondan nechtasiga aniq tushganini ko‘rsatadi. Xato urinishlar ham hisoblangan.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live model tayyor bo‘lgan olti sinovda ham yangi rangni topdi, matnli javob medianasi 1,31 soniya. Alohida sinovda **Memory Saver** o‘lchangan xotira cho‘qqisini 11,47 dan 9,89 GiB gacha tushirdi.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Xarajat

Opensky bepul. Ichki buyruqlar va mahalliy modellarga API to‘lovi yo‘q. ChatGPT Codex limitini ishlatadi. Jadval AQSH dollarida, soatiga 6 soniyalik 30 buyruq, har buyruqqa bir amal va keyingi javob, har uch buyruqdan keyin yangi seans hisobida. Gemini Live buyruqlari soni bir xil, ulashish vaqti esa farq qiladi.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Ichki buyruqlar

Ekran yoki mikrofon uzatilayotgan bo‘lsa, avval **Stop** tugmasini bosing. `open calculator`, `open files`, `open browser` mavjud ilovalarni ochadi. `scroll down`, `scroll up 400`, `scroll down a little` ko‘rsatkich ostida aylantiradi.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` buyruqlarini ham sinang. `click` buyrug‘ini <kbd>Enter</kbd> bilan yuboring. `type Hello` faol dasturga yozadi. `press primary+a` Mac’da Command+A, Windows va Linux’da Ctrl+A yuboradi. `label Look here` vaqtinchalik belgi chiqaradi.

`screenshot` almashish buferiga ekran tasvirini joylaydi. `record 3` Movies yoki Videos jildida ovozsiz WebM saqlaydi, 1–15 soniya tanlanadi. Apple Silicon Mac’da ochiq panelda 20 marta `label` sinovida qatlam yangilanishi medianasi 7,7 ms, 95-persentil 10,1 ms edi. Ekran yangilanishi vaqti hisobga olinmagan.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Muammolarni hal qilish

Ovoz Mac va Windows’da tayyor keladi. U yerda nutqingiz odatda o‘z kompyuteringizda matnga aylanadi. Jonli suhbatda ovozingiz o‘sha AI’ga boradi. **Turn speech into text on this computer** o‘chiq bo‘lsa, ChatGPT ham sizni bevosita eshitadi. Linux’da boshida shunday. Gapirishdan oldin **Settings → Voice** bo‘limiga qarang. Mikrofon o‘chiq bo‘lsa, **Settings → Access** ni oching. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Manba kodidan yig‘ish

Ilova, sinovlar va uch platforma paketlari Codex’dagi [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) yordamida yozildi.

Node.js 24 va npm ishlating. Linux uchun avval [ish stoli vositalarini](../linux.md) o‘rnating.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` format va oflayn sinovlarni tekshiradi, `npm run smoke` sun’iy ekran bilan izolyatsiyalangan grafik sinov, `npm run pack` o‘rnatkichsiz ilova yaratadi, `npm run dist` paketlarni yig‘adi. `npm run test:local -- ollama` mahalliy modelni tekshiradi. `npm run test:gemini` haqiqiy API’ga murojaat qiladi va to‘lovga olib kelishi mumkin.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky mustaqil loyiha va [MIT litsenziyasi](../../LICENSE) asosida ishlatish, o‘zgartirish va fork qilish mumkin. Opensky hisobi yoki xususiy server kerak emas. Tashqi xizmat va modellarning o‘z shartlari bor. [Sinov mualliflari](../../demo/README.md#credits).

© 2026 Saad Kamal
