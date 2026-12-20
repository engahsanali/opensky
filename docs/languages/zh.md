[← 语言列表](README.md) · 简体中文 · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive 的最佳开源替代方案

**Opensky 是一款免费的 AI 桌面助手，支持 macOS、Windows 和 Linux。** 用语音或文字告诉它要做什么，它就能打开应用、点击按钮，在不同窗口输入文字。你可以通过 Codex 使用 [ChatGPT](#connections)，也可以选择 [Gemini Live](#connections)。搭配 [Ollama](#local) 和 [Whisper](#local) 即可离线使用。

**[下载](#download)** · [用语音购物 · 33 秒](https://saadkamal.github.io/opensky/#demo) · [快速上手](#quick-start) · [Opensky 与 OpenAI Skydive 对比](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="用语音购物 · 33 秒"></a>
</p>

**“能帮我打开商品评价吗？”** Opensky 找到粉色相机页面上唯一一条评价，并提醒你，这条评价说的是白色款。

[选择连接和模型](#connections) · [在本机运行](#local) · [响应速度](#latency) · [使用费用](#costs) · [从源码构建](#build-from-source)

<a id="download"></a>

## 下载

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

0.9.7 安装版支持简体中文、繁体中文、英文和韩文界面。Opensky 会根据系统的语言偏好显示界面。

在系统托盘或 **Settings → More → Updates** 检查更新。Opensky 每天从 GitHub 获取一次新版本，并在你退出时安装。`tar.gz` 版请自行更新。

| OS | 下载 | 安装 |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | 打开 DMG，将 Opensky 拖入“应用程序”（**Applications**）。 |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | 运行安装程序。使用 ZIP 时，请完整解压文件夹，再打开 `Opensky.exe`。 |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | 使用 AppImage 时请运行 `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · 安装[桌面工具](../linux.md)，解压后在目录中运行 `./opensky`。 |

Mac 和 Windows 下载文件均已签名，Apple 已对 Mac 应用和磁盘映像完成公证。X11 使用 `xdotool`。使用 Omarchy / Hyprland 时，请只启用一台显示器。

在 [GNOME / Wayland](../linux.md#gnome-on-wayland) 上，Opensky 通过桌面门户请求屏幕共享和桌面控制权限。在授权窗口中选择要共享的显示器，启用 **Allow Remote Interaction**，再点 **Share**。点击 Opensky 的 **Stop** 可结束共享。

在 niri 或 Sway 上试用[实验性本地模式](../linux.md#niri-and-sway)时，请只启用一台显示器。指令栏只支持四类本地指令，例如 `label Hello`、`open calculator`、`scroll down` 和 `screenshot`。此模式不支持点击、键盘操作、语音或模型请求。执行 `screenshot` 前请先隐藏隐私内容。全屏截图会直接复制到剪贴板，不会弹出授权窗口。

## 用语音购物

演示中，我让 Opensky 在 JB Hi-Fi 查找粉色 Instax Mini 13，打开评论，再把相机加入购物车，操作在下单前停止。带字幕的演示长 33 秒。实际在 Linux 上使用 ChatGPT 的 GPT-6.3 Astra **Fast** 模式运行了 73 秒，我剪短了停顿，并加入合成旁白和音乐。[MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![用语音购物](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![桌面演示 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁纸](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[桌面演示 · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁纸](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## 快速上手

1. 打开 Opensky，按照设置步骤操作。它会试用麦克风、帮你选择 AI，并请求所需的权限。
2. 没有账号？选择 **稍后决定（Decide later）**，按提示完成设置。然后在指令栏输入 `label 你好`，按 <kbd>Enter</kbd>，屏幕上会短暂显示“你好”。再输入 [`open downloads`](../commands.md) 即可打开下载文件夹。
3. 发送、购买、删除、移动或录像之前，Opensky 会先询问你。按下或说出 **Allow** 即可。付款和删除必须用鼠标点击或按键确认。

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac 和 Windows 已内置语音。在这两个系统上，语音默认在你的电脑上转成文字。使用实时对话时，声音会发送给该 AI。**Turn speech into text on this computer** 关闭时，ChatGPT 也会直接听到你的声音，Linux 一开始就是关闭的。说话前，请先查看 **Settings → Voice**。如果麦克风已关闭，请打开 **Settings → Access**。

开启 **Settings → Open at login** 后，Opensky 会在登录系统时静默启动到托盘。即使开启了 **Start listening when Opensky opens**，开机启动也不会打开麦克风或屏幕共享。要使用语音，请打开指令栏，在指令栏为空时点击麦克风按钮，Opensky 才会开始聆听。输入文字不会开启麦克风。

> [!IMPORTANT]
> 从指令栏或托盘选 **Stop** 可结束会话。支持全局快捷键时，按 <kbd>Esc</kbd> 停止任务，一秒内再按一次可隐藏指令栏。在 Hyprland 中绑定 `opensky --stop`，例如 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>。**即使你没有说话，Gemini Live 和 MiniCPM Live 也会持续共享麦克风和主屏幕。** MiniCPM 在本机处理数据。启用 **Start listening when Opensky opens** 后，打开应用即开始共享。关闭含有隐私内容的窗口，观察每步操作。停止无法撤销已发生的点击或按键。

[Opensky · Security](../../SECURITY.md)

### 使用简体中文

在 **Settings → Voice → Language** 中保留 **Automatic** 自动切换，或选择简体中文用于短语音指令与回复。输入 `向下滚动` · `向上滚动` · `打开计算器` · `打开浏览器` 可以不调用模型直接执行。复杂请求和语音理解取决于所选模型。

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 界面截图

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky 与 OpenAI Skydive 对比

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| 下载 | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| 选择连接和模型 | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [使用费用](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**必须使用 ChatGPT 吗？** 不用。内置指令无需账号，云端服务可能另外收费。

**离线时也能用语音控制吗？** 可以。 **Keep it on this Mac** / **this PC** — 只需下载一次 1.9 GB，之后免费使用，数据留在本机。 [在本机运行](#local)

**可以让 Opensky 做什么？** “指出麦克风静音按钮的位置。”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## 选择连接和模型

| **Settings → Your AI** | 选择连接和模型 |
| --- | --- |
| **Use ChatGPT** | 使用你的 ChatGPT 套餐。 |
| **Keep it on this Mac** / **this PC** | 只需下载一次 1.9 GB，之后免费使用，数据留在本机。 |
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

**连接自己的服务器。** 填入服务器地址，例如 `http://127.0.0.1:8080/v1` 或 `https://gateway.example.com/v1`，再选择它提供的模型。列表中没有时，可以直接输入模型名称。请选择支持图片输入和工具调用的模型。服务器允许匿名访问时，密钥可留空。公网地址必须使用 HTTPS。家庭网络中的服务器可以使用 HTTP，Opensky 会先提醒你。只连接你信任的服务器，它会收到请求内容和必要的截图。

**Azure OpenAI。** 填入 `https://<resource>.openai.azure.com`，将 `<resource>` 替换为资源名称。模型名称填部署名称。

[What leaves your computer? (English)](../../SECURITY.md#what-leaves-your-computer)

<a id="local"></a>

## 在本机运行

- **Keep it on this Mac** / **this PC** — 只需下载一次 1.9 GB，之后免费使用，数据留在本机。
- **Connect your own server** — 在 Linux 上，或想使用自己的模型时，请启动服务器并输入它的地址。Linux 上的语音需要 Whisper。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## 响应速度

**为什么用 ChatGPT 时要等好几秒？** 首页的[滚动测试](../fast-voice.md)使用搭载 M3 Max 的 Mac，由本地 Whisper 识别合成语音。从语音结束到测试窗口开始滚动，预热后 10 次测试的中位数为 **266 毫秒**。虽然连着 ChatGPT，滚动时没有截图，也没有调用 ChatGPT。

在另一次 [Linux 桌面测试](../../demo/desktop/README.md#how-long-i-waited)中，GPT-6.3 Astra Fast 处理了 6 条语音请求。从语音结束到模型发出第一个操作请求，中位数为 **3.47 秒**。打开菜单、查看结果和继续操作还需要时间。这两组数据都无法预测在 Windows 上完成整个任务要多久。

我写下了应用如何选择截图时机、为什么几个模型都找错了同一个复选框，以及测试实时音频和视频的结果。[技术文章](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive 可以在执行动作时继续感知声音和画面。我未找到提供完整桌面会话的 OpenAI 公开 API。Gemini Live 支持同时传送声音和画面，但视频上限为每秒一帧，最新变化可能要等近一秒。Opensky 会先识别内置指令，再按需获取画面。

测试中，模拟桌面在语音中途从蓝色变红。两个模型各跑四次，八次均报告红色。Gemini 4 Live（Google）连接中位数为 0.83 秒，语音结束至首个操作请求为 1.31 秒。Gemini 3.8 Live（OpenRouter）分别为 3.47 秒和 1.16 秒。数据使用合成语音和真实 API，计时在点击或按键前结束，与 Skydive 的点击延迟指标不同。

在 48 GB 的 M3 Max 上，预热后的 Whisper 从语音结束到滚动请求用时 369 ms，重复测试为 309 ms，均无需截图。下表比较七个界面控件上的定位表现。从图片已在内存中开始计时，到检查所提位置时结束，未命中的尝试也计入延迟。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live 的六次预热测试均识别出新颜色，文字响应中位数为 1.31 秒。另一次独立测试中，Studio 的 **Memory Saver** 将服务器采样内存峰值从 11.47 GiB 降至 9.89 GiB。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 使用费用

Opensky 免费。内置指令和本地模型没有 API 费用，ChatGPT 使用 Codex 额度。下表按每小时 30 条语音指令、每条 6 秒、每条一次动作和一次后续回复、每三条开启新会话来估算。金额为美元。Gemini Live 两项的指令数相同，区别是每小时持续共享的分钟数。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| DeepSeek · V4.1 Flash（非高峰） | $0.02 | $0.12 | $0.20 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

DeepSeek 的估算采用非高峰费率。周一至周五（中国法定节假日除外）09:00–12:00 和 14:00–18:00（UTC+8）为高峰时段，费率是非高峰时段的两倍。TrustedRouter 的费用取决于[所选模型](https://trustedrouter.com/models)。

[查看费率和估算方法](../costs.md)

## 内置指令

如果正在共享屏幕或麦克风，请先按 **Stop** 结束共享，再在指令栏中输入指令。`open calculator`、`open files`、`open browser` 打开对应应用，具体取决于桌面环境。`scroll down`、`scroll up 400` 和 `scroll down a little` 滚动指针下的区域。

也可以试 `next tab`、`zoom in`、`open downloads`、`select all`、`bold the selection`。`click` 用 <kbd>Enter</kbd> 提交，在指针处点击。`type Hello` 向当前应用输入文字。`press primary+a` 在 Mac 是 Command+A，在 Windows 和 Linux 是 Ctrl+A。`label Look here` 临时显示标签。

`screenshot` 把屏幕图像放进剪贴板并覆盖原内容；`record 3` 保存无声 WebM 至 Movies 或 Videos，允许 1–15 秒。Apple Silicon Mac 上指令栏已打开时，20 次 `label` 测试从提交到更新叠层的中位数为 7.7 ms，第 95 百分位为 10.1 ms，未计屏幕刷新。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 排查问题

**Windows 上响应慢？** 打开一个能向下滚动的长网页，把鼠标指针放在正文上，在指令栏输入 `scroll down`，按 <kbd>Enter</kbd>。这一步无需语音识别或模型。如果这一步也慢，反馈时请注明。若只有使用模型时慢，请附上连接方式、模型、输入方式（文字或语音）以及等到第一个动作的大致时间。

Mac 和 Windows 已内置语音。在这两个系统上，语音默认在你的电脑上转成文字。使用实时对话时，声音会发送给该 AI。**Turn speech into text on this computer** 关闭时，ChatGPT 也会直接听到你的声音，Linux 一开始就是关闭的。说话前，请先查看 **Settings → Voice**。如果麦克风已关闭，请打开 **Settings → Access**。 [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 从源码构建

我用 Codex 中的 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 编写应用和测试、优化响应速度，并为三个平台打包。

请使用 Node.js 24 和 npm。Linux 上先安装[桌面工具](../linux.md)。

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` 检查格式并运行离线测试，`npm run smoke` 用模拟画面启动隔离的图形测试，`npm run pack` 生成解包应用，`npm run dist` 制作安装包。`npm run test:local -- ollama` 用示例截图测试本地模型。`npm run test:gemini` 调用真实 API，可能收费。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky 是独立项目，依据 [MIT 许可证](../../LICENSE) 使用、修改或派生。无需 Opensky 账号或私有后端。第三方模型、工具和托管服务遵循各自条款。[基准测试鸣谢](../../demo/README.md#credits)。

© 2026 Saad Kamal
