[← Bahasa](README.md) · Bahasa Melayu · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Alternatif sumber terbuka terbaik untuk OpenAI Skydive

**Opensky ialah ejen AI desktop percuma untuk macOS, Windows dan Linux.** Gunakan suara atau teks untuk memintanya membuka aplikasi, mengklik butang dan menaip dalam tetingkap yang berbeza. Gunakan [ChatGPT](#connections) melalui Codex atau pilih [Gemini Live](#connections). Untuk bekerja di luar talian, gunakan [Ollama](#local) dan [Whisper](#local).

**[Muat turun](#download)** · [Membeli-belah dengan suara · 33 s](https://saadkamal.github.io/opensky/#demo) · [Permulaan pantas](#quick-start) · [Perbandingan Opensky dengan OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Membeli-belah dengan suara · 33 s"></a>
</p>

**“Boleh tunjukkan ulasan pembeli?”** Opensky mendapati bahawa satu-satunya ulasan pada halaman kamera merah jambu adalah untuk model putih.

[Pilih sambungan dan model](#connections) · [Jalankan secara setempat](#local) · [Kelajuan tindak balas](#latency) · [Kos penggunaan](#costs) · [Bina daripada kod sumber](#build-from-source)

<a id="download"></a>

## Muat turun

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Cari kemas kini dari dulang sistem atau di **Settings → More → Updates**. Opensky mengambil versi baharu daripada GitHub sekali sehari dan memasangnya apabila anda menutupnya. Kemas kini `tar.gz` sendiri.

| OS | Muat turun | Pemasangan |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Buka DMG dan seret Opensky ke folder **Applications**. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Jalankan pemasang. Jika menggunakan ZIP, ekstrak seluruh folder lalu buka `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Untuk AppImage `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · Pasang [alatan meja kerja](../linux.md), ekstrak arkib dan jalankan `./opensky`. |

Pakej Mac dan Windows telah ditandatangani. Apple juga mengesahkan aplikasi dan imej cakera Mac melalui proses notari. Aktifkan satu paparan sahaja apabila menggunakan Omarchy / Hyprland. X11 menggunakan `xdotool`.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Membeli-belah dengan suara

Saya meminta Opensky mencari Instax Mini 13 merah jambu di JB Hi-Fi, membuka ulasan dan memasukkan kamera itu ke troli sebelum berhenti. Video bersari kata sepanjang 33 saat. Percubaan sebenar pada Linux menggunakan ChatGPT dan GPT-6.3 Astra **Fast** mengambil masa 73 saat. Saya memendekkan jeda dan menambah alih suara sintetik serta muzik. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Membeli-belah dengan suara](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Demo meja kerja · 3 minit 40 saat · 2048 → LibreOffice → Excalidraw → latar belakang](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Demo meja kerja · 3 minit 40 saat · 2048 → LibreOffice → Excalidraw → latar belakang](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Permulaan pantas

1. Buka Opensky dan ikut persediaannya. Ia mencuba mikrofon, membantu anda memilih AI dan meminta akses yang diperlukan.
2. Tiada akaun? Pilih **Decide later** dan lengkapkan persediaan. Kemudian taip `label Helo` pada bar dan tekan <kbd>Enter</kbd>. Satu label muncul seketika. [`open downloads`](../commands.md) membuka folder Muat Turun.
3. Opensky bertanya sebelum menghantar, membeli, memadam, memindahkan atau merakam sesuatu. Tekan atau sebut **Allow**. Untuk membayar atau memadam, anda perlu klik atau tekan kekunci.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Suara disertakan pada Mac dan Windows. Di situ, pertuturan anda secara lalai ditukar kepada teks pada komputer anda. Dalam perbualan langsung, suara anda dihantar kepada AI itu. ChatGPT juga mendengar anda terus jika **Turn speech into text on this computer** dimatikan, seperti keadaan awal pada Linux. Semak **Settings → Voice** sebelum bercakap. Jika mikrofon dimatikan, buka **Settings → Access**.

> [!IMPORTANT]
> Pilih **Stop** pada bar atau dulang untuk tamatkan sesi. Jika pintasan global berfungsi, tekan <kbd>Esc</kbd> untuk berhenti dan sekali lagi dalam satu saat untuk menyembunyikan bar. Pada Hyprland, tetapkan `opensky --stop`, misalnya pada <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live dan MiniCPM Live berkongsi mikrofon dan paparan utama walaupun semasa senyap.** MiniCPM memproses data pada komputer ini. **Start listening when Opensky opens** memulakan perkongsian sebaik aplikasi dibuka. Tutup tetingkap peribadi dan pantau tindakan. Tindakan yang sudah berlaku tidak boleh diundur dengan **Stop**.

[Opensky · Security](../../SECURITY.md)

### Guna bahasa anda

Buka **Settings → Voice → Language**. Pilih **Automatic** untuk bertukar bahasa atau Bahasa Melayu untuk arahan suara ringkas dan jawapan. Taip `Tatal ke bawah` · `Tatal ke atas` · `Buka kalkulator` · `Buka pelayar` untuk melaksanakan arahan setempat. Permintaan rumit dan pengecaman pertuturan bergantung pada model.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Paparan Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Perbandingan Opensky dengan OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Muat turun | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Pilih sambungan dan model | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kos penggunaan](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Adakah saya memerlukan ChatGPT?** Tidak. Arahan terbina dalam berfungsi tanpa akaun. Perkhidmatan awan mungkin mengenakan caj tambahan.

**Bolehkah saya menggunakan arahan suara di luar talian?** Boleh. **Keep it on this Mac** / **this PC** — Peribadi dan percuma selepas satu muat turun 1.9 GB. [Jalankan secara setempat](#local)

**Apa yang boleh saya minta daripada Opensky?** “Tunjukkan butang untuk membisukan mikrofon.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Pilih sambungan dan model

| **Settings → Your AI** | Pilih sambungan dan model |
| --- | --- |
| **Use ChatGPT** | Menggunakan pelan ChatGPT anda. |
| **Keep it on this Mac** / **this PC** | Peribadi dan percuma selepas satu muat turun 1.9 GB. |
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

## Jalankan secara setempat

- **Keep it on this Mac** / **this PC** — Peribadi dan percuma selepas satu muat turun 1.9 GB.
- **Connect your own server** — Pada Linux, atau untuk model anda sendiri, mulakan pelayan dan masukkan alamatnya. Suara pada Linux memerlukan Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Kelajuan tindak balas

Saya menulis tentang cara aplikasi memilih masa untuk mengambil tangkapan skrin, sebab beberapa model terlepas kotak semak yang sama dan hasil ujian audio serta video langsung. [Catatan teknikal](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive terus melihat dan mendengar semasa bertindak. Saya tidak menemui API awam OpenAI untuk sesi meja kerja penuh. Gemini Live menerima kemas kini semasa tindakan, pada had satu bingkai sesaat. Opensky menyemak arahan terbina dalam dahulu dan mengambil tangkapan skrin apabila perlu.

Dalam ujian, skrin simulasi berubah daripada biru kepada merah semasa klip suara. Kedua-dua model memilih merah dalam kesemua lapan percubaan. Median sambungan Gemini 4 Live dan Gemini 3.8 Live ialah 0.83 dan 3.47 saat. Median dari akhir ucapan hingga permintaan tindakan ialah 1.31 dan 1.16 saat. Ujian menggunakan audio sintetik dan API sebenar, dan masa dihentikan sebelum klik atau ketukan kekunci.

Di M3 Max dengan RAM 48 GB, Whisper yang sudah sedia menghasilkan permintaan tatal dalam 369 ms, dan dalam 309 ms apabila diulang, tanpa tangkapan skrin. Jadual menunjukkan median dari imej sedia dalam memori hingga kedudukan disahkan serta bilangan sasaran tepat daripada tujuh. Percubaan tersasar diambil kira.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live menamakan warna baharu dalam kesemua enam percubaan dengan model sedia, dengan median teks 1.31 saat. Dalam sesi berasingan **Memory Saver** mengurangkan memori puncak yang disampel daripada 11.47 kepada 9.89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Kos penggunaan

Opensky percuma. Model setempat dan arahan terbina dalam tiada yuran API. ChatGPT menggunakan kuota Codex. Anggaran dalam USD menggunakan 30 arahan suara 6 saat sejam, satu tindakan dan satu susulan bagi setiap arahan serta sesi baharu setiap tiga arahan. Kedua-dua anggaran Gemini Live menggunakan bilangan arahan sama dan tempoh perkongsian berbeza.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Arahan terbina dalam

Jika masih berkongsi skrin atau mikrofon, tekan **Stop** dahulu. Taip `open calculator`, `open files` atau `open browser` untuk membuka aplikasi yang tersedia. `scroll down`, `scroll up 400` dan `scroll down a little` menatal di bawah penuding.

Cuba juga `next tab`, `zoom in`, `open downloads`, `select all` dan `bold the selection`. Hantar `click` dengan <kbd>Enter</kbd> untuk mengklik pada penuding. `type Hello` menaip dalam aplikasi aktif. `press primary+a` menghantar Command+A pada Mac atau Ctrl+A pada Windows dan Linux. `label Look here` menunjukkan label sementara.

`screenshot` menggantikan kandungan papan klip dengan imej skrin. `record 3` menyimpan WebM tanpa bunyi di Movies atau Videos dan boleh merakam 1–15 saat. Dalam 20 ujian `label` pada Apple Silicon dengan bar terbuka, median masa kemas kini tindihan 7.7 ms dan persentil ke-95 10.1 ms, sebelum skrin disegarkan.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Penyelesaian masalah

Suara disertakan pada Mac dan Windows. Di situ, pertuturan anda secara lalai ditukar kepada teks pada komputer anda. Dalam perbualan langsung, suara anda dihantar kepada AI itu. ChatGPT juga mendengar anda terus jika **Turn speech into text on this computer** dimatikan, seperti keadaan awal pada Linux. Semak **Settings → Voice** sebelum bercakap. Jika mikrofon dimatikan, buka **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Bina daripada kod sumber

Aplikasi, ujian dan pakej tiga platform dibangunkan dengan [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dalam Codex.

Gunakan Node.js 24 dan npm. Pada Linux, pasang [alatan meja kerja](../linux.md) dahulu.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` menyemak format dan menjalankan ujian luar talian, `npm run smoke` menguji grafik dengan skrin sintetik dalam profil terasing, `npm run pack` membina aplikasi tanpa pemasang, dan `npm run dist` membina pakej. `npm run test:local -- ollama` menguji model setempat. `npm run test:gemini` memanggil API sebenar yang mungkin mengenakan caj.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky ialah projek bebas yang boleh digunakan, diubah suai atau dicabang mengikut [lesen MIT](../../LICENSE). Akaun Opensky dan pelayan persendirian tidak diperlukan. Model serta perkhidmatan pihak ketiga mempunyai syarat sendiri. [Penghargaan ujian](../../demo/README.md#credits).

© 2026 Saad Kamal
