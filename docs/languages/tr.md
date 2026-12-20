[← Diller](README.md) · Türkçe · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive’a en iyi açık kaynaklı alternatif

**Opensky, macOS, Windows ve Linux için ücretsiz bir yapay zekâ asistanıdır.** Hangi uygulamaları açacağını, nereye tıklayacağını ve farklı pencerelere ne yazacağını sesle veya metinle belirtin. [ChatGPT](#connections)’yi Codex üzerinden kullanın ya da [Gemini Live](#connections)’ı seçin. [Ollama](#local) ve [Whisper](#local) ile çevrimdışı çalışabilirsiniz.

**[İndirme](#download)** · [Sesle alışveriş · 33 s](https://saadkamal.github.io/opensky/#demo) · [İlk kurulum](#quick-start) · [Opensky ve OpenAI Skydive karşılaştırması](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Sesle alışveriş · 33 s"></a>
</p>

**“Yorumları gösterebilir misin?”** Opensky, pembe fotoğraf makinesinin sayfasındaki tek yorumun beyaz modelle ilgili olduğunu fark ediyor.

[Yerel komutlar](#commands) · [Bağlantı ve model seçimi](#connections) · [Yerel modelleri çalıştırma](#local) · [Yanıt süresi](#latency) · [Ücretler](#costs) · [Kaynak koddan derleme](#build-from-source)

<a id="download"></a>

## İndirme

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| İşletim sistemi | İndirme | Kurulum |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG dosyasını açıp Opensky’ı **Applications** klasörüne sürükleyin. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | `Setup.exe` dosyasını çalıştırın. ZIP kullanırsanız klasörün tamamını çıkarıp `Opensky.exe` dosyasını açın. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | [Gerekli masaüstü araçlarını](../linux.md) kurun. Arşivi açıp `./opensky` komutunu çalıştırın. AppImage’ı çalıştırmak için (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Mac ve Windows paketleri imzalıdır. Mac uygulaması ve disk görüntüsü Apple tarafından noter onayından geçirilmiştir. X11’de `xdotool` kullanılır. Omarchy’de paneli yüzer yapmak ve kısayol atamak için Hyprland kılavuzunu izleyin. Hyprland kullanırken yalnızca bir ekranı etkin bırakın.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Güncellemeleri sistem tepsisinden veya **Settings → More → Updates** bölümünden arayın. Opensky günde bir kez GitHub’dan yeni sürümleri alır ve siz kapattığınızda yükler. `tar.gz` arşivini kendiniz güncellersiniz.

<a id="quick-start"></a>

## İlk kurulum

1. Opensky’yi açın ve kurulumu izleyin. Mikrofonunuzu dener, yapay zekâ seçmenize yardım eder ve gereken erişimi ister.
2. Hesabınız yok mu? **Decide later** seçeneğini seçin ve kurulumu bitirin. Sonra çubuğa `label Merhaba` yazıp <kbd>Enter</kbd>’a basın. Kısa süre bir etiket görünür. [`open downloads`](../commands.md) İndirilenler klasörünü açar.
3. Opensky bir şeyi göndermeden, satın almadan, silmeden, taşımadan veya kaydetmeden önce sorar. **Allow** düğmesine basın ya da söyleyin. Ödeme ve silme için tıklamanız veya tuşlara basmanız gerekir.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Ses özelliği Mac ve Windows’ta hazır gelir. Orada söyledikleriniz varsayılan olarak bilgisayarınızda metne dönüşür. Canlı konuşmada sesiniz o yapay zekâya gider. **Turn speech into text on this computer** kapalıysa ChatGPT de sizi doğrudan duyar. Linux’ta başlangıçta böyledir. Konuşmadan önce **Settings → Voice** bölümüne bakın. Mikrofon kapalıysa **Settings → Access** bölümünü açın.

### Kendi dilinizde kullanın

**Settings → Voice → Language** bölümünü açın. Birden fazla dil arasında geçiş için **Automatic** seçeneğini kullanın, kısa sesli komut ve yanıtlar için Türkçeyi seçin. `Aşağı kaydır` komutu model kullanmadan sayfayı kaydırır. Daha karmaşık istekler için Türkçeyi anlayan bir model seçin.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Yerel komutlar

| Komut | Sonuç |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Mevcut bir uygulamayı açar. |
| `scroll down` · `scroll up 400` | İşaretçinin altındaki alanı kaydırır. |
| `click` | İşaretçinin konumuna tıklar. Enter ile gönderin. |
| `type Hello` | Etkin uygulamaya “Hello” yazar. |
| `press primary+a` | Mac’te Command+A, Windows ve Linux’ta Ctrl+A gönderir. |
| `label Merhaba` · `label Look here` | Ekranda geçici bir etiket gösterir. |
| `screenshot` | Ekran görüntüsü panonun içeriğinin yerine geçer. |
| `record 3` | Movies veya Videos klasörüne sessiz WebM kaydeder. 1–15 saniye seçin. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Yerel komutları yazmadan önce etkin akışı kapatmak için çubuktan veya sistem tepsisinden **Stop** seçin. Genel kısayollar çalışıyorsa <kbd>Esc</kbd> görevi durdurur, bir saniye içinde ikinci kez basmak çubuğu gizler. Hyprland’da [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) kısayolunu tanımlayın veya `opensky --stop` çalıştırın. Gönderilmiş tuş vuruşları ve tıklamalar geri alınmaz.

## Sesle alışveriş

Videoda Opensky, JB Hi‑Fi’de pembe bir Instax Mini 13 buluyor, incelemeleri açıyor ve istek üzerine kamerayı sepete ekliyor. Linux’ta GPT-6.3 Astra ve **Fast** modu ile gerçek işlem 73 saniye sürdü. Videodan beklemeler çıkarıldı, seslendirme ve müzik eklendi.

[![Sesle alışveriş · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Sesle alışveriş · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → yeni bir masaüstü duvar kâğıdı](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → yeni bir masaüstü duvar kâğıdı**](https://saadkamal.github.io/opensky/#stargazing)

### Opensky ekranları

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky ve OpenAI Skydive karşılaştırması

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| İndirme | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Bağlantı ve model seçimi | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ücretler](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT gerekli mi?** Hayır. Yerleşik komutlar hesap olmadan çalışır. Bulut hizmetleri ek ücret alabilir.

**İnternet olmadan sesli komut verebilir miyim?** Evet. **Keep it on this Mac** / **this PC** — Tek bir 1.9 GB indirmeden sonra özel ve ücretsiz. [Yerel modelleri çalıştırma](#local)

**Opensky’den ne isteyebilirim?** “Mikrofonu sessize alma düğmesini göster.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Bağlantı ve model seçimi

| **Settings → Your AI** | Bağlantı ve model seçimi |
| --- | --- |
| **Use ChatGPT** | ChatGPT planınızı kullanır. |
| **Keep it on this Mac** / **this PC** | Tek bir 1.9 GB indirmeden sonra özel ve ücretsiz. |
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

## Yerel modelleri çalıştırma

- **Keep it on this Mac** / **this PC** — Tek bir 1.9 GB indirmeden sonra özel ve ücretsiz.
- **Connect your own server** — Linux’ta veya kendi modeliniz için bir sunucu başlatıp adresini girin. Linux’ta ses için Whisper gerekir.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Gizlilik ve denetim

Gemini Live ve MiniCPM Live sessizlikte de mikrofonu ve birincil ekranı paylaşır. MiniCPM veriyi yerelde işler ve beklenmeyen kapanışta geçici medya dosyaları bırakabilir. **Start listening when Opensky opens** etkinse paylaşım uygulama açılır açılmaz başlar. Özel pencereleri kapatın ve eylemleri izleyin. Bir model yanlış pencereyi seçebilir veya sayfa içeriğini talimat sanabilir. Güvendiğiniz yerel sunucuları kullanın. Yerel bağlantılar kendiliğinden buluta geçmez. Panonun içeriği ekran görüntüsüyle değiştirilir. Kayıtları sisteminizdeki yedekleme ve eşitleme araçları kopyalayabilir.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Yanıt süresi

Benzetilmiş masaüstü testinde konuşma sırasında arka plan maviden kırmızıya değişti ve sekiz denemenin tamamında yanıt kırmızı oldu. Gemini 4 Live’da bağlantı 0.83 s, konuşma sonundan ilk eylem isteğine 1.31 s sürdü. OpenRouter üzerinden Gemini 3.8 Live’da bu medyanlar 3.47 ve 1.16 s idi. Ölçüm eylem uygulanmadan durur. Gemini Live [saniyede bir kare](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ile sınırlıdır. [Skydive](https://learn.chatgpt.com/docs/features/skydive) eylem sırasında izleyip dinler. OpenAI ölçümü değişikliğin görülmesini ve tıklamayı süreye dahil eder.

48 GB bellekli M3 Max’te hazır Whisper ile kaydırma komutu, son ses ile kaydırma isteği arasında 369 ms, tekrarda 309 ms sürdü. Görüntü alınmadı. Çubuk açıkken 20 `label` denemesinde ekran yenilenmeden önceki süre için medyan 7.7 ms, 95. yüzdelik 10.1 ms oldu. Tabloda her model için bellekteki görüntüyle başlayıp işareti doğrulayan yedi deneme var. MiniCPM yeni rengi altı denemenin altısında belirledi ve metin yanıtı medyanı 1.31 s oldu. Ayrı bir oturumda Memory Saver ölçülen tepe belleği 11.47 GiB’den 9.89 GiB’ye düşürdü.

| Görüntü modeli | Medyan süre | Hedef içindeki işaretler |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ücretler

Opensky ücretsizdir. Yerel komut ve modeller API ücreti çıkarmaz. ChatGPT seçeneği Codex kotanızı kullanır. USD cinsinden tahmin, saatte altışar saniyelik 30 komut, komut başına bir eylem ve devam yanıtı ve üç komutta bir yeni oturum varsayar. İki Gemini Live satırında da komut sayısı aynı. Paylaşımın açık kaldığı süre farklıdır. Faturanız modele, paylaşıma ve oturum geçmişine bağlıdır.

| Bağlantı | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Sorun giderme

Ses özelliği Mac ve Windows’ta hazır gelir. Orada söyledikleriniz varsayılan olarak bilgisayarınızda metne dönüşür. Canlı konuşmada sesiniz o yapay zekâya gider. **Turn speech into text on this computer** kapalıysa ChatGPT de sizi doğrudan duyar. Linux’ta başlangıçta böyledir. Konuşmadan önce **Settings → Voice** bölümüne bakın. Mikrofon kapalıysa **Settings → Access** bölümünü açın. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Kaynak koddan derleme

Uygulama, testler ve üç platformun paketleri Codex’te [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ile hazırlandı.

Node.js 24 ve npm kullanın. Linux’ta önce [masaüstü araçlarını](../linux.md) kurun.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Biçim denetimi ve çevrimdışı testler için `npm run check`, yalıtılmış masaüstü testi için `npm run smoke`, Ollama testi için `npm run test:local -- ollama` çalıştırın. `npm run pack` açılmış uygulama paketi hazırlar. Hedef sistemde `npm run dist -- --publish never` ile dağıtım dosyaları oluşturun. `npm run test:gemini` API ücreti doğurabilir.

## Katkı ve lisans

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky, MIT lisanslı bağımsız bir projedir. Uygulamayı kullanabilir, değiştirebilir ve çatallayabilirsiniz. Opensky hesabı veya özel sunucu gerekmez. Üçüncü taraf hizmet ve modellerin kendi koşulları vardır. Telif hakkı 2026 Saad Kamal ve Opensky katkıda bulunanları.
