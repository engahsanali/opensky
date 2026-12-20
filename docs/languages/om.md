[← Afaanota](README.md) · Afaan Oromoo · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Filannoo madda banaa hundarra gaarii kan bakka OpenAI Skydive bu’u

**Opensky gargaaraa AI bilisaa kan macOS, Windows fi Linux irratti hojjetudha.** Sagalee ykn barreeffamaan akka appii banu, qabduu cuqaasuu fi foddaalee adda addaa keessatti barreessu gaafadhu. [ChatGPT](#connections) karaa Codex fayyadamaa yookaan [Gemini Live](#connections) filadhaa. Intarneetii malee hojjechuuf [Ollama](#local) fi [Whisper](#local) fayyadamaa.

**[Buufadhaa](#download)** · [Sagaleedhaan bituu · 33 s](https://saadkamal.github.io/opensky/#demo) · [Jalqaba itti fayyadamaa](#quick-start) · [Walbira qabuu Opensky fi OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Sagaleedhaan bituu · 33 s"></a>
</p>

**“Yaada bitattootaa na argisiisuu dandeessaa?”** Opensky yaadni tokkichi fuula kaameraa bifa diimaa adiitti makamee irratti argamu waa’ee kaameraa adii akka ta’e agarsiisa.

[Ajajoota kompiitaraa](#commands) · [Walqunnamtii filadhaa](#connections) · [Moodeelota kompiitaraa](#local) · [Saffisa deebii](#latency) · [Baasii](#costs) · [Koodii madda irraa ijaaruu](#build-from-source)

<a id="download"></a>

## Buufadhaa

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sirna | Buufadhaa | Fe’uu |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG banaatii Opensky gara **Applications** harkisaa. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | `Setup.exe` kaasaa. ZIP yoo filattan, galmee guutuu baasuun `Opensky.exe` banaa. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | [Meeshaalee deeskitooppii](../linux.md) fe’aa, faayila hiikaatii `./opensky` kaasaa. AppImage kaasuuf (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Paakeejjiin Mac fi Windows mallatteeffaman. Apple sagantaa Mac fi fakkii diskii mirkaneesse. X11 `xdotool` fayyadama. Omarchy irratti qajeelfama Hyprland hordofaa, barruu ol kaasuuf fi furtuu gabaabaa qindeessuuf. Hyprland iskiriinii hojii irra jiru tokko barbaada.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Haaromsa tray keessaa yookaan **Settings → More → Updates** jalaa barbaadi. Opensky guyyaatti si’a tokko fooyya’iinsa haaraa GitHub irraa fudhata, yeroo cuftan immoo ni fe’a. `tar.gz` ofumaan haaromsi.

<a id="quick-start"></a>

## Jalqaba itti fayyadamaa

1. Opensky banii qindaa’ina hordofi. Maayikiroofoonii kee yaala, AI filachuuf si gargaara, hayyama barbaachisus si gaafata.
2. Herrega hin qabduu? **Decide later** filiitii qindaa’ina xumuri. Sana booda kabala keessatti `label Akkam` barreessiitii <kbd>Enter</kbd> cuqaasi. Asxaan yeroo gabaabaaf mul’ata. [`open downloads`](../commands.md) galmee buufataa kee bana.
3. Opensky waa erguu, bituu, haquu, sochoosuu yookaan waraabuu dura si gaafata. **Allow** cuqaasi yookaan jedhi. Kaffaluu yookaan haquuf cuqaasuu yookaan furtuu fayyadamuu qabda.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Sagaleen Mac fi Windows irratti ni argama. Achitti, dubbiin kee akka durtiitti kompiitara kee irratti gara barreeffamaatti jijjiirama. Haasaa kallattii keessatti sagaleen kee gara AI sanaa deema. ChatGPT illee yoo **Turn speech into text on this computer** dhaamaa ta’e kallattiin si dhaga’a, akkuma jalqaba Linux irratti ta’utti. Osoo hin dubbatin dura **Settings → Voice** ilaali. Yoo maayikiroofooniin dhaamaa ta’e, **Settings → Access** bani.

### Afaan keessan fayyadamaa

**Settings → Voice → Language** banaa. Afaan jijjiiruuf **Automatic** filadhaa ykn Afaan Oromoo filadhaa. Moodeela Afaan Oromoo hubatuun `Iskiriinii irratti maaltu mul’ata?` yaalaa. Ajajoonni armaan gadii moodeela malee hojjetu.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Ajajoota kompiitaraa

| Ajaja | Bu’aa |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Sagantaa jiru bana. |
| `scroll down` · `scroll up 400` | Bakka xiyyi jiru irratti iskiriinii siqsa. |
| `click` | Bakka xiyyi jiru cuqaasa. Enter tuquun ergaa. |
| `type Hello` | Sagantaa hojii irra jiru keessatti “Hello” barreessa. |
| `press primary+a` | Mac irratti Command+A, Windows fi Linux irratti Ctrl+A erga. |
| `label Akkam` · `label Look here` | Barreeffama yeroo gabaabaa agarsiisa. |
| `screenshot` | Qabiyyee kilipboordii fakkii iskiriiniitiin bakka buusa. |
| `record 3` | WebM sagalee hin qabne Movies ykn Videos keessatti ol kaa’a. Sekondii 1–15 filadhaa. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Qoodinsa dhaabuuf barruu ykn bakka mallattoolee sirnaa keessaa **Stop** tuqaa. Furtuun gabaabaan yoo hojjete, <kbd>Esc</kbd> hojii dhaaba. Sekondii tokko keessatti irra deebi’anii tuquun barruu dhoksa. Hyprland irratti [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) qindeessaa ykn `opensky --stop` kaasaa. Gocha raawwatame duubatti hin deebisu.

## Sagaleedhaan bituu

Agarsiisa keessatti Opensky Instax Mini 13 halluu roosii JB Hi-Fi irraa argate, yaada bittootaa bane, gaafatamnaan gara saanduqa bittaatti dabale. Yaaliin Linux irratti GPT-6.3 Astra fi **Fast** waliin sekondii 73 fudhate. Yeroon eegumsaa gabaabbate, ibsi sagalee fi muuziqaan itti dabalaman.

[![Sagaleedhaan bituu · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Sagaleedhaan bituu · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → fakkii duubbee deeskitooppii haaraa](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → fakkii duubbee deeskitooppii haaraa**](https://saadkamal.github.io/opensky/#stargazing)

### Foddaawwan Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Walbira qabuu Opensky fi OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Buufadhaa | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Walqunnamtii filadhaa | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Baasii](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT na barbaachisaa?** Lakki. Ajajoonni saganticha keessa jiran herrega malee ni hojjetu. Tajaajilli duumessaa kaffaltii dabalataa gaafachuu danda’a.

**Intarneetii malee sagaleedhaan ajajuu nan danda’aa?** Eeyyee. **Keep it on this Mac** / **this PC** — Erga 1.9 GB si’a tokko buufattee booda dhuunfaa fi bilisa. [Moodeelota kompiitaraa](#local)

**Opensky maal gaafachuu nan danda’a?** “Qabduu maayikiroofonii dhaamsitu natti agarsiisi.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Walqunnamtii filadhaa

| **Settings → Your AI** | Walqunnamtii filadhaa |
| --- | --- |
| **Use ChatGPT** | Karoora ChatGPT kee fayyadama. |
| **Keep it on this Mac** / **this PC** | Erga 1.9 GB si’a tokko buufattee booda dhuunfaa fi bilisa. |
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

## Moodeelota kompiitaraa

- **Keep it on this Mac** / **this PC** — Erga 1.9 GB si’a tokko buufattee booda dhuunfaa fi bilisa.
- **Connect your own server** — Linux irratti, yookaan moodeela mataa keetiif, sarvara jalqabiitii teessoo isaa galchi. Sagaleen Linux irratti Whisper barbaada.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Iccitii

Gemini Live fi MiniCPM Live callistanii illee maayikiroofonii fi iskiriinii jalqabaa qoodu. MiniCPM kompiitara keessa hojjeta, yeroo addaan citu faayila yeroodhaa dhiisuu danda’a. **Start listening when Opensky opens** yeroo banaa qoodinsa jalqaba. Foddaawwan iccitii cufaa, gocha hunda ilaalaa. Moodeelli bakka dogoggoraa filachuu ykn barruu fuulaa akka ajajaatti dubbisuu danda’a.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Saffisa deebii

Yaalii iskiriinii keessatti yeroo dubbii gidduutti duubni cuquliisa irraa gara diimaa jijjiirame. Deebiin saddeettanuu diimaa jedhan. Yeroon walqunnamtii fi xumura dubbii irraa hanga gaaffii gochaatti Gemini 4 Live irratti 0.83 fi 1.31 s, Gemini 3.8 Live OpenRouter irratti 3.47 fi 1.16 s ture. Cuqaasni hin lakkaa’amne. Gemini [sekondiitti fakkii tokko](https://aistudio.google.com/docs/live-api/capabilities#sending-video) erga. Yaaliin [Skydive](https://learn.chatgpt.com/docs/features/skydive) jijjiirama arguu fi cuqaasuu safara.

M3 Max 48 GB irratti Whisper qophaa’e sagalee dhumaa irraa hanga ajaja siqsuutti 369 ms, irra deebi’uun 309 ms fudhate. Fakkiin hin barbaachisne. Yaalii `label` 20 keessatti giddu galeessi 7.7 ms ture. Gabateen moodeela tokkoof yaalii torba, fakkii yaadannoo keessaa hanga mallattoo mirkaneessuutti qabata. MiniCPM yaalii ja’a keessaa ja’aan halluu haaraa adda baase, giddu galeessaan 1.31 s. Yaalii biraa keessatti Memory Saver faayidaa yaadannoo 11.47 irraa 9.89 GiBtti gadi buuse.

| Moodeela fakkii | Yeroo giddu galeessaa | Mallattoo sirrii |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Baasii

Opensky bilisa. Ajajootaa fi moodeelota kompiitaraa irratti kaffaltiin API hin jiru. ChatGPT qooda Codex fayyadama. Tilmaamni USD sa’atti ajaja 30 kan sekondii ja’aa, ajajatti gocha fi hordoffii tokko, ajaja sadiitti yeroo hojii haaraa lakkaa’a. Sararoonni Gemini Live yeroo itti qoodan irratti garaagarummaa qabu.

| Walqunnamtii | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Rakkoo furuu

Sagaleen Mac fi Windows irratti ni argama. Achitti, dubbiin kee akka durtiitti kompiitara kee irratti gara barreeffamaatti jijjiirama. Haasaa kallattii keessatti sagaleen kee gara AI sanaa deema. ChatGPT illee yoo **Turn speech into text on this computer** dhaamaa ta’e kallattiin si dhaga’a, akkuma jalqaba Linux irratti ta’utti. Osoo hin dubbatin dura **Settings → Voice** ilaali. Yoo maayikiroofooniin dhaamaa ta’e, **Settings → Access** bani. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Koodii madda irraa ijaaruu

Sagantaan, yaalii fi paakeejjiin Codex keessatti [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) dhaan hojjetaman.

Node.js 24 fi npm fayyadamaa. Linux irratti dura [meeshaalee deeskitooppii](../linux.md) fe’aa.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Qorannoo interneetii malee fi bifa koodiif `npm run check`, yaalii iskiriiniif `npm run smoke`, moodeela kompiitaraaf `npm run test:local -- ollama` fayyadamaa. `npm run pack` fi `npm run dist -- --publish never` paakeejjii ijaaru. `npm run test:gemini` baasii API fiduu danda’a.

## Gumaacha fi hayyama

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky pirojektii mataa isaa hayyama MIT jalatti jiru. Fayyadamuu, jijjiiruu ykn koppii keessan tolchuu dandeessu. Herregni Opensky ykn sarvariin dhuunfaa hin barbaachisu. Tajaajiltoonni fi moodeelonni biroon seera mataa isaanii qabu. Mirga garagalchuu 2026 Saad Kamal fi gumaachitoota Opensky.
