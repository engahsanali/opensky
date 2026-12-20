[← Dillər](README.md) · Azərbaycanca · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive üçün ən yaxşı açıq mənbəli alternativ

**Opensky macOS, Windows və Linux üçün pulsuz süni intellekt köməkçisidir.** Səsli və ya yazılı əmrlə tətbiqləri açdırın, müxtəlif pəncərələrdə klikləyin və mətn daxil edin. Codex vasitəsilə [ChatGPT](#connections)-dən və ya [Gemini Live](#connections)-dan istifadə edin. İnternetsiz işləmək üçün [Ollama](#local) və [Whisper](#local)-i seçin.

**[Yükləmə](#download)** · [Səslə alış-veriş · 33 s](https://saadkamal.github.io/opensky/#demo) · [İlk quraşdırma](#quick-start) · [Opensky və OpenAI Skydive müqayisəsi](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Səslə alış-veriş · 33 s"></a>
</p>

**“Rəyləri göstərə bilərsən?”** Opensky çəhrayı kameranın səhifəsindəki yeganə rəyin ağ modelə aid olduğunu göstərir.

[Yerli əmrlər](#commands) · [Bağlantı seçimi](#connections) · [Yerli modellər](#local) · [Cavab sürəti](#latency) · [Xərclər](#costs) · [Mənbə kodundan yığma](#build-from-source)

<a id="download"></a>

## Yükləmə

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Əməliyyat sistemi | Yükləmə | Quraşdırma |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG-ni açın və Opensky-ni **Applications** qovluğuna sürükləyin. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | `Setup.exe` faylını başladın. ZIP üçün bütün qovluğu çıxarın və `Opensky.exe` faylını açın. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | [Masaüstü alətlərini](../linux.md) quraşdırın, arxivi çıxarın və `./opensky` əmrini icra edin. AppImage-i işə salmaq üçün (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Mac və Windows paketləri imzalanıb. Apple Mac tətbiqini və disk təsvirini notarial qaydada təsdiqləyib. X11 üçün `xdotool` lazımdır. Omarchy-də paneli üzən pəncərə kimi açmaq və qısayollar təyin etmək üçün Hyprland təlimatına baxın. Hyprland-da yalnız bir ekranı aktiv saxlayın.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Yeniləmələri sistem panelində və ya **Settings → More → Updates** bölməsində axtarın. Opensky yeni versiyaları gündə bir dəfə GitHub-dan yükləyir və siz onu bağlayanda quraşdırır. `tar.gz` arxivini özünüz yeniləyin.

<a id="quick-start"></a>

## İlk quraşdırma

1. Opensky-ni açın və quraşdırmanı izləyin. Mikrofonunuzu yoxlayır, süni intellekt seçməyə kömək edir və lazım olan icazələri istəyir.
2. Hesabınız yoxdur? **Decide later** seçin və quraşdırmanı bitirin. Sonra paneldə `label Salam` yazın və <kbd>Enter</kbd> basın. Qısa müddətə etiket görünür. [`open downloads`](../commands.md) Endirmələr qovluğunu açır.
3. Opensky nəyisə göndərməzdən, almazdan, silməzdən, köçürməzdən və ya yazmazdan əvvəl soruşur. **Allow** basın və ya deyin. Ödəmək və ya silmək üçün klikləyin və ya düymələri basın.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Səs Mac və Windows-a daxildir. Orada danışığınız standart olaraq kompüterinizdə mətnə çevrilir. Canlı söhbətdə səsiniz həmin süni intellektə gedir. **Turn speech into text on this computer** söndürülübsə, ChatGPT də sizi birbaşa eşidir. Linux-da əvvəlcə belədir. Danışmazdan əvvəl **Settings → Voice** bölməsinə baxın. Mikrofon söndürülübsə, **Settings → Access** açın.

### Öz dilinizdə istifadə

**Settings → Voice → Language** bölməsini açın. Dillər arasında keçmək üçün **Automatic**, qısa əmrlər və cavablar üçün Azərbaycan dilini seçin. `Aşağı sürüşdür` yerli sürüşdürmə əmridir. Daha mürəkkəb suallar üçün dili anlayan model tələb olunur.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Yerli əmrlər

| Əmr | Nəticə |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Mövcud tətbiqi açır. |
| `scroll down` · `scroll up 400` | Göstəricinin altındakı hissəni sürüşdürür. |
| `click` | Göstəricinin olduğu nöqtəyə klikləyir. Enter ilə göndərin. |
| `type Hello` | Aktiv tətbiqdə “Hello” yazır. |
| `press primary+a` | Mac-də Command+A, Windows və Linux-da Ctrl+A göndərir. |
| `label Salam` · `label Look here` | Müvəqqəti yazı göstərir. |
| `screenshot` | Mübadilə buferini ekran görüntüsü ilə əvəz edir. |
| `record 3` | Movies və ya Videos qovluğuna səssiz WebM yazır. 1–15 saniyə seçin. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Aktiv paylaşımı bağlamaq üçün paneldə və ya sistem sahəsində **Stop** basın. Qlobal qısayol işləyirsə, <kbd>Esc</kbd> işi dayandırır və bir saniyə içində ikinci basma paneli gizlədir. Hyprland-da [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) təyin edin və ya `opensky --stop` icra edin. Artıq icra edilmiş klik və yazılar geri alınmır.

## Səslə alış-veriş

Nümayişdə Opensky JB Hi-Fi-də çəhrayı Instax Mini 13 tapır, rəyləri açır və kamera istək üzrə səbətə əlavə olunur. Linux-da GPT-6.3 Astra və **Fast** rejimi ilə sınaq 73 saniyə çəkib. Videoda fasilələr qısaldılıb, səsləndirmə və musiqi əlavə edilib.

[![Səslə alış-veriş · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Səslə alış-veriş · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → yeni iş masası fonu](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → yeni iş masası fonu**](https://saadkamal.github.io/opensky/#stargazing)

### Opensky pəncərələri

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky və OpenAI Skydive müqayisəsi

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Yükləmə | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Bağlantı seçimi | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Xərclər](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT lazımdırmı?** Xeyr. Daxili əmrlər hesab olmadan işləyir. Bulud xidmətləri ödənişli ola bilər.

**İnternetsiz səsli əmrlər verə bilərəmmi?** Bəli. **Keep it on this Mac** / **this PC** — Bir dəfəlik 1.9 GB yükləmədən sonra məxfi və pulsuzdur. [Yerli modellər](#local)

**Opensky-dən nə istəyə bilərəm?** “Mikrofonu söndürən düyməni göstər.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Bağlantı seçimi

| **Settings → Your AI** | Bağlantı seçimi |
| --- | --- |
| **Use ChatGPT** | ChatGPT planınızdan istifadə edir. |
| **Keep it on this Mac** / **this PC** | Bir dəfəlik 1.9 GB yükləmədən sonra məxfi və pulsuzdur. |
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

## Yerli modellər

- **Keep it on this Mac** / **this PC** — Bir dəfəlik 1.9 GB yükləmədən sonra məxfi və pulsuzdur.
- **Connect your own server** — Linux-da və ya öz modeliniz üçün server başladın və ünvanını daxil edin. Linux-da səs üçün Whisper lazımdır.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Məxfilik

Gemini Live və MiniCPM Live siz susanda belə mikrofonu və əsas ekranı paylaşır. MiniCPM yerli işləyir və qəfil dayanarsa müvəqqəti media faylları qala bilər. **Start listening when Opensky opens** tətbiqi açan kimi paylaşımı başladır. Məxfi pəncərələri bağlayın, modelin hər addımını izləyin. Model hədəfi səhv seçə və səhifədəki mətni təlimat saya bilər. Yerli bağlantılar avtomatik olaraq buluda keçmir. Ekran şəkli mübadilə buferini əvəz edir.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Cavab sürəti

Sınaq masaüstündə səs yazısının ortasında fon göydən qırmızıya dəyişdirildi. Səkkiz cavabın hamısı qırmızı oldu. Bağlantı və danışıq sonundan ilk fəaliyyət tələbinə qədər median Google Gemini 4 Live üçün 0.83 və 1.31 s, OpenRouter Gemini 3.8 Live üçün 3.47 və 1.16 s idi. Klikin özü hesablanmadı. Gemini Live [saniyədə bir kadr](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ötürür. [Skydive](https://learn.chatgpt.com/docs/features/skydive) işləyərkən ekranı izləyir. OpenAI sınağı yeni məlumatı görməkdən klikə qədər ölçür.

48 GB yaddaşlı M3 Max-də hazır Whisper ilə sürüşdürmə son səsdən başlayaraq 369 ms, təkrarda 309 ms çəkdi. Bu əmrlər üçün görüntü çəkilmədi. Açıq paneldə 20 `label` sınağında median 7.7 ms idi. Cədvəl hər görüntü modelinin yaddaşdakı şəkildən işarənin yoxlanmasına qədər yeddi sınağını göstərir. MiniCPM altı sınağın hamısında yeni rəngi tanıdı, mətn cavabının medianı 1.31 s oldu. Ayrı sınaqda Memory Saver yaddaş pikini 11.47-dən 9.89 GiB-yə endirdi.

| Görüntü modeli | Median vaxt | Hədəfə düşən işarələr |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Xərclər

Opensky pulsuzdur, yerli model və əmrlərdə API xərci yoxdur. ChatGPT Codex limitini istifadə edir. USD hesabı saatda altı saniyəlik 30 əmrə, hər əmrdə bir hərəkət və davam cavabına, hər üç əmrdə yeni sessiyaya əsaslanır. Gemini Live sətirlərində əmr sayı eynidir, paylaşım vaxtı fərqlidir.

| Bağlantı | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Nasazlıqlar

Səs Mac və Windows-a daxildir. Orada danışığınız standart olaraq kompüterinizdə mətnə çevrilir. Canlı söhbətdə səsiniz həmin süni intellektə gedir. **Turn speech into text on this computer** söndürülübsə, ChatGPT də sizi birbaşa eşidir. Linux-da əvvəlcə belədir. Danışmazdan əvvəl **Settings → Voice** bölməsinə baxın. Mikrofon söndürülübsə, **Settings → Access** açın. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Mənbə kodundan yığma

Tətbiq, testlər və paketlər Codex-də [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ilə hazırlanıb.

Node.js 24 və npm lazımdır. Linux-da əvvəlcə [masaüstü alətlərini](../linux.md) quraşdırın.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Format və oflayn test üçün `npm run check`, qrafik sınaq üçün `npm run smoke`, yerli model üçün `npm run test:local -- ollama` istifadə edin. `npm run pack` və `npm run dist -- --publish never` paketlər yaradır. `npm run test:gemini` API xərci yarada bilər.

## Töhfə və lisenziya

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky müstəqil MIT layihəsidir. İstifadə edə, dəyişdirə və öz nüsxənizi yarada bilərsiniz. Opensky hesabı və ya özəl server tələb olunmur. Üçüncü tərəf modelləri və xidmətləri ayrıca şərtlərə tabedir. Müəllif hüquqları 2026 Saad Kamal və Opensky iştirakçılarına məxsusdur.
