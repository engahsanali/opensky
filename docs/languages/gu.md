[← ભાષાઓ](README.md) · ગુજરાતી · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive નો શ્રેષ્ઠ ઓપન સોર્સ વિકલ્પ

**Opensky એ macOS, Windows અને Linux માટે મફત AI સહાયક છે.** એપ ખોલવા, અલગ અલગ વિન્ડોમાં ક્લિક કરવા કે લખાણ ટાઇપ કરવા માટે બોલીને અથવા લખીને સૂચના આપો. Codex મારફતે [ChatGPT](#connections) વાપરો અથવા [Gemini Live](#connections) પસંદ કરો. ઇન્ટરનેટ વિના કામ કરવા [Ollama](#local) અને [Whisper](#local) વાપરો.

**[ડાઉનલોડ](#download)** · [બોલીને ખરીદી · 33 s](https://saadkamal.github.io/opensky/#demo) · [ઝડપી શરૂઆત](#quick-start) · [Opensky અને OpenAI Skydive ની સરખામણી](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="બોલીને ખરીદી · 33 s"></a>
</p>

**“રિવ્યૂ બતાવશો?”** ગુલાબી કેમેરાના પેજ પર એક જ રિવ્યૂ છે. Opensky ધ્યાન દોરે છે કે આ રિવ્યૂ સફેદ મૉડલનો છે.

[કનેક્શન અને મોડેલ](#connections) · [પોતાના કમ્પ્યુટર પર ચલાવો](#local) · [પ્રતિભાવની ઝડપ](#latency) · [ખર્ચ](#costs) · [સોર્સ કોડ પરથી બનાવો](#build-from-source)

<a id="download"></a>

## ડાઉનલોડ

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ટ્રેમાંથી અથવા **Settings → More → Updates** માં અપડેટ શોધો. Opensky દિવસમાં એક વાર GitHub પરથી નવી આવૃત્તિ મેળવે છે અને તમે તેને બંધ કરો ત્યારે ઇન્સ્ટોલ કરે છે. `tar.gz` તમે જાતે અપડેટ કરો.

| OS | ડાઉનલોડ | ઇન્સ્ટૉલેશન |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG ખોલો અને Opensky ને **Applications** ફોલ્ડરમાં ખેંચો. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | ઇન્સ્ટૉલર ચલાવો. ZIP હોય તો આખું ફોલ્ડર કાઢીને `Opensky.exe` ચલાવો. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage ચલાવવા `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [ડેસ્કટોપ ટૂલ્સ](../linux.md) ઇન્સ્ટૉલ કરો, આર્કાઇવ ખોલો અને `./opensky` ચલાવો. |

Mac અને Windows ડાઉનલોડ ડિજિટલ રીતે સહી કરેલા છે. Apple એ Mac ઍપ અને ડિસ્ક ઇમેજ નોટરાઇઝ કર્યાં છે. Omarchy / Hyprland માં એક જ ડિસ્પ્લે સક્રિય રાખો. X11 માટે `xdotool` વપરાય છે.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## બોલીને ખરીદી

મેં JB Hi-Fi પર ગુલાબી Instax Mini 13 શોધવા, રિવ્યૂ ખોલવા અને કૅમેરો કાર્ટમાં મૂકવા કહ્યું. ખરીદી પહેલાં કામ અટક્યું. કૅપ્શનવાળો વીડિયો 33 સેકન્ડનો છે. Linux પર ChatGPT અને GPT-6.3 Astra **Fast** સાથે વાસ્તવિક કામ 73 સેકન્ડ ચાલ્યું. મેં વીડિયોમાં રાહ ઓછી કરી અને કૃત્રિમ અવાજ તથા સંગીત ઉમેર્યાં. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![બોલીને ખરીદી](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![ડેસ્કટોપ ડેમો · 3 મિનિટ 40 સેકન્ડ · 2048 → LibreOffice → Excalidraw → વૉલપેપર](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[ડેસ્કટોપ ડેમો · 3 મિનિટ 40 સેકન્ડ · 2048 → LibreOffice → Excalidraw → વૉલપેપર](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## ઝડપી શરૂઆત

1. Opensky ખોલો અને સેટઅપ અનુસરો. તે માઇક્રોફોન ચકાસે છે, AI પસંદ કરવામાં મદદ કરે છે અને જરૂરી પરવાનગી માગે છે.
2. ખાતું નથી? **Decide later** પસંદ કરો અને સેટઅપ પૂરું કરો. પછી બારમાં `label નમસ્તે` લખો અને <kbd>Enter</kbd> દબાવો. થોડી વાર લેબલ દેખાશે. [`open downloads`](../commands.md) તમારું ડાઉનલોડ ફોલ્ડર ખોલે છે.
3. કંઈ મોકલતાં, ખરીદતાં, ડિલીટ કરતાં, ખસેડતાં કે રેકોર્ડ કરતાં પહેલાં Opensky પૂછે છે. **Allow** દબાવો કે બોલો. ચૂકવવા કે ડિલીટ કરવા ક્લિક કરવું અથવા કી દબાવવી પડે.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac અને Windows પર અવાજ સામેલ છે. ત્યાં તમારી વાત ડિફૉલ્ટ રૂપે તમારા કમ્પ્યુટર પર જ લખાણમાં ફેરવાય છે. લાઇવ વાતચીતમાં તમારો અવાજ તે AI પાસે જાય છે. **Turn speech into text on this computer** બંધ હોય ત્યારે ChatGPT પણ તમને સીધું સાંભળે છે, Linux પર શરૂઆતમાં તે બંધ હોય છે. બોલતાં પહેલાં **Settings → Voice** જુઓ. માઇક્રોફોન બંધ હોય તો **Settings → Access** ખોલો.

> [!IMPORTANT]
> બાર અથવા ટ્રેમાં **Stop** સત્ર પૂરું કરે છે. ગ્લોબલ શૉર્ટકટ ચાલે તો <kbd>Esc</kbd> થી કામ રોકો, એક સેકન્ડમાં ફરી દબાવી બાર છુપાવો. Hyprland માં <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> માટે `opensky --stop` ગોઠવી શકો. **Gemini Live અને MiniCPM Live મૌન દરમિયાન પણ માઇક અને મુખ્ય સ્ક્રીન શેર કરે છે.** MiniCPM તમારા કમ્પ્યુટર પર પ્રક્રિયા કરે છે. **Start listening when Opensky opens** સક્રિય હોય તો ખોલતાં જ શેરિંગ શરૂ થાય છે. ખાનગી વિન્ડો બંધ રાખો અને કામ જુઓ. થયેલા ક્લિકને **Stop** પાછું ફેરવતું નથી.

[Opensky · Security](../../SECURITY.md)

### ગુજરાતીમાં વાપરો

**Settings → Voice → Language** ખોલો. ભાષા બદલવા **Automatic** રાખો અથવા ટૂંકા અવાજના આદેશો અને જવાબ માટે ગુજરાતી પસંદ કરો. `નીચે સ્ક્રોલ કરો` · `ઉપર સ્ક્રોલ કરો` · `કેલ્ક્યુલેટર ખોલો` · `બ્રાઉઝર ખોલો` લખવાથી આદેશ સ્થાનિક રીતે ચાલે છે. જટિલ વિનંતીઓ અને બોલીનો આધાર મોડેલ પર છે.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## સ્ક્રીનશૉટ

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky અને OpenAI Skydive ની સરખામણી

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ડાઉનલોડ | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| કનેક્શન અને મોડેલ | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ખર્ચ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**શું મારે ChatGPT જોઈએ?** ના. બિલ્ટ-ઇન કમાન્ડ ખાતા વિના ચાલે છે. ક્લાઉડ સેવાઓ માટે અલગથી શુલ્ક લાગી શકે છે.

**શું ઇન્ટરનેટ વિના બોલીને કામ કરી શકું?** હા. **Keep it on this Mac** / **this PC** — એક વાર 1.9 GB ડાઉનલોડ પછી ખાનગી અને મફત. [પોતાના કમ્પ્યુટર પર ચલાવો](#local)

**હું Opensky ને શું કહી શકું?** “માઇક બંધ કરવાનું બટન બતાવ.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## કનેક્શન અને મોડેલ

| **Settings → Your AI** | કનેક્શન અને મોડેલ |
| --- | --- |
| **Use ChatGPT** | તમારો ChatGPT પ્લાન વાપરે છે. |
| **Keep it on this Mac** / **this PC** | એક વાર 1.9 GB ડાઉનલોડ પછી ખાનગી અને મફત. |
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

## પોતાના કમ્પ્યુટર પર ચલાવો

- **Keep it on this Mac** / **this PC** — એક વાર 1.9 GB ડાઉનલોડ પછી ખાનગી અને મફત.
- **Connect your own server** — Linux પર અથવા તમારા પોતાના મોડેલ માટે સર્વર શરૂ કરો અને તેનું સરનામું લખો. Linux પર અવાજ માટે Whisper જોઈએ.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## પ્રતિભાવની ઝડપ

ઍપ ક્યારે સ્ક્રીનશૉટ લે છે, કેટલાક મોડેલ એક જ ચેકબૉક્સ ચૂકી ગયા તેનું કારણ અને લાઇવ ઑડિયો-વીડિયોમાં શું જાણવા મળ્યું તે મેં લખ્યું છે. [ટેકનિકલ લેખ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive કામ કરતી વખતે જુએ અને સાંભળે છે. પૂર્ણ ડેસ્કટોપ સત્ર માટે OpenAI ની જાહેર API મને મળી નથી. Gemini Live ક્રિયા દરમિયાન અપડેટ મોકલે છે, પરંતુ વીડિયો એક સેકન્ડે એક ફ્રેમ સુધી છે. Opensky પહેલાં બિલ્ટ-ઇન આદેશ ચકાસે છે અને જરૂર હોય ત્યારે જ સ્ક્રીન કૅપ્ચર કરે છે.

બોલતાં નકલી ડેસ્કટોપ વાદળીમાંથી લાલ કર્યો. આઠેય વખત લાલ જવાબ મળ્યો. Gemini 4 Live અને Gemini 3.8 Live ની કનેક્શન મધ્યક 0.83 અને 3.47 સેકન્ડ, બોલવાનું પૂરું થાય ત્યાંથી ક્રિયાની વિનંતી સુધી 1.31 અને 1.16 સેકન્ડ. કૃત્રિમ અવાજ અને સાચી API હતી, સમય ક્લિક કે ટાઇપ પહેલાં અટકાવેલો.

48 GB M3 Max પર તૈયાર Whisper ને સ્ક્રોલ માટે 369 ms અને ફરી પ્રયત્નમાં 309 ms લાગ્યા, સ્ક્રીનશૉટ વગર. કોષ્ટકમાં છબી મેમરીમાં હોય ત્યારથી સ્થાનની ચકાસણી સુધીની મધ્યક અને સાતમાંથી યોગ્ય નિશાન છે. ખોટા પ્રયાસોનો સમય પણ ગણેલો.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live એ તૈયાર મોડેલ સાથે છ પ્રયત્નમાં નવો રંગ ઓળખ્યો. ટેક્સ્ટ જવાબની મધ્યક 1.31 સેકન્ડ. અલગ પરીક્ષણમાં **Memory Saver** થી માપેલી ટોચની મેમરી 11.47 થી 9.89 GiB થઈ.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ખર્ચ

Opensky મફત છે. બિલ્ટ-ઇન આદેશ અને સ્થાનિક મોડેલને API ફી નથી. ChatGPT Codex નો ક્વોટા વાપરે છે. USD અંદાજમાં દર કલાકે 6 સેકન્ડના 30 આદેશ, દરેકની એક ક્રિયા અને પછીનો જવાબ તથા દરેક ત્રણ પછી નવું સત્ર છે. Gemini Live માટે આદેશ સમાન છે, શેરિંગનો સમય જુદો છે.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## બિલ્ટ-ઇન આદેશો

સ્ક્રીન કે માઇક શેર થતું હોય તો પહેલાં **Stop** દબાવો. `open calculator`, `open files`, `open browser` ઉપલબ્ધ ઍપ ખોલે છે. `scroll down`, `scroll up 400`, `scroll down a little` પોઇન્ટર નીચે સ્ક્રોલ કરે છે.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` અજમાવો. `click` ને <kbd>Enter</kbd> થી મોકલો. `type Hello` સક્રિય ઍપમાં લખે છે. `press primary+a` Mac માં Command+A અને Windows કે Linux માં Ctrl+A છે. `label Look here` ક્ષણિક લેબલ બતાવે છે.

`screenshot` ક્લિપબોર્ડમાં સ્ક્રીનની છબી મૂકે છે. `record 3` Movies કે Videos માં અવાજ વગરનો WebM રાખે છે, 1–15 સેકન્ડ પસંદ કરી શકો. Apple Silicon Mac પર ખુલ્લા બારમાં 20 વાર `label` નું સ્ક્રીન રિફ્રેશ પહેલાંનું મધ્યક 7.7 ms, 95મું પર્સેન્ટાઇલ 10.1 ms હતું.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## સમસ્યા ઉકેલો

Mac અને Windows પર અવાજ સામેલ છે. ત્યાં તમારી વાત ડિફૉલ્ટ રૂપે તમારા કમ્પ્યુટર પર જ લખાણમાં ફેરવાય છે. લાઇવ વાતચીતમાં તમારો અવાજ તે AI પાસે જાય છે. **Turn speech into text on this computer** બંધ હોય ત્યારે ChatGPT પણ તમને સીધું સાંભળે છે, Linux પર શરૂઆતમાં તે બંધ હોય છે. બોલતાં પહેલાં **Settings → Voice** જુઓ. માઇક્રોફોન બંધ હોય તો **Settings → Access** ખોલો. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## સોર્સ કોડ પરથી બનાવો

Codex માં [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) વડે ઍપ, પરીક્ષણ અને ત્રણ પ્લૅટફૉર્મનાં પૅકેજ બનાવ્યાં.

Node.js 24 અને npm લો. Linux પર પહેલાં [ડેસ્કટોપ ટૂલ્સ](../linux.md) ઇન્સ્ટૉલ કરો.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ફૉર્મેટ અને ઑફલાઇન પરીક્ષણ, `npm run smoke` કૃત્રિમ સ્ક્રીનથી અલગ ગ્રાફિકલ પરીક્ષણ, `npm run pack` ઇન્સ્ટૉલર વગર ઍપ, `npm run dist` પૅકેજ બનાવે છે. `npm run test:local -- ollama` સ્થાનિક મોડેલ ચકાસે છે. `npm run test:gemini` સાચી API નો ઉપયોગ કરે છે, ખર્ચ લાગી શકે.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky સ્વતંત્ર પ્રોજેક્ટ છે. [MIT લાઇસન્સ](../../LICENSE) હેઠળ વાપરો, બદલો કે ફોર્ક કરો. Opensky ખાતું કે ખાનગી સર્વર જરૂરી નથી. બહારની સેવા અને મોડેલને પોતાની શરતો છે. [પરીક્ષણના યોગદાનકર્તા](../../demo/README.md#credits).

© 2026 Saad Kamal
