[← 語言列表](README.md) · 繁體中文 · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive 的最佳開源替代方案

**Opensky 是適用於 macOS、Windows 和 Linux 的免費 AI 桌面助理。** 用語音或文字下指令，就能讓它開啟應用程式、點選按鈕，並在不同視窗輸入文字。你可以透過 Codex 使用 [ChatGPT](#connections)，或選擇 [Gemini Live](#connections)。搭配 [Ollama](#local) 和 [Whisper](#local) 就能離線使用。

**[下載](#download)** · [用語音購物 · 33 秒](https://saadkamal.github.io/opensky/#demo) · [快速入門](#quick-start) · [Opensky 與 OpenAI Skydive 比較](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="用語音購物 · 33 秒"></a>
</p>

**「可以幫我打開商品評價嗎？」** Opensky 找到粉紅色相機頁面上唯一一則評價，並提醒你，這則評價寫的是白色款。

[選擇連線與模型](#connections) · [在本機執行](#local) · [反應速度](#latency) · [使用費用](#costs) · [從原始碼建置](#build-from-source)

<a id="download"></a>

## 下載

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

0.9.7 安裝版支援繁體中文、簡體中文、英文和韓文介面。Opensky 會依照系統的語言偏好設定顯示介面。

在系統匣或 **Settings → More → Updates** 檢查更新。Opensky 每天從 GitHub 取得一次新版本，並在你結束時安裝。`tar.gz` 版請自行更新。

| OS | 下載 | 安裝 |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | 開啟 DMG，將 Opensky 拖曳至「應用程式」（**Applications**）。 |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | 執行安裝程式。使用 ZIP 時，先解壓縮整個資料夾，再開啟 `Opensky.exe`。 |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | 使用 AppImage 時請執行 `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · 安裝[桌面工具](../linux.md)，解壓縮後在資料夾內執行 `./opensky`。 |

Mac 與 Windows 下載檔均已簽署，Apple 也已對 Mac 應用程式及磁碟映像檔完成公證。X11 使用 `xdotool`。使用 Omarchy / Hyprland 時，請只啟用一台顯示器。

在 [GNOME / Wayland](../linux.md#gnome-on-wayland) 上，Opensky 會向系統要求分享螢幕與控制桌面的權限。在授權視窗中選擇要分享的螢幕，啟用 **Allow Remote Interaction**，再按 **Share**。按下 Opensky 的 **Stop** 即可停止分享。

在 niri 或 Sway 上試用[實驗性本機模式](../linux.md#niri-and-sway)時，請只啟用一台螢幕。指令列只支援四類本機指令，例如 `label Hello`、`open calculator`、`scroll down` 和 `screenshot`。此模式不支援點按、鍵盤操作、語音或模型請求。執行 `screenshot` 前請先隱藏私人內容。全螢幕截圖會直接複製到剪貼簿，不會跳出授權視窗。

## 用語音購物

示範中，我請 Opensky 在 JB Hi-Fi 尋找粉紅色 Instax Mini 13 相機、開啟評論，再把相機加入購物車，並在結帳前停下來。字幕版長 33 秒。以 Linux、ChatGPT 與 GPT-6.3 Astra **Fast** 模式執行時共花了 73 秒，我剪去等待時間並加入合成旁白與音樂。[MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![用語音購物](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![桌面示範 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 桌布](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[桌面示範 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 桌布](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## 快速入門

1. 開啟 Opensky，依照設定步驟操作。它會試用麥克風、協助你選擇 AI，並請求所需的權限。
2. 沒有帳號？選擇 **稍後決定（Decide later）**，依照提示完成設定。接著在指令列輸入 `label 你好`，按下 <kbd>Enter</kbd>，螢幕上會短暫顯示「你好」。再輸入 [`open downloads`](../commands.md) 即可開啟下載資料夾。
3. 傳送、購買、刪除、移動或錄影之前，Opensky 會先詢問你。按下或說出 **Allow** 即可。付款和刪除必須用滑鼠點選或按鍵確認。

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac 和 Windows 已內建語音。在這兩個系統上，語音預設在你的電腦上轉成文字。使用即時對話時，聲音會傳送給該 AI。**Turn speech into text on this computer** 關閉時，ChatGPT 也會直接聽到你的聲音，Linux 一開始就是關閉的。說話前，請先查看 **Settings → Voice**。如果麥克風已關閉，請開啟 **Settings → Access**。

開啟 **Settings → Open at login** 後，Opensky 會在登入系統時於系統匣靜默啟動。即使開啟了 **Start listening when Opensky opens**，開機啟動也不會開啟麥克風或螢幕分享。如要使用語音，請開啟指令列，在指令列為空白時點選麥克風按鈕，Opensky 才會開始聆聽。輸入文字不會開啟麥克風。

> [!IMPORTANT]
> 使用指令列或系統匣的 **Stop** 結束工作階段。若支援全域快速鍵，按 <kbd>Esc</kbd> 停止工作，一秒內再按一次可隱藏指令列。Hyprland 可為 `opensky --stop` 設定 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>。**即使你沒有說話，Gemini Live 與 MiniCPM Live 也會持續分享麥克風與主螢幕。** MiniCPM 在本機處理。啟用 **Start listening when Opensky opens** 時，一開啟應用程式就開始分享。請關閉包含私人資料的視窗、留意每個動作。已發出的點按或按鍵無法用停止功能復原。

[Opensky · Security](../../SECURITY.md)

### 使用繁體中文

在 **Settings → Voice → Language** 選 **Automatic** 可自動切換，也能選繁體中文用於短語音指令與回覆。輸入 `向下捲動` · `向上捲動` · `打開計算機` · `打開瀏覽器` 可直接在本機執行。較複雜的要求及語音支援依模型而異。

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 介面截圖

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky 與 OpenAI Skydive 比較

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| 下載 | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| 選擇連線與模型 | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [使用費用](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**一定要用 ChatGPT 嗎？** 不用。內建指令不需要帳號。雲端服務可能會另外收費。

**離線時也能用語音操作嗎？** 可以。 **Keep it on this Mac** / **this PC** — 只需下載一次 1.9 GB，之後免費使用，資料留在本機。 [在本機執行](#local)

**可以請 Opensky 做什麼？** 「指出麥克風靜音按鈕在哪裡。」

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## 選擇連線與模型

| **Settings → Your AI** | 選擇連線與模型 |
| --- | --- |
| **Use ChatGPT** | 使用你的 ChatGPT 方案。 |
| **Keep it on this Mac** / **this PC** | 只需下載一次 1.9 GB，之後免費使用，資料留在本機。 |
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

**連接自己的伺服器。** 填入伺服器位址，例如 `http://127.0.0.1:8080/v1` 或 `https://gateway.example.com/v1`，再選擇它提供的模型。清單中沒有時，可以直接輸入模型名稱。請選擇支援圖片輸入和工具呼叫的模型。伺服器允許匿名存取時，金鑰可留空。公開網路的位址必須使用 HTTPS。家用網路中的伺服器可以使用 HTTP，Opensky 會先提醒你。只連接你信任的伺服器，它會收到請求內容和必要的截圖。

**Azure OpenAI。** 填入 `https://<resource>.openai.azure.com`，將 `<resource>` 替換為資源名稱。模型名稱填部署名稱。

[What leaves your computer? (English)](../../SECURITY.md#what-leaves-your-computer)

<a id="local"></a>

## 在本機執行

- **Keep it on this Mac** / **this PC** — 只需下載一次 1.9 GB，之後免費使用，資料留在本機。
- **Connect your own server** — 在 Linux 上，或想使用自己的模型時，請啟動伺服器並輸入它的位址。Linux 上的語音需要 Whisper。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## 反應速度

**為什麼用 ChatGPT 時要等好幾秒？** 首頁的[捲動測試](../fast-voice.md)在搭載 M3 Max 的 Mac 上用本機 Whisper 辨識合成語音。從語音結束到測試視窗開始捲動，暖機後 10 次測試的中位數為 **266 毫秒**。雖然已連上 ChatGPT，捲動時並未擷取畫面，也沒有呼叫 ChatGPT。

在另一次 [Linux 桌面測試](../../demo/desktop/README.md#how-long-i-waited)中，GPT-6.3 Astra Fast 處理了 6 個語音請求。從語音結束到模型要求執行第一個動作，中位數為 **3.47 秒**。開啟選單、查看結果和繼續操作還需要時間。這兩組資料都無法預測在 Windows 上完成整項工作要多久。

我寫下了應用程式如何選擇截圖時機、為什麼多個模型都找錯了同一個核取方塊，以及測試即時音訊和影像的心得。[技術文章](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive 在執行動作時也會追蹤音訊與畫面。我未找到支援完整桌面工作階段的 OpenAI 公開 API。Gemini Live 可在執行時繼續串流，影片上限為每秒一格，畫面變化可能要近一秒才會送達。Opensky 優先辨認內建指令，依需要取得畫面。

測試中，模擬畫面在語音中途從藍色變成紅色，兩種模型各四次皆回報紅色。Gemini 4 Live（Google）連線中位數 0.83 秒，語音結束至第一個動作請求為 1.31 秒。Gemini 3.8 Live（OpenRouter）分別為 3.47 秒與 1.16 秒。測試以合成語音呼叫真實 API，計時在點按或按鍵前停止，與 Skydive 的點按指標不同。

在 48 GB 的 M3 Max 上，預熱的 Whisper 從發聲結束到要求捲動用時 369 ms，重試為 309 ms，兩次皆省略截圖。下表顯示定位七個介面控制項的耗時中位數及命中數。由圖片已放入記憶體時開始，到檢查標記位置後結束，也納入未命中的嘗試。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live 在六次預熱測試都辨識出新的顏色，文字回覆中位數為 1.31 秒。另外一次測試中，Studio 的 **Memory Saver** 將伺服器取樣的記憶體峰值由 11.47 GiB 降為 9.89 GiB。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 使用費用

Opensky 免費。內建指令與本機模型沒有 API 費用。ChatGPT 使用 Codex 額度。下表以每小時 30 條、每條 6 秒的一次動作與一次後續回覆、每三條重開一個工作階段估算美元費用。兩種 Gemini Live 情境執行一樣多的指令，費用差異在分享時間。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| DeepSeek · V4.1 Flash（離峰） | $0.02 | $0.12 | $0.20 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

DeepSeek 的估算採用離峰費率。週一至週五（中國法定假日除外）09:00–12:00 和 14:00–18:00（UTC+8）為尖峰時段，費率是離峰的兩倍。TrustedRouter 的費用依[所選模型](https://trustedrouter.com/models)而定。

[查看費率與估算方式](../costs.md)

## 內建指令

如果正在分享螢幕或麥克風，請先按 **Stop** 結束分享，再在指令列輸入指令。`open calculator`、`open files`、`open browser` 可開啟環境中對應的應用程式。`scroll down`、`scroll up 400` 與 `scroll down a little` 捲動游標下方區域。

也可試 `next tab`、`zoom in`、`open downloads`、`select all` 和 `bold the selection`。`click` 用 <kbd>Enter</kbd> 送出，在指標所在處點按。`type Hello` 輸入到使用中的應用程式。`press primary+a` 在 Mac 是 Command+A，在 Windows 與 Linux 是 Ctrl+A。`label Look here` 可短暫顯示標籤。

`screenshot` 將截圖複製到剪貼簿並取代原有內容。`record 3` 將無聲 WebM 存到 Movies 或 Videos，範圍為 1 至 15 秒。Apple Silicon Mac 在指令列已開啟時執行 20 次 `label`，從送出到更新疊層的中位數為 7.7 ms，第 95 百分位為 10.1 ms，未計入螢幕重新整理。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 疑難排解

**Windows 上反應慢？** 開啟一個能向下捲動的長網頁，把滑鼠游標移到內文上，在指令列輸入 `scroll down`，按 <kbd>Enter</kbd>。這一步不需要語音辨識或模型。如果這一步也慢，回報時請註明。若只有使用模型時慢，請附上連線方式、模型、輸入方式（文字或語音），以及等到第一個動作大約花了多久。

Mac 和 Windows 已內建語音。在這兩個系統上，語音預設在你的電腦上轉成文字。使用即時對話時，聲音會傳送給該 AI。**Turn speech into text on this computer** 關閉時，ChatGPT 也會直接聽到你的聲音，Linux 一開始就是關閉的。說話前，請先查看 **Settings → Voice**。如果麥克風已關閉，請開啟 **Settings → Access**。 [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 從原始碼建置

我用 Codex 中的 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 撰寫程式與測試、降低延遲，並為三個平台打包。

使用 Node.js 24 與 npm。Linux 須先安裝[桌面工具](../linux.md)。

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` 檢查格式並執行離線測試。`npm run smoke` 以合成畫面執行隔離的圖形測試。`npm run pack` 建置未封裝程式，`npm run dist` 產生安裝檔。`npm run test:local -- ollama` 測試本機模型。`npm run test:gemini` 呼叫真實 API，可能收費。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky 是獨立專案。可依 [MIT 授權條款](../../LICENSE)使用、修改和分支。使用時無須 Opensky 帳號或私有後端。第三方模型、工具及服務另有條款。[測試致謝](../../demo/README.md#credits)。

© 2026 Saad Kamal
