[← ቋንቋዎች](README.md) · አማርኛ · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — ለOpenAI Skydive ምርጡ ክፍት ምንጭ አማራጭ

**Opensky በmacOS፣ Windows እና Linux ላይ የሚሠራ ነፃ የAI ረዳት ነው።** መተግበሪያዎችን እንዲከፍት፣ እንዲጫን ወይም በተለያዩ መስኮቶች እንዲጽፍ በድምፅ ወይም በጽሑፍ ይጠይቁት። [ChatGPT](#connections)ን በCodex በኩል ወይም [Gemini Live](#connections)ን ይጠቀሙ። ያለ በይነመረብ ለመሥራት [Ollama](#local) እና [Whisper](#local)ን ይምረጡ።

**[ማውረድ](#download)** · [በድምፅ መግዛት · 33 s](https://saadkamal.github.io/opensky/#demo) · [የመጀመሪያ ማዋቀር](#quick-start) · [Opensky እና OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="በድምፅ መግዛት · 33 s"></a>
</p>

**“የገዢዎችን አስተያየት ልታሳየኝ ትችላለህ?”** Opensky በሮዝ ካሜራው ገጽ ላይ ያለው ብቸኛው አስተያየት ስለ ነጩ ካሜራ መሆኑን ጠቁሟል።

[የአካባቢ ትዕዛዞች](#commands) · [ግንኙነት መምረጥ](#connections) · [በኮምፒውተርዎ ላይ ሞዴል ማስኬድ](#local) · [የምላሽ ፍጥነት](#latency) · [ወጪ](#costs) · [ከምንጭ ኮድ መገንባት](#build-from-source)

<a id="download"></a>

## ማውረድ

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| ስርዓት | ማውረድ | መጫን |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG ይክፈቱና Openskyን ወደ **Applications** ይጎትቱ። |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | `Setup.exe` ያስኪዱ። ZIP ከመረጡ ሙሉ ማኅደሩን ፈትተው `Opensky.exe` ይክፈቱ። |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | [የዴስክቶፕ መሣሪያዎችን](../linux.md) ይጫኑ፣ ፋይሉን ይፍቱና `./opensky` ያስኪዱ። ለAppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

የMac እና Windows ጥቅሎች በዲጂታል ተፈርመዋል። Apple የMac ፕሮግራሙንና የዲስክ ምስሉን አረጋግጧል። X11 ላይ `xdotool` ያስፈልጋል። Omarchy ላይ ተንሳፋፊ አሞሌና አቋራጮችን ለማዘጋጀት የHyprland መመሪያውን ይከተሉ። Hyprland አንድ ንቁ ማሳያ ይጠይቃል።

[GNOME / Wayland](../linux.md#gnome-on-wayland)

ዝማኔዎችን በትሬው ውስጥ ወይም በ**Settings → More → Updates** ይፈልጉ። Opensky አዲስ ስሪቶችን በቀን አንዴ ከGitHub ያወርዳል፣ ሲዘጉትም ይጭናቸዋል። `tar.gz` ፋይሉን እራስዎ ያዘምኑ።

<a id="quick-start"></a>

## የመጀመሪያ ማዋቀር

1. Openskyን ይክፈቱና ማዋቀሩን ይከተሉ። ማይክሮፎንዎን ይሞክራል፣ AI እንዲመርጡ ይረዳዎታል፣ የሚያስፈልገውንም ፈቃድ ይጠይቃል።
2. መለያ የለዎትም? **Decide later**ን ይምረጡና ማዋቀሩን ይጨርሱ። ከዚያ በአሞሌው ውስጥ `label ሰላም` ብለው ይጻፉና <kbd>Enter</kbd>ን ይጫኑ። መለያ ጽሑፍ ለአጭር ጊዜ ይታያል። [`open downloads`](../commands.md) የውርዶች አቃፊዎን ይከፍታል።
3. Opensky አንድ ነገር ከመላኩ፣ ከመግዛቱ፣ ከመሰረዙ፣ ከማዛወሩ ወይም ከመቅዳቱ በፊት ይጠይቃል። **Allow**ን ይጫኑ ወይም ይናገሩ። ለመክፈል ወይም ለመሰረዝ ጠቅ ማድረግ ወይም ቁልፎቹን መጫን አለብዎት።

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

ድምፅ በMac እና Windows ላይ ተካቷል። እዚያ ንግግርዎ በነባሪ በኮምፒውተርዎ ላይ ወደ ጽሑፍ ይቀየራል። በቀጥታ ውይይት ድምፅዎ ወደዚያ AI ይሄዳል። **Turn speech into text on this computer** ከጠፋ፣ በLinux መጀመሪያ ላይ እንደሚሆነው፣ ChatGPTም በቀጥታ ይሰማዎታል። ከመናገርዎ በፊት **Settings → Voice**ን ይመልከቱ። ማይክሮፎኑ ከጠፋ **Settings → Access**ን ይክፈቱ።

### የእርስዎን ቋንቋ ይጠቀሙ

**Settings → Voice → Language** ይክፈቱ። ቋንቋ ለመቀየር **Automatic**፣ ለአጭር ትዕዛዝና ምላሽ አማርኛ ይምረጡ። `ወደ ታች ሸብልል` ያለ ሞዴል ይሸብልላል። ረዘም ያለ ጥያቄ አማርኛ የሚረዳ ሞዴል ይፈልጋል።

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## የአካባቢ ትዕዛዞች

| ትዕዛዝ | ውጤት |
| --- | --- |
| `open calculator` · `open files` · `open browser` | የሚገኝ መተግበሪያ ይከፍታል። |
| `scroll down` · `scroll up 400` | ከጠቋሚው በታች ይሸብልላል። |
| `click` | ጠቋሚው ያለበትን ይጫናል። Enter ተጠቅመው ይላኩ። |
| `type Hello` | በንቁው ፕሮግራም «Hello» ይጽፋል። |
| `press primary+a` | Mac ላይ Command+A፣ Windows እና Linux ላይ Ctrl+A ይልካል። |
| `label ሰላም` · `label Look here` | ለጊዜው ጽሑፍ ያሳያል። |
| `screenshot` | በቅንጥብ ሰሌዳው ላይ የማያ ገጽ ምስል ይተካል። |
| `record 3` | ድምፅ የሌለው WebM በMovies ወይም Videos ይቆጥባል። 1–15 ሰከንድ ይምረጡ። |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

ከመጻፍዎ በፊት ልቀት ለማቆም ከአሞሌው ወይም ከትሪው **Stop** ይጫኑ። <kbd>Esc</kbd> አቋራጭ ከሠራ ሥራውን ያቆማል፣ በሰከንድ ውስጥ ዳግም መጫን አሞሌውን ይደብቃል። Hyprland ላይ [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) ያዋቅሩ ወይም `opensky --stop` ያስኪዱ። የተፈጸመ ጠቅታ ወይም ጽሑፍ በዚህ አይመለስም።

## በድምፅ መግዛት

በማሳያው Opensky በJB Hi-Fi ሮዝ Instax Mini 13 አግኝቶ የገዢዎችን አስተያየት ከፈተ፣ ሲጠየቅም ካሜራውን ወደ ቅርጫት ጨመረ። በLinux ላይ በGPT-6.3 Astra እና **Fast** ሙከራው 73 ሰከንድ ወሰደ። የቪዲዮው እረፍቶች ተቆርጠዋል፣ ትረካና ሙዚቃ ተጨምሯል።

[![በድምፅ መግዛት · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**በድምፅ መግዛት · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → አዲስ የዴስክቶፕ ዳራ](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → አዲስ የዴስክቶፕ ዳራ**](https://saadkamal.github.io/opensky/#stargazing)

### የOpensky መስኮቶች

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky እና OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ማውረድ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| ግንኙነት መምረጥ | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ወጪ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT ያስፈልገኛል?** አይ። አብረው የተካተቱት ትዕዛዞች ያለ መለያ ይሠራሉ። የደመና አገልግሎቶች ክፍያ ሊጠይቁ ይችላሉ።

**ያለ በይነመረብ በድምፅ ማዘዝ እችላለሁ?** አዎ። **Keep it on this Mac** / **this PC** — ከአንድ የ1.9 GB ማውረድ በኋላ የግል እና ነጻ ነው። [በኮምፒውተርዎ ላይ ሞዴል ማስኬድ](#local)

**ምን ብዬ መጠየቅ እችላለሁ?** “ማይክሮፎኑን የማጠፊያ ቁልፍ አሳየኝ።”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## ግንኙነት መምረጥ

| **Settings → Your AI** | ግንኙነት መምረጥ |
| --- | --- |
| **Use ChatGPT** | የChatGPT ዕቅድዎን ይጠቀማል። |
| **Keep it on this Mac** / **this PC** | ከአንድ የ1.9 GB ማውረድ በኋላ የግል እና ነጻ ነው። |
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

## በኮምፒውተርዎ ላይ ሞዴል ማስኬድ

- **Keep it on this Mac** / **this PC** — ከአንድ የ1.9 GB ማውረድ በኋላ የግል እና ነጻ ነው።
- **Connect your own server** — በLinux ላይ ወይም ለራስዎ ሞዴል ሰርቨር ያስጀምሩና አድራሻውን ያስገቡ። በLinux ላይ ድምፅ Whisperን ይፈልጋል።

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## ግላዊነት

Gemini Live እና MiniCPM Live ጸጥ ሲሉም ድምፅና ዋና ማያ ያጋራሉ። MiniCPM በዚሁ ኮምፒውተር ያከናውናል። ሲቋረጥ ጊዜያዊ ፋይሎች ሊቀሩ ይችላሉ። **Start listening when Opensky opens** ሲከፈት ወዲያው መጋራት ይጀምራል። የግል መስኮቶችን ይዝጉና እርምጃዎችን ይመልከቱ። ሞዴል የተሳሳተ መስኮት ሊመርጥ ወይም የገጽ ጽሑፍን ትዕዛዝ ሊመስለው ይችላል።

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## የምላሽ ፍጥነት

በሙከራ ማያ ገጽ ንግግር መካከል ቀለሙ ከሰማያዊ ወደ ቀይ ተለወጠ። ስምንቱም ምላሾች ቀይ አሉ። መካከለኛው የግንኙነት እና ከድምፅ መጨረሻ እስከ እርምጃ ጥያቄ ጊዜ በGemini 4 Live 0.83 እና 1.31 s፣ በOpenRouter Gemini 3.8 Live 3.47 እና 1.16 s ነበር። ጠቅታው አልተቆጠረም። Gemini Live [በሰከንድ አንድ ምስል](https://aistudio.google.com/docs/live-api/capabilities#sending-video) ይልካል። [Skydive](https://learn.chatgpt.com/docs/features/skydive) ሙከራ ለውጥን ከማየት እስከ ጠቅታ ይለካል።

48 GB ባለው M3 Max ላይ ዝግጁ Whisper ከመጨረሻ ድምፅ እስከ ማሸብለል 369 ms፣ ሲደገም 309 ms ወሰደ። ምስል አላስፈለገም። ክፍት አሞሌ ላይ የ20 `label` ሙከራዎች መካከለኛ 7.7 ms ነበር። ሰንጠረዡ ለእያንዳንዱ ሞዴል ሰባት ሙከራዎችን ከምስል እስከ ምልክት ፍተሻ ይቆጥራል። MiniCPM አዲሱን ቀለም 6/6 ጊዜ በ1.31 s መካከለኛ ጊዜ ተናገረ። ሌላ ሙከራ Memory Saver የማስታወሻ ጫፍን ከ11.47 ወደ 9.89 GiB ቀንሷል።

| የምስል ሞዴል | መካከለኛ ጊዜ | ትክክለኛ ምልክቶች |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## ወጪ

Opensky ነፃ ነው። የአካባቢ ትዕዛዝና ሞዴል የAPI ክፍያ የላቸውም። ChatGPT የCodex ድርሻን ይጠቀማል። ግምቱ በUSD ሲሆን በሰዓት 30 ባለ6 ሰከንድ ትዕዛዝ፣ በትዕዛዝ አንድ እርምጃና ክትትል፣ በሦስት ትዕዛዝ አዲስ ክፍለ ጊዜ ይቆጥራል። የGemini Live ረድፎች መጋራት በቆየበት ጊዜ ይለያሉ።

| ግንኙነት | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## ችግር መፍታት

ድምፅ በMac እና Windows ላይ ተካቷል። እዚያ ንግግርዎ በነባሪ በኮምፒውተርዎ ላይ ወደ ጽሑፍ ይቀየራል። በቀጥታ ውይይት ድምፅዎ ወደዚያ AI ይሄዳል። **Turn speech into text on this computer** ከጠፋ፣ በLinux መጀመሪያ ላይ እንደሚሆነው፣ ChatGPTም በቀጥታ ይሰማዎታል። ከመናገርዎ በፊት **Settings → Voice**ን ይመልከቱ። ማይክሮፎኑ ከጠፋ **Settings → Access**ን ይክፈቱ። [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## ከምንጭ ኮድ መገንባት

ፕሮግራሙ፣ ፈተናዎቹና ጥቅሎቹ በCodex ውስጥ በ[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ተገንብተዋል።

Node.js 24 እና npm ይጠቀሙ። በLinux በቅድሚያ [የዴስክቶፕ መሣሪያዎችን](../linux.md) ይጫኑ።

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

ለቅርጸትና ከመስመር ውጭ ፍተሻ `npm run check`፣ ለግራፊክስ `npm run smoke`፣ ለአካባቢ ሞዴል `npm run test:local -- ollama` ያስኪዱ። `npm run pack` እና `npm run dist -- --publish never` ጥቅሎችን ይገነባሉ። `npm run test:gemini` የAPI ወጪ ሊኖረው ይችላል።

## አስተዋጽኦ እና ፈቃድ

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky በMIT ፈቃድ ያለ ገለልተኛ ፕሮጀክት ነው። መጠቀም፣ መለወጥና ቅጂ መፍጠር ይችላሉ። የOpensky መለያ ወይም የግል አገልጋይ አያስፈልግም። የሌሎች ሞዴሎችና አገልግሎቶች የራሳቸው ውሎች አሏቸው። የቅጂ መብት 2026 Saad Kamal እና የOpensky አስተዋጽኦ አድራጊዎች።
