[← Lugha](README.md) · Kiswahili · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Mbadala bora wa OpenAI Skydive wenye msimbo huria

**Opensky ni msaidizi wa AI wa bila malipo kwa macOS, Windows na Linux.** Mwombe kwa sauti au maandishi afungue programu, abofye vitufe na aandike kwenye madirisha tofauti. Tumia [ChatGPT](#connections) kupitia Codex au chagua [Gemini Live](#connections). Tumia [Ollama](#local) na [Whisper](#local) kufanya kazi bila intaneti.

**[Pakua](#download)** · [Nunua kwa sauti · 33 s](https://saadkamal.github.io/opensky/#demo) · [Anza kutumia Opensky](#quick-start) · [Ulinganisho wa Opensky na OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Nunua kwa sauti · 33 s"></a>
</p>

**“Unaweza kunionyesha maoni ya wanunuzi?”** Opensky inatambua kuwa maoni pekee kwenye ukurasa wa kamera ya waridi yanahusu kamera nyeupe.

[Amri za ndani](#commands) · [Chagua muunganisho](#connections) · [Endesha modeli ndani ya kompyuta](#local) · [Opensky hujibu kwa kasi gani?](#latency) · [Gharama](#costs) · [Jenga kutoka kwenye msimbo chanzo](#build-from-source)

<a id="download"></a>

## Pakua

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Mfumo | Pakua | Usakinishaji |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Fungua DMG na uburute Opensky hadi kwenye **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Endesha `Setup.exe`. Ukitumia ZIP, toa folda yote, kisha fungua `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Sakinisha [zana za eneo-kazi](../linux.md), toa faili kutoka kwenye kumbukumbu, kisha endesha `./opensky`. Kuendesha AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Faili za Mac na Windows zimesainiwa. Apple imeidhinisha programu ya Mac na picha yake ya diski. X11 hutumia `xdotool`. Kwa Omarchy, fuata mwongozo wa Hyprland ili upau uelee na uweze kuweka njia za mkato. Ukitumia Hyprland, washa skrini moja tu.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Tafuta masasisho kwenye trei au katika **Settings → More → Updates**. Opensky huchukua matoleo mapya kutoka GitHub mara moja kwa siku, na huyasakinisha unapoifunga. Sasisha `tar.gz` mwenyewe.

<a id="quick-start"></a>

## Anza kutumia Opensky

1. Fungua Opensky na ufuate hatua za usanidi. Hujaribu maikrofoni, hukusaidia kuchagua AI, na huomba ruhusa inazohitaji.
2. Huna akaunti? Chagua **Decide later** na ukamilishe usanidi. Kisha andika `label Habari` kwenye upau na ubonyeze <kbd>Enter</kbd>. Lebo itaonekana kwa muda mfupi. [`open downloads`](../commands.md) hufungua folda ya vipakuliwa.
3. Opensky huuliza kabla ya kutuma, kununua, kufuta, kuhamisha au kurekodi kitu. Bonyeza au sema **Allow**. Kulipa au kufuta kunahitaji kubofya au kubonyeza vitufe.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Sauti imejumuishwa kwenye Mac na Windows. Huko, kwa kawaida maneno yako hubadilishwa kuwa maandishi kwenye kompyuta yako. Katika mazungumzo ya moja kwa moja, sauti yako huenda kwa AI hiyo. ChatGPT pia hukusikia moja kwa moja ikiwa **Turn speech into text on this computer** imezimwa, kama ilivyo mwanzoni kwenye Linux. Angalia **Settings → Voice** kabla ya kuzungumza. Ikiwa maikrofoni imezimwa, fungua **Settings → Access**.

### Tumia lugha yako

Fungua **Settings → Voice → Language**. Acha **Automatic** ili kubadili lugha, au chagua Kiswahili kwa amri fupi za sauti na majibu. Andika `Sogeza ukurasa chini` ili kusogeza skrini bila modeli. Maombi changamano yanahitaji modeli inayoelewa Kiswahili.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Amri za ndani

| Amri | Matokeo |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Hufungua programu inayopatikana. |
| `scroll down` · `scroll up 400` | Husogeza eneo lililo chini ya kielekezi. |
| `click` | Hubofya mahali kielekezi kilipo. Tuma kwa Enter. |
| `type Hello` | Huandika “Hello” katika programu inayotumika. |
| `press primary+a` | Hutuma Command+A kwenye Mac au Ctrl+A kwenye Windows na Linux. |
| `label Habari` · `label Look here` | Huonyesha maandishi ya muda mfupi. |
| `screenshot` | Hubadilisha yaliyomo kwenye ubao wa kunakili kuwa picha ya skrini. |
| `record 3` | Huhifadhi WebM isiyo na sauti katika Movies au Videos. Chagua sekunde 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Kabla ya kuandika amri za ndani, bonyeza **Stop** kwenye upau au trei ili kukatisha mtiririko unaoendelea. <kbd>Esc</kbd> husimamisha kazi ikiwa njia za mkato za mfumo zinafanya kazi. Ukiibonyeza tena ndani ya sekunde moja, upau hujificha. Kwenye Hyprland tumia [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) au `opensky --stop`. Kubofya au kuandika kulikokwisha kufanyika hakuwezi kutenguliwa kwa **Stop**.

## Nunua kwa sauti

Katika onyesho, Opensky ilipata Instax Mini 13 ya waridi kwenye JB Hi-Fi, ikafungua maoni ya wanunuzi, kisha ikaongeza kamera kwenye kikapu ilipoombwa. Jaribio la Linux kwa GPT-6.3 Astra katika hali ya **Fast** lilichukua sekunde 73. Vipindi vya kusubiri vilipunguzwa na masimulizi pamoja na muziki vikaongezwa.

[![Nunua kwa sauti · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Nunua kwa sauti · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → mandharinyuma mapya ya eneo-kazi](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → mandharinyuma mapya ya eneo-kazi**](https://saadkamal.github.io/opensky/#stargazing)

### Madirisha ya Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Ulinganisho wa Opensky na OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Pakua | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Chagua muunganisho | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Gharama](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Je, ninahitaji ChatGPT?** Hapana. Amri zilizojumuishwa kwenye programu hufanya kazi bila akaunti. Huduma za wingu zinaweza kutoza ada za ziada.

**Je, ninaweza kutoa amri kwa sauti bila intaneti?** Ndiyo. **Keep it on this Mac** / **this PC** — Ya faragha na bila malipo baada ya kupakua GB 1.9 mara moja. [Endesha modeli ndani ya kompyuta](#local)

**Ninaweza kuiomba Opensky ifanye nini?** “Nionyeshe kitufe cha kunyamazisha maikrofoni.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Chagua muunganisho

| **Settings → Your AI** | Chagua muunganisho |
| --- | --- |
| **Use ChatGPT** | Hutumia mpango wako wa ChatGPT. |
| **Keep it on this Mac** / **this PC** | Ya faragha na bila malipo baada ya kupakua GB 1.9 mara moja. |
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

## Endesha modeli ndani ya kompyuta

- **Keep it on this Mac** / **this PC** — Ya faragha na bila malipo baada ya kupakua GB 1.9 mara moja.
- **Connect your own server** — Kwenye Linux, au kwa modeli yako mwenyewe, anzisha seva na uweke anwani yake. Sauti kwenye Linux inahitaji Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Faragha

Gemini Live na MiniCPM Live zinaendelea kushiriki skrini kuu na sauti hata wakati wa ukimya. MiniCPM huchakata ndani ya kompyuta na inaweza kuacha faili za muda ikikatizwa. **Start listening when Opensky opens** ikiwashwa, kushiriki huanza unapofungua programu. Funga madirisha ya faragha na fuatilia kila tendo. Modeli inaweza kuchagua lengo lisilofaa au kutafsiri maandishi ya ukurasa kama maagizo. Njia za ndani hazihamii kwa mtoa huduma wa wingu zenyewe.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Opensky hujibu kwa kasi gani?

Katika jaribio la eneo-kazi lililoigizwa, mandharinyuma yalibadilika kutoka bluu hadi nyekundu sauti ilipokuwa ikicheza. Majibu yote manane yalitaja nyekundu. Muda wa kati wa kuunganisha na muda kutoka mwisho wa sauti hadi ombi la kwanza la tendo ulikuwa sekunde 0.83 na 1.31 kwa Gemini 4 Live ya Google, au 3.47 na 1.16 kwa Gemini 3.8 Live ya OpenRouter. Muda wa kubofya haukujumuishwa. Gemini Live ina kikomo cha [picha moja kwa sekunde](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) hutazama na kusikiliza wakati ikitenda. Kipimo cha OpenAI kinahusisha kuona badiliko na kubofya.

Kwenye M3 Max yenye GB 48 za kumbukumbu, Whisper iliyo tayari ilifikisha amri ya kusogeza kwenye mfumo baada ya ms 369, na ms 309 iliporudiwa, kutoka mwisho wa sauti. Hakukuwa na picha ya skrini. Amri ya `label` ilikuwa na muda wa kati wa ms 7.7 katika majaribio 20 upau ukiwa wazi. Jedwali linajumuisha majaribio saba kwa kila modeli, kuanzia na picha kwenye kumbukumbu hadi uhakiki wa alama. MiniCPM ilitaja rangi mpya mara sita kati ya sita kwa muda wa kati wa sekunde 1.31. Katika kikao tofauti, Memory Saver ilipunguza kilele cha kumbukumbu kutoka GiB 11.47 hadi 9.89.

| Modeli ya picha | Muda wa kati | Alama zilizolenga |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Gharama

Opensky ni bure. Amri na modeli za ndani hazina ada za API. ChatGPT hutumia mgao wa Codex. Makadirio ya USD yanatumia amri 30 za sekunde sita kwa saa, tendo moja na ufuatiliaji kwa kila amri, na kikao kipya baada ya amri tatu. Safu mbili za Gemini Live zina idadi sawa ya amri, lakini muda tofauti wa kushiriki. Gharama halisi hutegemea matumizi.

| Muunganisho | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Utatuzi wa matatizo

Sauti imejumuishwa kwenye Mac na Windows. Huko, kwa kawaida maneno yako hubadilishwa kuwa maandishi kwenye kompyuta yako. Katika mazungumzo ya moja kwa moja, sauti yako huenda kwa AI hiyo. ChatGPT pia hukusikia moja kwa moja ikiwa **Turn speech into text on this computer** imezimwa, kama ilivyo mwanzoni kwenye Linux. Angalia **Settings → Voice** kabla ya kuzungumza. Ikiwa maikrofoni imezimwa, fungua **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Jenga kutoka kwenye msimbo chanzo

Programu, majaribio na vifurushi vilitengenezwa kwa [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) katika Codex.

Tumia Node.js 24 na npm. Kwenye Linux, sakinisha [zana za eneo-kazi](../linux.md) kwanza.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Tumia `npm run check` kukagua umbizo na kuendesha majaribio bila intaneti, `npm run smoke` kwa jaribio la picha lililotengwa, na `npm run test:local -- ollama` kwa modeli ya ndani. `npm run pack` hutengeneza programu isiyobanwa, na `npm run dist -- --publish never` hujenga vifurushi. `npm run test:gemini` inaweza kugharimu ada ya API.

## Michango na leseni

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky ni mradi huru chini ya leseni ya MIT. Unaweza kuitumia, kuibadilisha na kutengeneza nakala yako. Akaunti ya Opensky wala seva binafsi haihitajiki. Huduma na modeli za wahusika wengine zina masharti yao. Hakimiliki 2026 Saad Kamal na wachangiaji wa Opensky.
