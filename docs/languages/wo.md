[← Làkk yi](README.md) · Wolof · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Porogaraam bi gën ci yi man a wuutu OpenAI Skydive te seen kóod ubbeeku

**Opensky ndimbal la bu AI bu ñuy jëfandikoo ci macOS, Windows ak Linux te doo fey dara.** Waxal walla nga bind ngir mu ubbi porogaraam yi, bës ci butoŋ yi te bind ci palanteer yu wuute. Jëfandikool [ChatGPT](#connections) jaarale ko ci Codex walla tànnal [Gemini Live](#connections). Boo amul internet, jëfandikool [Ollama](#local) ak [Whisper](#local).

**[Yebbil Opensky](#download)** · [Jënd ak sa baat · 33 s](https://saadkamal.github.io/opensky/#demo) · [Tàmbali liggéey](#quick-start) · [Wuute gi nekk ci diggante Opensky ak OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Jënd ak sa baat · 33 s"></a>
</p>

**“Mën nga ma won li jëndkat yi wax?”** Opensky gis na ne benn xalaat bi ci xëtu kamera bu ros bi, ci kamera bu weex bi lañu koy wax.

[Ndigeel yi dox ci ordinatër bi](#commands) · [Tànnal jokkoo](#connections) · [Model yi dox ci ordinatër bi](#local) · [Gaawaayu tontu](#latency) · [Njëg](#costs) · [Defar Opensky ak kóod bi](#build-from-source)

<a id="download"></a>

## Yebbil Opensky

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistem | Yebbil Opensky | Samp |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Ubbil DMG te diri Opensky ci **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Tambalil `Setup.exe`. Soo tànnee ZIP, génnel dosiye bi bépp te ubbi `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Sampal [jumtukaayi biro bi](../linux.md), génne dencukaay yi te tambali `./opensky`. Ngir tàmbali AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Ñu xaatim nañu pake Mac ak Windows yi. Apple nangu na porogaraamu Mac ak nataalu disk bi. X11 dafay jëfandikoo `xdotool`. Ci Omarchy toppal tegtalu Hyprland ngir barr bi toog ci kaw te nga tëral gàttal yi. Hyprland soxla na benn seetu buy dox.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Seetal yeesal yi ci tray bi walla ci **Settings → More → Updates**. Opensky dafay jël version yu bees yi ci GitHub benn yoon bés bu nekk, te dafa leen di samp boo ko tëjee. Yaw ci sa bopp yaay yeesal `tar.gz`.

<a id="quick-start"></a>

## Tàmbali liggéey

1. Ubbil Opensky te topp tëral gi. Dafay natt sa mikro, jàppale la nga tànn AI, te laaj ndigal yi mu soxla.
2. Amuloo kont? Tànnal **Decide later** te nga mottali tëral gi. Ginnaaw ga bindal `label Salaam` ci bar bi te bësal <kbd>Enter</kbd>. Benn etiket dina feeñ ab diir bu gàtt. [`open downloads`](../commands.md) dafay ubbi dosiye Downloads.
3. Opensky dafay laaj laataa muy yónnee, jënd, far, toxal walla enregistrer dara. Bësal walla nga wax **Allow**. Ngir fay walla far, danga wara klike walla bës caabi yi.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Baat bi mingi ci Mac ak Windows. Foofu, li ngay wax dafay nekk mbind ci sa ordinatëer, su fekkee soppiwoo ko. Ci waxtaan wu jub, sa baat dafay dem ci AI boobu. ChatGPT itam dina la dégg ci saasi su **Turn speech into text on this computer** fayee, ni mu nekke ci njàlbéen ci Linux. Xoolal **Settings → Voice** bala ngay wax. Su mikro bi fayee, ubbil **Settings → Access**.

### Jëfandikool sa làkk

Ubbil **Settings → Voice → Language**. Tànnal **Automatic** ngir soppi làkk walla tànn Wolof. Jéemal `Looy gis?` ak model bu dégg Wolof. Ndigeel yi ci suuf dañuy dox te soxlawuñu model.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Ndigeel yi dox ci ordinatër bi

| Ndigeel | Li muy def |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ubbil porogaraam bu am. |
| `scroll down` · `scroll up 400` | Yëngalal xët wi ci suufu màndarga souris bi. |
| `click` | Bës ci bérabu màndarga bi. Yónnee ak Enter. |
| `type Hello` | Bind “Hello” ci porogaraam buy dox. |
| `press primary+a` | Yónnee Command+A ci Mac walla Ctrl+A ci Windows ak Linux. |
| `label Salaam` · `label Look here` | Wone benn màndarga bu yàggul. |
| `screenshot` | Weccil li nga duppi ak nataalu seetu bi. |
| `record 3` | Denc WebM bu amul baat ci Movies walla Videos. Tànnal 1–15 saa. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Bësal **Stop** ci barr bi walla ci bérabu màndarga yi ngir taxawal séddoo laata ngay bind. <kbd>Esc</kbd> dafay taxawal liggéey su gàttal bi doxee. Bës ko beneen yoon ci benn saa ngir nëbb barr bi. Ci Hyprland, tëral [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) walla tambali `opensky --stop`. Li mu jëf ba noppi du dellu ginnaaw.

## Jënd ak sa baat

Ci wideo bi Opensky gis na Instax Mini 13 bu roos ci JB Hi-Fi, ubbi xalaati jëfandikukat yi, teg kamera bi ci pañe bi ba ñu ko ko waxee. Nattu bi ci Linux ak GPT-6.3 Astra ak **Fast** jël na 73 saa. Ñu wàññi négandiku yi, dolli leeral ak misik.

[![Jënd ak sa baat · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Jënd ak sa baat · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → nataalu biro bu bees](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → nataalu biro bu bees**](https://saadkamal.github.io/opensky/#stargazing)

### Palanteeri Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Wuute gi nekk ci diggante Opensky ak OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Yebbil Opensky | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Tànnal jokkoo | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Njëg](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Damaa soxla ChatGPT?** Déedéet. Ndigal yi ci porogaraam bi dañuy dox te soxlawuloo kont. Sarwiis yi ci internet mën nañu la laaj xaalis.

**Mën naa joxe ndigal ak sama baat su internet amul?** Waaw. **Keep it on this Mac** / **this PC** — Sutura la te amul fay, ginaaw yebb 1.9 GB benn yoon. [Model yi dox ci ordinatër bi](#local)

**Lan laa man a laaj Opensky?** “Won ma butoŋ bi ngay bës ngir fay mikro bi.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Tànnal jokkoo

| **Settings → Your AI** | Tànnal jokkoo |
| --- | --- |
| **Use ChatGPT** | Dafay jëfandikoo sa plan ChatGPT. |
| **Keep it on this Mac** / **this PC** | Sutura la te amul fay, ginaaw yebb 1.9 GB benn yoon. |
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

## Model yi dox ci ordinatër bi

- **Keep it on this Mac** / **this PC** — Sutura la te amul fay, ginaaw yebb 1.9 GB benn yoon.
- **Connect your own server** — Ci Linux, walla ngir sa modèle bopp, taalal serwër te bind adrees bi. Baat ci Linux dafa soxla Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Sutura

Gemini Live ak MiniCPM Live dañuy séddoo mikrofóŋ ak seetu bu njëkk bi doonte nga noppi. MiniCPM dafay liggéey ci ordinatër bi, te mën na bàyyi dencukaay yu ñu def ngir ab diir su daggee. **Start listening when Opensky opens** dina séddoo boo ubbee porogaraam bi. Tëjal palanteeri sutura te seet bépp jëf. Model bi mën na tànn bérab bu baaxul walla jàpp mbindu xët wi ni ndigeel.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Gaawaayu tontu

Ci nattu bi, melo bi soppeeku na ci baxa ba xonq ci diggu wax ji. Juróom ñetti tontu yi ñépp wax nañu xonq. Diiru jokkoo ak li dale ci jeexitu wax ji ba ci laaj jëf bu njëkk 0.83 ak 1.31 s ci Gemini 4 Live, 3.47 ak 1.16 s ci Gemini 3.8 Live bu OpenRouter. Ñu nattul diiru bës bi. Gemini mën na yónnee [benn nataal ci saa su nekk](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Nattu [Skydive](https://learn.chatgpt.com/docs/features/skydive) dafay natt gis soppiku ak bës.

Ci M3 Max bu am 48 GB, Whisper bu waaj na laaj yëngal xët wi 369 ms gannaaw baat bu mujj bi, 309 ms bi ñu ko defaatee. Soxlawul nataal. `label` am na diiru digg bu 7.7 ms ci 20 nattu. Tablo bi lim na juróom ñaari jéem ci model bu nekk, dale ci nataal ci memwaar ba ci seet màndarga. MiniCPM xam na melo mu bees juróom benni yoon ci juróom benn, 1.31 s ci digg. Ci beneen nattu Memory Saver wàññi na memwaar bu ëpp 11.47 ba 9.89 GiB.

| Model buy xam nataal | Diiru digg | Màndarga yu dal ci bérab bi |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Njëg

Opensky amul pey. Ndigeel ak model yi dox ci ordinatër bi amuñu peyu API. ChatGPT dafay jëfandikoo sa cér ci Codex. Njëgu USD yi dañuy lim 30 ndigeel yu 6 saa ci waxtu, benn jëf ak toppandoo ci ndigeel bu nekk, ak jokkoo bu bees ci ñetti ndigeel. Layi Gemini Live yi wuute nañu ci diiru séddoo.

| Jokkoo | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Saafara jafe-jafe

Baat bi mingi ci Mac ak Windows. Foofu, li ngay wax dafay nekk mbind ci sa ordinatëer, su fekkee soppiwoo ko. Ci waxtaan wu jub, sa baat dafay dem ci AI boobu. ChatGPT itam dina la dégg ci saasi su **Turn speech into text on this computer** fayee, ni mu nekke ci njàlbéen ci Linux. Xoolal **Settings → Voice** bala ngay wax. Su mikro bi fayee, ubbil **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Defar Opensky ak kóod bi

Defar nañu porogaraam bi, nattu yi ak pake yi ci Codex ak [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra).

Jëfandikool Node.js 24 ak npm. Ci Linux sampal [jumtukaayi biro bi](../linux.md) ba noppi.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Tambalil `npm run check` ngir nattu yu soxlawul internet, `npm run smoke` ngir nattu seetu bi, ak `npm run test:local -- ollama` ngir model ci ordinatër bi. `npm run pack` ak `npm run dist -- --publish never` dañuy defar pake yi. `npm run test:gemini` mën na indi peyu API.

## Wall ak sañ-sañ

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky liggéey bu moom boppam la ci sañ-sañu MIT. Mën nga ko jëfandikoo, soppi walla am sa royu bopp. Soxlawul kont Opensky walla server bu sutura. Model ak sarwiisi ñeneen am nañu seen sàrt. Sañ-sañu bind 2026 Saad Kamal ak ñi jàppale ci Opensky.
