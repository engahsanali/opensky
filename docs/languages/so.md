[← Luqadaha](README.md) · Soomaali · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Beddelka ugu fiican ee OpenAI Skydive ee koodhkiisu furan yahay

**Opensky waa kaaliye AI oo bilaash ah oo ku shaqeeya macOS, Windows iyo Linux.** Cod ama qoraal ku weydii inuu furo barnaamijyo, gujiyo badhamo ama wax ku qoro daaqado kala duwan. Adeegso [ChatGPT](#connections) adigoo maraya Codex ama dooro [Gemini Live](#connections). Si aad u shaqayso internet la’aan, adeegso [Ollama](#local) iyo [Whisper](#local).

**[Soo dejiso](#download)** · [Cod ku dukaamayso · 33 s](https://saadkamal.github.io/opensky/#demo) · [Bilowga](#quick-start) · [Isbarbardhigga Opensky iyo OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Cod ku dukaamayso · 33 s"></a>
</p>

**“Ma i tusi kartaa faallooyinka macaamiisha?”** Opensky wuxuu ogaadaa in faallada keliya ee ku jirta bogga kamaradda casaanka khafiifka ah ay ku saabsan tahay nooca cad.

[Amarrada gudaha](#commands) · [Dooro isku xidhka](#connections) · [Moodeellada gudaha](#local) · [Xawaaraha jawaabta](#latency) · [Kharashyada](#costs) · [Ka dhis koodhka isha](#build-from-source)

<a id="download"></a>

## Soo dejiso

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Nidaamka | Soo dejiso | Rakibidda |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Fur DMG, kadib Opensky u jiid galka **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Socodsii `Setup.exe`. Haddii aad ZIP adeegsato, soo saar galka oo dhan kadib fur `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Rakib [qalabka shaashadda](../linux.md), fur xidhmada, kadib socodsii `./opensky`. Si aad u socodsiiso AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Xidhmooyinka Mac iyo Windows waa la saxeexay. Apple waxay ansixisay barnaamijka Mac iyo sawirka diskiisa. X11 wuxuu adeegsadaa `xdotool`. Omarchy, ka eeg hagaha Hyprland sida loo sabbeeyo baarka loona dejiyo furayaasha gaagaaban. Hyprland wuxuu u baahan yahay hal shaashad oo shaqaynaysa.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Ka raadi cusboonaysiinta tray-ga ama **Settings → More → Updates**. Opensky wuxuu maalintii hal mar GitHub ka soo qaataa noocyada cusub, wuxuuna rakibaa markaad xirto. Adigu cusboonaysii `tar.gz`.

<a id="quick-start"></a>

## Bilowga

1. Fur Opensky oo raac habaynta. Waxay tijaabisaa makarafoonka, kaa caawisaa inaad doorato AI, oo weydiisataa oggolaanshaha ay u baahan tahay.
2. Akoon ma lihid? Dooro **Decide later** oo dhammaystir habaynta. Kadib qor `label Salaan` baarka oo riix <kbd>Enter</kbd>. Calaamad ayaa muddo kooban soo muuqata. [`open downloads`](../commands.md) wuxuu furaa galka Downloads.
3. Opensky wuu ku weydiiyaa ka hor inta uusan wax dirin, iibsan, tirtirin, dhaqaajin ama duubin. Riix ama dheh **Allow**. Si aad wax u bixiso ama u tirtirto waa inaad gujiso ama riixdo furayaasha.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Codku wuu ku jiraa Mac iyo Windows. Halkaas, hadalkaaga caadi ahaan waxaa loo beddelaa qoraal kombiyuutarkaaga gudihiisa. Wada hadalka tooska ah, codkaagu wuxuu tagaa AI-gaas. ChatGPT sidoo kale si toos ah ayuu kuu maqlaa haddii **Turn speech into text on this computer** damsan yahay, sida uu bilowga ku yahay Linux. Eeg **Settings → Voice** ka hor intaadan hadlin. Haddii makarafoonku damsan yahay, fur **Settings → Access**.

### Afkaaga isticmaal

Fur **Settings → Voice → Language**. **Automatic** ayaa afafka isu beddela, ama dooro Soomaali amarrada gaagaaban iyo jawaabaha. Qor `Hoos u rog` si aad hoos ugu rogto adigoon adeegsan moodeel. Su’aalaha adag waxay u baahan yihiin moodeel afka fahmaya.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Amarrada gudaha

| Amar | Natiijo |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Fur barnaamij la heli karo. |
| `scroll down` · `scroll up 400` | Rog bogga ku hoos jira fallaarta jiirka. |
| `click` | Guji meesha fallaartu taagan tahay. Ku dir Enter. |
| `type Hello` | Ku qor “Hello” daaqadda shaqaynaysa. |
| `press primary+a` | Dir Command+A Mac-ga ama Ctrl+A Windows iyo Linux. |
| `label Salaan` · `label Look here` | Shaashadda ku muuji qoraal ku meel gaar ah. |
| `screenshot` | Ku beddel waxa ku jira kilibboodhka sawirka shaashadda. |
| `record 3` | Ku kaydi WebM aan cod lahayn Movies ama Videos. Dooro 1–15 ilbiriqsi. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Dooro **Stop** baarka ama saxanka nidaamka si aad u joojiso gudbinta ka hor intaadan amar gudaha ah qorin. Hal riix oo <kbd>Esc</kbd> ah wuxuu joojiyaa hawsha haddii furaha guud shaqeeyo. Riixidda labaad ilbiriqsiga gudihiis waxay qarisaa baarka. Hyprland ku deji [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) ama socodsii `opensky --stop`. Gujin ama qoraal dhacay dib ugama noqdaan.

## Cod ku dukaamayso

Bandhiggu wuxuu tusayaa Opensky oo JB Hi-Fi ka helaya Instax Mini 13 casaan khafiif ah, furaya faallooyinka, dabadeedna ku daraya dambiisha marka la codsado. Tijaabada Linux, GPT-6.3 Astra iyo **Fast** waxay qaadatay 73 ilbiriqsi. Hakadyada waa la jaray, cod iyo muusigna waa lagu daray.

[![Cod ku dukaamayso · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Cod ku dukaamayso · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → sawir cusub oo shaashadda ah](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → sawir cusub oo shaashadda ah**](https://saadkamal.github.io/opensky/#stargazing)

### Daaqadaha Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Isbarbardhigga Opensky iyo OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Soo dejiso | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Dooro isku xidhka | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Kharashyada](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ma u baahanahay ChatGPT?** Maya. Amarada ku dhex jira barnaamijka waxay shaqeeyaan xisaab la’aan. Adeegyada daruurta waxaa laga yaabaa inay lacag dheeraad ah kaa qaadaan.

**Cod ma ku amri karaa anigoon internet haysan?** Haa. **Keep it on this Mac** / **this PC** — Gaar iyo bilaash kadib hal soo dejin oo 1.9 GB ah. [Moodeellada gudaha](#local)

**Maxaan weydiin karaa Opensky?** “I tus badhanka lagu damiyo makarafoonka.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Dooro isku xidhka

| **Settings → Your AI** | Dooro isku xidhka |
| --- | --- |
| **Use ChatGPT** | Waxay isticmaashaa qorshahaaga ChatGPT. |
| **Keep it on this Mac** / **this PC** | Gaar iyo bilaash kadib hal soo dejin oo 1.9 GB ah. |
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

## Moodeellada gudaha

- **Keep it on this Mac** / **this PC** — Gaar iyo bilaash kadib hal soo dejin oo 1.9 GB ah.
- **Connect your own server** — Linux, ama moodalkaaga gaarka ah, bilow server oo geli cinwaankiisa. Codka Linux wuxuu u baahan yahay Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Asturnaanta

Gemini Live iyo MiniCPM Live waxay wadaagaan makarafoonka iyo shaashadda weyn xilliga aamusnaanta. MiniCPM gudaha ayuu ku farsameeyaa xogta, faylal ku meel gaar ahna way hadhi karaan marka uu burburo. **Start listening when Opensky opens** wuxuu wadaagga bilaabaa marka Opensky furmo. Xidh daaqadaha gaarka ah oo la soco fal kasta. Moodeelku wuu khaldi karaa bartilmaameedka ama qoraalka bogga ayuu amar u qaadan karaa. Adeeg gudaha ahi si toos ah uguma wareego daruurta.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Xawaaraha jawaabta

Tijaabo shaashad la matalay, midabka buluugga ah waxaa hadalka dhexdiisa loo rogay casaan. Siddeedda jawaaboodba casaan ayay sheegeen. Waqtiyada dhexe ee isku xidhka iyo hadalka dhammaadkiisa ilaa amarka koowaad waxay ahaayeen 0.83 iyo 1.31 s Gemini 4 Live, 3.47 iyo 1.16 s Gemini 3.8 Live ee OpenRouter. Gujinta lama tirin. Gemini Live wuxuu diraa ugu badnaan [hal sawir ilbiriqsigiiba](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Tijaabada [Skydive](https://learn.chatgpt.com/docs/features/skydive) waxay cabbirtaa aragtida isbeddelka ilaa gujinta.

M3 Max oo 48 GB RAM leh, Whisper oo diyaar ah wuxuu amarka rogista ku jawaabay 369 ms laga bilaabo codka ugu dambeeya. Ku celintu 309 ms ayay ahayd. Sawir looma baahnayn. `label` wuxuu 20 tijaabo ku qaatay waqti dhexe oo 7.7 ms iyadoo baarku furan yahay. Jadwalku wuxuu tirinayaa toddoba isku day moodeelkiiba laga bilaabo sawirka ku jira xusuusta ilaa hubinta calaamadda. MiniCPM wuxuu midabka cusub gartay lix jeer, jawaabtuna waxay qaadatay 1.31 s. Tijaabo kale Memory Saver wuxuu xusuusta ugu badan ka dhimay 11.47 ilaa 9.89 GiB.

| Moodeel sawir | Waqtiga dhexe | Calaamadaha saxda ah |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Kharashyada

Opensky waa bilaash. Amarrada iyo moodeellada gudaha ma laha kharash API. ChatGPT wuxuu isticmaalaa qoondada Codex. Qiyaasta USD waa 30 amar oo midkiiba lix ilbiriqsi yahay saacaddii, hal fal iyo daba-gal amar kasta, iyo kalfadhi cusub saddexdii amarba. Labada saf ee Gemini Live waxay ku kala duwan yihiin muddada wadaagista iyadoo tirada amaradu isku mid tahay.

| Isku xidhka | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Xallinta ciladaha

Codku wuu ku jiraa Mac iyo Windows. Halkaas, hadalkaaga caadi ahaan waxaa loo beddelaa qoraal kombiyuutarkaaga gudihiisa. Wada hadalka tooska ah, codkaagu wuxuu tagaa AI-gaas. ChatGPT sidoo kale si toos ah ayuu kuu maqlaa haddii **Turn speech into text on this computer** damsan yahay, sida uu bilowga ku yahay Linux. Eeg **Settings → Voice** ka hor intaadan hadlin. Haddii makarafoonku damsan yahay, fur **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Ka dhis koodhka isha

Barnaamijka, tijaabooyinka iyo xidhmooyinka waxaa lagu sameeyay [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) gudaha Codex.

Isticmaal Node.js 24 iyo npm. Linux marka hore ku rakib [qalabka shaashadda](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` wuxuu tijaabiyaa qaabka iyo koodhka internet la’aan. `npm run smoke` waa tijaabo muuqaal oo gooni ah, `npm run test:local -- ollama` na wuxuu hubiyaa moodeelka gudaha. `npm run pack` iyo `npm run dist -- --publish never` waxay dhisaan xidhmooyinka. `npm run test:gemini` wuxuu yeelan karaa kharash API.

## Wax ku biirinta iyo shatiga

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky waa mashruuc madaxbannaan oo leh shatiga MIT. Waad adeegsan kartaa, beddeli kartaa, nuqulkaagana samayn kartaa. Akoon Opensky ama seerfar gaar ah looma baahna. Adeegyada iyo moodeellada kale waxay leeyihiin shuruudahooda. Xuquuqda daabacaadda 2026 Saad Kamal iyo wax ku biiriyeyaasha Opensky.
