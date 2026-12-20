[← Ngôn ngữ](README.md) · Tiếng Việt · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Lựa chọn mã nguồn mở tốt nhất thay thế OpenAI Skydive

**Opensky là trợ lý AI miễn phí cho macOS, Windows và Linux.** Hãy nói hoặc gõ yêu cầu để Opensky mở ứng dụng, nhấp nút và nhập văn bản trong nhiều cửa sổ. Dùng [ChatGPT](#connections) qua Codex hoặc chọn [Gemini Live](#connections). Bạn có thể làm việc ngoại tuyến với [Ollama](#local) và [Whisper](#local).

**[Tải xuống](#download)** · [Mua sắm bằng giọng nói · 33 s](https://saadkamal.github.io/opensky/#demo) · [Bắt đầu nhanh](#quick-start) · [So sánh Opensky và OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Mua sắm bằng giọng nói · 33 s"></a>
</p>

**“Cho mình xem các bài đánh giá được không?”** Opensky tìm thấy một bài đánh giá duy nhất trên trang máy ảnh màu hồng và nhận ra bài đó nói về phiên bản màu trắng.

[Chọn kết nối và mô hình](#connections) · [Chạy trên máy cá nhân](#local) · [Tốc độ phản hồi](#latency) · [Chi phí](#costs) · [Biên dịch từ mã nguồn](#build-from-source)

<a id="download"></a>

## Tải xuống

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Tìm bản cập nhật từ khay hệ thống hoặc trong **Settings → More → Updates**. Opensky tải phiên bản mới từ GitHub mỗi ngày một lần và cài đặt khi bạn thoát. Bạn tự cập nhật tệp `tar.gz`.

| OS | Tải xuống | Cài đặt |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Mở DMG rồi kéo Opensky vào thư mục **Applications**. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Chạy trình cài đặt. Nếu dùng ZIP, giải nén toàn bộ thư mục rồi mở `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Với AppImage, chạy `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · Cài [công cụ màn hình nền](../linux.md), giải nén rồi chạy `./opensky`. |

Gói tải cho Mac và Windows đã được ký số. Apple đã công chứng ứng dụng và ảnh đĩa Mac. Khi dùng Omarchy / Hyprland, chỉ bật một màn hình. X11 dùng `xdotool`.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Mua sắm bằng giọng nói

Tôi nhờ Opensky tìm máy ảnh Instax Mini 13 màu hồng trên JB Hi-Fi, mở phần đánh giá rồi thêm vào giỏ hàng. Phiên làm việc dừng trước khi mua. Video có phụ đề dài 33 giây. Lần chạy trên Linux với ChatGPT và GPT-6.3 Astra **Fast** mất 73 giây. Tôi cắt bớt thời gian chờ và thêm giọng đọc tổng hợp cùng nhạc. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Mua sắm bằng giọng nói](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Demo thao tác trên máy tính · 3 phút 40 giây · 2048 → LibreOffice → Excalidraw → hình nền](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Demo thao tác trên máy tính · 3 phút 40 giây · 2048 → LibreOffice → Excalidraw → hình nền](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Bắt đầu nhanh

1. Mở Opensky và làm theo phần thiết lập. Ứng dụng thử micrô, giúp bạn chọn AI và xin các quyền cần thiết.
2. Không có tài khoản? Chọn **Decide later** và hoàn tất thiết lập. Sau đó gõ `label Xin chào` vào thanh rồi nhấn <kbd>Enter</kbd>. Một nhãn sẽ hiện ra trong chốc lát. [`open downloads`](../commands.md) mở thư mục Tải xuống.
3. Opensky hỏi trước khi gửi, mua, xóa, di chuyển hoặc ghi lại điều gì. Nhấn hoặc nói **Allow**. Để thanh toán hoặc xóa, bạn phải nhấp chuột hoặc nhấn phím.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Giọng nói có sẵn trên Mac và Windows. Ở đó, theo mặc định, lời nói được chuyển thành văn bản ngay trên máy tính của bạn. Trong cuộc trò chuyện trực tiếp, giọng nói của bạn được gửi tới AI đó. ChatGPT cũng nghe bạn trực tiếp nếu **Turn speech into text on this computer** đang tắt, như lúc đầu trên Linux. Hãy xem **Settings → Voice** trước khi nói. Nếu micrô đang tắt, hãy mở **Settings → Access**.

> [!IMPORTANT]
> Chọn **Stop** trên thanh lệnh hoặc khay để kết thúc phiên. Khi có phím tắt toàn cục, nhấn <kbd>Esc</kbd> để dừng, sau đó nhấn lại trong vòng một giây để ẩn thanh. Trên Hyprland, đặt `opensky --stop` cho <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Gemini Live và MiniCPM Live tiếp tục chia sẻ mic và màn hình chính cả lúc im lặng.** MiniCPM xử lý trên máy. **Start listening when Opensky opens** bắt đầu chia sẻ ngay khi mở ứng dụng. Hãy đóng các cửa sổ riêng tư và theo dõi thao tác. **Stop** không hoàn tác những gì đã xảy ra.

[Opensky · Security](../../SECURITY.md)

### Dùng tiếng Việt

Mở **Settings → Voice → Language**. Giữ **Automatic** để đổi qua lại giữa các tiếng, hoặc chọn tiếng Việt cho lệnh nói ngắn và câu trả lời. Gõ `Cuộn xuống` · `Cuộn lên` · `Mở máy tính` · `Mở trình duyệt` để chạy lệnh cục bộ. Khả năng hiểu yêu cầu dài và nhận dạng giọng nói tùy mô hình.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Giao diện Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## So sánh Opensky và OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Tải xuống | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Chọn kết nối và mô hình | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Chi phí](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Tôi có cần ChatGPT không?** Không. Các lệnh tích hợp sẵn hoạt động mà không cần tài khoản. Dịch vụ đám mây có thể tính thêm phí.

**Tôi có thể điều khiển bằng giọng nói khi không có mạng không?** Có. **Keep it on this Mac** / **this PC** — Riêng tư và miễn phí sau một lần tải 1.9 GB. [Chạy trên máy cá nhân](#local)

**Tôi có thể yêu cầu Opensky làm gì?** “Chỉ cho tôi nút tắt mic.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Chọn kết nối và mô hình

| **Settings → Your AI** | Chọn kết nối và mô hình |
| --- | --- |
| **Use ChatGPT** | Dùng gói ChatGPT của bạn. |
| **Keep it on this Mac** / **this PC** | Riêng tư và miễn phí sau một lần tải 1.9 GB. |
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

## Chạy trên máy cá nhân

- **Keep it on this Mac** / **this PC** — Riêng tư và miễn phí sau một lần tải 1.9 GB.
- **Connect your own server** — Trên Linux, hoặc để dùng mô hình của riêng bạn, hãy chạy một máy chủ và nhập địa chỉ. Giọng nói trên Linux cần Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Tốc độ phản hồi

Tôi viết về cách ứng dụng quyết định lúc nào cần chụp màn hình, vì sao nhiều mô hình bỏ sót cùng một ô chọn, và những gì tôi học được khi thử âm thanh và video trực tiếp. [Bài viết kỹ thuật](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive vẫn nhìn và nghe trong lúc thao tác. Tôi chưa tìm được API công khai của OpenAI cho phiên điều khiển toàn bộ màn hình nền. Gemini Live vẫn gửi cập nhật nhưng bị giới hạn một khung hình mỗi giây. Opensky kiểm tra lệnh có sẵn trước và chỉ chụp màn hình khi cần.

Trong thử nghiệm, màn hình mô phỏng chuyển từ xanh sang đỏ giữa câu nói. Cả tám lần đều nhận đúng màu đỏ. Trung vị để kết nối Gemini 4 Live và Gemini 3.8 Live lần lượt 0,83 và 3,47 giây. Từ cuối câu nói đến yêu cầu thao tác đầu tiên là 1,31 và 1,16 giây. Dùng giọng tổng hợp và API thật, dừng đồng hồ trước lúc nhấp hoặc gõ.

Trên M3 Max 48 GB, Whisper đã khởi động nhận lệnh cuộn sau 369 ms và 309 ms khi lặp lại, không cần ảnh màn hình. Bảng là trung vị từ khi ảnh đã vào bộ nhớ đến khi xác minh tọa độ và số lần trúng trong bảy nút hoặc ô điều khiển. Thời gian gồm cả lần chỉ sai.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live nhận ra màu mới cả sáu lần chạy khi mô hình đã sẵn sàng, với trung vị phản hồi văn bản 1,31 giây. Ở phiên khác, **Memory Saver** giảm mức bộ nhớ đỉnh đo được từ 11,47 xuống 9,89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Chi phí

Opensky miễn phí. Lệnh sẵn có và mô hình cục bộ không mất phí API. ChatGPT dùng hạn mức Codex. Ước tính bằng USD, với 30 lệnh thoại 6 giây mỗi giờ, một thao tác và một phản hồi tiếp theo mỗi lệnh, mở phiên mới sau mỗi ba lệnh. Hai hàng Gemini Live có cùng số lệnh nhưng khác thời lượng chia sẻ.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Lệnh có sẵn

Nếu vẫn chia sẻ màn hình hoặc mic, nhấn **Stop** trước. Gõ `open calculator`, `open files` hoặc `open browser` để mở ứng dụng sẵn có. `scroll down`, `scroll up 400` và `scroll down a little` cuộn vùng dưới con trỏ.

Thử thêm `next tab`, `zoom in`, `open downloads`, `select all` và `bold the selection`. Gửi `click` bằng <kbd>Enter</kbd> để nhấp tại con trỏ. `type Hello` gõ trong ứng dụng hiện tại. `press primary+a` gửi Command+A trên Mac hoặc Ctrl+A trên Windows và Linux. `label Look here` hiện nhãn tạm thời.

`screenshot` thay nội dung khay nhớ tạm bằng ảnh màn hình. `record 3` lưu WebM không tiếng trong Movies hoặc Videos, chọn từ 1 đến 15 giây. Thử `label` 20 lần trên Mac Apple Silicon với thanh đã mở cho trung vị 7,7 ms và phân vị 95 là 10,1 ms, trước khi màn hình làm mới.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Xử lý sự cố

Giọng nói có sẵn trên Mac và Windows. Ở đó, theo mặc định, lời nói được chuyển thành văn bản ngay trên máy tính của bạn. Trong cuộc trò chuyện trực tiếp, giọng nói của bạn được gửi tới AI đó. ChatGPT cũng nghe bạn trực tiếp nếu **Turn speech into text on this computer** đang tắt, như lúc đầu trên Linux. Hãy xem **Settings → Voice** trước khi nói. Nếu micrô đang tắt, hãy mở **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## Biên dịch từ mã nguồn

Tôi dùng [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) trong Codex để viết ứng dụng, kiểm thử và đóng gói cho cả ba hệ điều hành.

Dùng Node.js 24 và npm. Cài [công cụ màn hình nền](../linux.md) trước nếu dùng Linux.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` kiểm tra định dạng và chạy kiểm thử ngoại tuyến. `npm run smoke` mở kiểm thử đồ họa cách ly với màn hình mô phỏng. `npm run pack` dựng ứng dụng chưa đóng gói, `npm run dist` tạo bộ cài. `npm run test:local -- ollama` kiểm thử mô hình cục bộ. `npm run test:gemini` gọi API thật và có thể phát sinh phí.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky là dự án độc lập theo [giấy phép MIT](../../LICENSE), cho phép sử dụng, sửa đổi và tạo bản fork. Không cần tài khoản Opensky hoặc máy chủ riêng. Mô hình và dịch vụ bên thứ ba có điều khoản riêng. [Ghi công kiểm thử](../../demo/README.md#credits).

© 2026 Saad Kamal
