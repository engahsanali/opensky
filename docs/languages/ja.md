[← 言語一覧](README.md) · 日本語 · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive に代わる最高のオープンソースアプリ

**Opensky は macOS、Windows、Linux で使える無料のデスクトップ AI エージェントです。** 音声やテキストで頼むと、アプリを開いたり、複数のウィンドウをまたいでクリックや文字入力をしたりできます。Codex 経由で [ChatGPT](#connections) を使うことも、[Gemini Live](#connections) を選ぶこともできます。[Ollama](#local) と [Whisper](#local) を組み合わせればオフラインでも動作します。

**[ダウンロード](#download)** · [音声で買い物 · 33 秒](https://saadkamal.github.io/opensky/#demo) · [クイックスタート](#quick-start) · [Opensky と OpenAI Skydive の違い](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="音声で買い物 · 33 秒"></a>
</p>

**「レビューを見せてくれる？」** Opensky はピンクのカメラのページでレビューを1件見つけ、白いモデルについての投稿だと教えてくれます。

[接続先とモデル](#connections) · [ローカルで動かす](#local) · [応答速度](#latency) · [料金](#costs) · [ソースからビルド](#build-from-source)

<a id="download"></a>

## ダウンロード

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

更新はトレイまたは **Settings → More → Updates** から確認できます。Opensky は 1 日 1 回 GitHub から新しいバージョンを取得し、終了時にインストールします。`tar.gz` 版は手動で更新してください。

| OS | ダウンロード | インストール |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG を開き、Opensky を **Applications** にドラッグします。 |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | セットアップを実行します。ZIP の場合はフォルダー全体を展開し、`Opensky.exe` を開きます。 |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage の場合 `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [デスクトップ用ツール](../linux.md)を導入し、展開したフォルダーで `./opensky` を実行します。 |

Mac と Windows の配布物は署名済みです。Mac のアプリとディスクイメージは Apple の公証も済んでいます。X11 では `xdotool` が必要です。Omarchy / Hyprland では、ディスプレイを 1 台だけ有効にしてください。

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## 音声で買い物

JB Hi-Fi でピンクの Instax Mini 13 を探し、レビューを開いて、指定したカメラをカートに入れるよう頼みました。操作は購入前に止めています。字幕付きのデモは 33 秒です。Linux で ChatGPT と GPT-6.3 Astra の **Fast** を使った実際の実行は 73 秒で、動画では待ち時間を短縮し、合成音声と音楽を追加しました。[MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![音声で買い物](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![デスクトップのデモ · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁紙](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[デスクトップのデモ · 3 分 40 秒 · 2048 → LibreOffice → Excalidraw → 壁紙](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## クイックスタート

1. Opensky を開き、セットアップに沿って進みます。マイクを試し、AI を選び、必要な許可を設定できます。
2. アカウントがない場合は **Decide later** を選び、セットアップを最後まで進めます。次にバーに `label こんにちは` と入力して <kbd>Enter</kbd> を押すと、ラベルが少しのあいだ表示されます。[`open downloads`](../commands.md) でダウンロードフォルダーが開きます。
3. 送信、購入、削除、移動、録画の前には Opensky が確認します。**Allow** を押すか、声で伝えます。支払いと削除にはクリックかキー操作が必要です。

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac と Windows では音声機能が含まれています。標準では、話した内容はお使いのパソコンで文字になります。ライブ会話では、声がその AI に送られます。**Turn speech into text on this computer** がオフのときは ChatGPT も声を直接聞きます。Linux では最初オフです。話す前に **Settings → Voice** を確認してください。マイクがオフの場合は **Settings → Access** を開きます。

> [!IMPORTANT]
> バーやトレイの **Stop** でセッションを終了できます。グローバルショートカットが有効なら <kbd>Esc</kbd> で作業を中断し、1 秒以内にもう一度押すとバーを隠せます。Hyprland では `opensky --stop` または <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> を設定します。**Gemini Live と MiniCPM Live は無音の間もマイクとメイン画面を共有します。** MiniCPM は端末内で処理します。**Start listening when Opensky opens** を有効にすると起動時から共有されます。機密情報のあるウィンドウは閉じ、操作を見守ってください。停止前に実行された操作は元に戻りません。

[Opensky · Security](../../SECURITY.md)

### 日本語で使う

**Settings → Voice → Language** の **Automatic** で言語を切り替えながら使えます。日本語を選ぶと短い発話と返答の言語を指定できます。`下にスクロールして` · `上にスクロール` · `電卓を開いて` · `ブラウザを開いて` を文字で入力するとモデルを呼ばずに実行できます。音声の対応言語は接続先により異なります。

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 画面紹介

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky と OpenAI Skydive の違い

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ダウンロード | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| 接続先とモデル | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [料金](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT は必要ですか？** いいえ。内蔵コマンドはアカウントなしで使えます。クラウドサービスには別途料金がかかる場合があります。

**オフラインでも音声で操作できますか？** はい。 **Keep it on this Mac** / **this PC** — 1.9 GB を一度ダウンロードすれば、無料で、データは外に出ません。 [ローカルで動かす](#local)

**どんなことを頼めますか？** 「ミュートボタンを指して。」

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## 接続先とモデル

| **Settings → Your AI** | 接続先とモデル |
| --- | --- |
| **Use ChatGPT** | お使いの ChatGPT プランを利用します。 |
| **Keep it on this Mac** / **this PC** | 1.9 GB を一度ダウンロードすれば、無料で、データは外に出ません。 |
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

## ローカルで動かす

- **Keep it on this Mac** / **this PC** — 1.9 GB を一度ダウンロードすれば、無料で、データは外に出ません。
- **Connect your own server** — Linux の場合や自分のモデルを使う場合は、サーバーを起動してアドレスを入力します。Linux で音声を使うには Whisper が必要です。

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## 応答速度

画面をいつ取得するか、複数のモデルが同じチェックボックスをなぜ外したか、ライブの音声や映像を試して分かったことを記事にまとめました。[技術記事](https://saadkamal.github.io/opensky/inside-opensky/)

元になった Skydive は操作中も画面と音声を追跡します。デスクトップの全機能を利用できる OpenAI の公開 API は見つかりませんでした。Gemini Live では操作中も情報を送れますが、動画は最大 1 fps なので画面の変化が届くまで最大約 1 秒かかります。Opensky は組み込みの指示を先に処理し、必要な場合に画面を取得します。

模擬デスクトップを発話の途中で青から赤にすると、2 モデル各 4 回の全試行で「赤」を選びました。音声の終わりから操作リクエストまでの中央値は Gemini 4 Live（Google）が 1.31 秒、Gemini 3.8 Live（OpenRouter）が 1.16 秒でした。接続はそれぞれ 0.83 秒、3.47 秒。合成音声と実 API を使い、クリック前に測定を止めています。

M3 Max、48 GB では起動済みの Whisper で「scroll down」が 369 ms、再試行は 309 ms で操作リクエストになりました。以下はメモリー内の画像から指定の位置を検証するまでの中央値と、7 個の部品への命中数です。外れた試行も時間に含みます。

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live は変化後の色を 6 回すべてで正答し、起動済みの状態で文字の応答は中央値 1.31 秒でした。別の計測で Studio の **Memory Saver** はサーバーの最大メモリーを 11.47 GiB から 9.89 GiB に抑えました。

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 料金

Opensky は無料で、組み込み指示とローカルモデルに API 料金はありません。ChatGPT は Codex の利用枠を使います。下表は発話 6 秒の指示を毎時 30 回、それぞれ操作 1 回と追加応答 1 回、3 指示ごとに新しいセッションとして試算した米ドル額です。Gemini Live は同じ 30 指示でも共有を続ける時間で変わります。

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## モデルを使わないコマンド

ライブで共有中なら **Stop** を押します。バーに `open calculator`、`open files`、`open browser` を入力してアプリを開けます。起動できるアプリはデスクトップの構成によります。`scroll down`、`scroll up 400`、`scroll down a little` はポインターの下をスクロールします。`next tab`、`zoom in`、`open downloads`、`select all`、`bold the selection` も試せます。

`click` は <kbd>Enter</kbd> で送信し、ポインターの位置をクリックします。`type Hello` は前面のアプリに文字を入力します。`press primary+a` は Mac で Command+A、Windows と Linux では Ctrl+A です。`label Look here` は一時的な目印になります。

`screenshot` はクリップボードを画面画像で置き換えます。`record 3` は音声のない WebM を Movies または Videos に保存します。範囲は 1〜15 秒です。Apple Silicon でバーを開いた状態で行った `label` の 20 回の試行では、送信から表示更新まで中央値 7.7 ms、95 パーセンタイル 10.1 ms でした。画面の再描画時間は含みません。

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## うまく動かないとき

Mac と Windows では音声機能が含まれています。標準では、話した内容はお使いのパソコンで文字になります。ライブ会話では、声がその AI に送られます。**Turn speech into text on this computer** がオフのときは ChatGPT も声を直接聞きます。Linux では最初オフです。話す前に **Settings → Voice** を確認してください。マイクがオフの場合は **Settings → Access** を開きます。 [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## ソースからビルド

開発とテスト、各 OS 向けのパッケージ作成には Codex の [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) を使いました。

Node.js 24 と npm を使います。Linux では先に[デスクトップ用ツール](../linux.md)を入れてください。

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` は書式とオフラインテスト、`npm run smoke` は合成画面を使う GUI テスト、`npm run pack` は未梱包アプリのビルド、`npm run dist` は配布物の作成です。`npm run test:local -- ollama` でローカル画像モデルを計測できます。`npm run test:gemini` は実 API に接続するため料金がかかる場合があります。

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky は独立したプロジェクトです。[MIT ライセンス](../../LICENSE)で使用、改変、フォークできます。Opensky 独自のアカウントやバックエンドは不要です。外部サービスやモデルの利用条件、[計測のクレジット](../../demo/README.md#credits)も確認できます。

© 2026 Saad Kamal
