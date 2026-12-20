[← 언어 목록](README.md) · 한국어 · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive를 대체할 최고의 오픈 소스 앱

**Opensky는 macOS, Windows, Linux에서 사용할 수 있는 무료 데스크톱 AI 에이전트입니다.** 음성이나 텍스트로 앱을 열거나 여러 창에서 버튼을 누르고 글자를 입력해 달라고 요청하세요. Codex를 통해 [ChatGPT](#connections)를 사용하거나 [Gemini Live](#connections)를 선택할 수 있습니다. [Ollama](#local)와 [Whisper](#local)를 함께 쓰면 인터넷 연결 없이도 작동합니다.

**[다운로드](#download)** · [음성으로 쇼핑하기 · 33초](https://saadkamal.github.io/opensky/#demo) · [빠른 시작](#quick-start) · [Opensky와 OpenAI Skydive 비교](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="음성으로 쇼핑하기 · 33초"></a>
</p>

**“리뷰 좀 보여 줄래?”** Opensky가 분홍색 카메라 페이지에서 리뷰를 하나 찾아, 흰색 모델에 대한 리뷰라고 알려 줍니다.

[연결과 모델 선택](#connections) · [로컬에서 실행하기](#local) · [응답 속도](#latency) · [비용](#costs) · [소스에서 빌드하기](#build-from-source)

<a id="download"></a>

## 다운로드

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

업데이트는 트레이나 **Settings → More → Updates**에서 확인하세요. Opensky는 하루에 한 번 GitHub에서 새 버전을 받고, 종료할 때 설치합니다. `tar.gz`는 직접 업데이트하세요.

| OS | 다운로드 | 설치 |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG를 열어 Opensky를 **Applications** 폴더로 끌어다 놓습니다. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | 설치 파일을 실행합니다. ZIP은 폴더 전체를 압축 해제한 뒤 `Opensky.exe`를 실행합니다. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage를 사용한다면 `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [데스크톱 도구](../linux.md)를 설치하고 압축을 푼 디렉터리에서 `./opensky`를 실행합니다. |

Mac과 Windows 다운로드 파일은 서명되었습니다. Apple은 Mac 앱과 디스크 이미지도 공증했습니다. Hyprland에서는 디스플레이를 하나만 활성화하세요. X11에는 `xdotool`이 필요합니다.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## 음성으로 쇼핑하기

저는 Opensky에 JB Hi-Fi에서 분홍색 Instax Mini 13을 찾고 리뷰를 연 다음 카메라를 장바구니에 담아 달라고 요청했습니다. 주문은 하지 않았습니다. 자막이 있는 영상은 33초입니다. Linux에서 ChatGPT와 GPT-6.3 Astra **Fast**로 실행하는 데 73초가 걸렸습니다. 영상에서는 대기 시간을 줄이고 합성 음성과 음악을 넣었습니다. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![음성으로 쇼핑하기](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![데스크톱 데모 · 3분 40초 · 2048 → LibreOffice → Excalidraw → 배경 화면](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[데스크톱 데모 · 3분 40초 · 2048 → LibreOffice → Excalidraw → 배경 화면](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## 빠른 시작

1. Opensky를 열고 설정을 따라 하세요. 마이크를 시험하고, AI 선택을 돕고, 필요한 권한을 요청합니다.
2. 계정이 없나요? **Decide later**를 선택하고 설정을 마치세요. 그런 다음 바에 `label 안녕하세요`를 입력하고 <kbd>Enter</kbd>를 누르면 레이블이 잠깐 나타납니다. [`open downloads`](../commands.md)는 다운로드 폴더를 엽니다.
3. Opensky는 무언가를 보내거나, 사거나, 지우거나, 옮기거나, 녹화하기 전에 물어봅니다. **Allow**를 누르거나 말하세요. 결제와 삭제는 클릭하거나 키를 눌러야 합니다.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac과 Windows에는 음성 기능이 포함되어 있습니다. 여기서는 기본적으로 말한 내용이 사용자의 컴퓨터에서 텍스트로 바뀝니다. 실시간 대화에서는 목소리가 해당 AI로 전송됩니다. **Turn speech into text on this computer**이 꺼져 있으면 ChatGPT도 목소리를 직접 듣습니다. Linux에서는 처음에 꺼져 있습니다. 말하기 전에 **Settings → Voice**를 확인하세요. 마이크가 꺼져 있으면 **Settings → Access**를 여세요.

> [!IMPORTANT]
> 명령 막대나 트레이의 **Stop**으로 세션을 종료합니다. 전역 단축키가 작동하면 <kbd>Esc</kbd>를 눌러 작업을 멈추고 1초 안에 다시 눌러 막대를 숨깁니다. Hyprland에서는 <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>에 `opensky --stop`을 연결할 수 있습니다. **Gemini Live와 MiniCPM Live는 말하지 않아도 마이크와 주 화면을 공유합니다.** MiniCPM은 로컬에서 처리합니다. **Start listening when Opensky opens**를 켜면 실행 즉시 공유가 시작됩니다. 개인 정보가 보이는 창을 닫고 작업을 지켜보세요. 이미 실행한 클릭이나 입력은 **Stop**으로 되돌릴 수 없습니다.

[Opensky · Security](../../SECURITY.md)

### 한국어로 사용하기

**Settings → Voice → Language**에서 **Automatic**으로 언어 전환을 허용하거나, 짧은 음성 명령과 답변에 한국어를 지정합니다. `아래로 스크롤해 줘` · `위로 스크롤` · `계산기 열어 줘` · `브라우저 열어 줘`를 입력하면 모델 호출 없이 실행할 수 있습니다. 복잡한 요청과 음성은 모델의 언어 지원에 따릅니다.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## 화면 둘러보기

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky와 OpenAI Skydive 비교

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| 다운로드 | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| 연결과 모델 선택 | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [비용](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT가 필요한가요?** 아니요. 기본 명령은 계정 없이 쓸 수 있습니다. 클라우드 서비스에는 별도 요금이 부과될 수 있습니다.

**오프라인에서도 음성으로 제어할 수 있나요?** 네. **Keep it on this Mac** / **this PC** — 1.9 GB를 한 번 내려받으면 무료이며 데이터가 밖으로 나가지 않습니다. [로컬에서 실행하기](#local)

**어떤 요청을 할 수 있나요?** “마이크 음소거 버튼을 가리켜 줘.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## 연결과 모델 선택

| **Settings → Your AI** | 연결과 모델 선택 |
| --- | --- |
| **Use ChatGPT** | 사용 중인 ChatGPT 요금제를 이용합니다. |
| **Keep it on this Mac** / **this PC** | 1.9 GB를 한 번 내려받으면 무료이며 데이터가 밖으로 나가지 않습니다. |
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

## 로컬에서 실행하기

- **Keep it on this Mac** / **this PC** — 1.9 GB를 한 번 내려받으면 무료이며 데이터가 밖으로 나가지 않습니다.
- **Connect your own server** — Linux에서 또는 직접 고른 모델을 쓰려면 서버를 실행하고 주소를 입력하세요. Linux에서 음성을 쓰려면 Whisper가 필요합니다.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## 응답 속도

앱이 화면을 캡처하는 시점, 여러 모델이 같은 체크박스를 놓친 이유, 실시간 오디오와 영상을 시험하며 알아낸 내용을 글로 정리했습니다. [개발 이야기](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive는 작업 중에도 화면과 소리를 관찰합니다. 제작 당시 저는 OpenAI의 전체 데스크톱 세션용 공개 API를 찾지 못했습니다. Gemini Live는 작업 중에도 오디오와 화면을 전송하지만 영상은 초당 한 프레임이어서 변화가 도착하는 데 최대 약 1초가 걸립니다. Opensky는 먼저 내장 명령을 확인하고 필요한 경우에만 화면을 캡처합니다.

모의 화면을 발화 도중 파란색에서 빨간색으로 바꿨을 때 두 모델이 각각 네 번 모두 빨간색을 골랐습니다. Gemini 4 Live의 연결 중앙값은 0.83초, 발화 종료부터 첫 동작 요청까지 1.31초입니다. Gemini 3.8 Live의 경우 3.47초, 1.16초입니다. 합성 음성과 실제 API를 사용했으며 클릭과 입력 이전에 계측을 마쳤습니다. Skydive의 클릭 속도와는 다른 지표입니다.

48 GB M3 Max에서 예열한 Whisper로 스크롤을 요청했을 때 369 ms, 두 번째는 309 ms가 걸렸습니다. 두 번 모두 화면 캡처를 생략했습니다. 아래 표는 화면의 일곱 컨트롤을 가리키는 데 걸린 중앙값과 명중 횟수입니다. 이미지가 메모리에 있는 상태에서 위치를 검증할 때까지 재며, 빗나간 시도도 포함했습니다.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live는 예열된 여섯 차례에 화면의 새 색을 맞혔습니다. 텍스트 응답 중앙값은 1.31초였습니다. 별도 세션에서 Studio **Memory Saver**는 측정된 서버 메모리 최고치를 11.47 GiB에서 9.89 GiB로 줄였습니다.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## 비용

Opensky는 무료입니다. 내장 명령과 로컬 모델에는 API 비용이 없으며 ChatGPT는 Codex 한도를 사용합니다. 표는 한 시간에 6초짜리 음성 명령 30개, 명령당 동작과 후속 응답 각각 하나, 세 명령마다 새 세션을 가정한 미국 달러 예상치입니다. Gemini Live의 두 행은 명령 수가 같고 화면과 음성을 공유해 둔 시간이 다릅니다.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## 내장 명령

화면과 마이크를 공유 중이라면 먼저 **Stop**을 누릅니다. 명령 막대에 `open calculator`, `open files`, `open browser`를 입력하면 환경에 맞는 앱이 열립니다. `scroll down`, `scroll up 400`, `scroll down a little`은 포인터 아래를 스크롤합니다.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection`도 지원합니다. `click`은 <kbd>Enter</kbd>로 제출하면 포인터 위치를 클릭하고, `type Hello`는 활성 앱에 입력합니다. `press primary+a`는 Mac의 Command+A, Windows와 Linux의 Ctrl+A입니다. `label Look here`는 임시 라벨을 표시합니다.

`screenshot`은 클립보드 내용을 화면 이미지로 바꿉니다. `record 3`은 무음 WebM을 Movies 또는 Videos에 저장하며 1~15초를 지정할 수 있습니다. Apple Silicon Mac에서 막대를 열고 20회 `label`을 실행한 결과 제출부터 오버레이 갱신까지 중앙값 7.7 ms, 95백분위수 10.1 ms였습니다. 실제 화면을 새로 그리는 시간은 제외했습니다.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## 문제 해결

Mac과 Windows에는 음성 기능이 포함되어 있습니다. 여기서는 기본적으로 말한 내용이 사용자의 컴퓨터에서 텍스트로 바뀝니다. 실시간 대화에서는 목소리가 해당 AI로 전송됩니다. **Turn speech into text on this computer**이 꺼져 있으면 ChatGPT도 목소리를 직접 듣습니다. Linux에서는 처음에 꺼져 있습니다. 말하기 전에 **Settings → Voice**를 확인하세요. 마이크가 꺼져 있으면 **Settings → Access**를 여세요. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## 소스에서 빌드하기

Codex의 [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)로 앱과 테스트를 작성하고 응답 속도를 개선하며 세 플랫폼용 배포 파일을 만들었습니다.

Node.js 24와 npm을 사용합니다. Linux에서는 먼저 [데스크톱 도구](../linux.md)를 설치합니다.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check`는 서식과 오프라인 테스트, `npm run smoke`는 모의 화면을 사용하는 격리 GUI 테스트, `npm run pack`은 설치 전 앱 검사, `npm run dist`는 배포 파일 생성입니다. `npm run test:local -- ollama`로 로컬 모델을 테스트할 수 있습니다. `npm run test:gemini`는 실제 API에 연결하므로 요금이 부과될 수 있습니다.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky는 독립 프로젝트로 [MIT 라이선스](../../LICENSE)에 따라 사용, 수정, 포크할 수 있습니다. Opensky 전용 계정과 비공개 백엔드는 필요 없습니다. 외부 모델과 도구, 서비스에는 자체 약관이 적용됩니다. [벤치마크 참여자](../../demo/README.md#credits).

© 2026 Saad Kamal
