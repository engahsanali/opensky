[← Izilimi](README.md) · isiZulu · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Uhlelo olungcono kakhulu olunekhodi evulekile olungathatha indawo ye-OpenAI Skydive

**I-Opensky ingumsizi we-AI wamahhala we-macOS, Windows ne-Linux.** Yicele ngezwi noma ngokubhala ukuthi ivule izinhlelo, ichofoze izinkinobho futhi ithayiphe emafasiteleni ahlukene. Sebenzisa i-[ChatGPT](#connections) nge-Codex noma ukhethe i-[Gemini Live](#connections). Uma ungenayo i-inthanethi, sebenzisa i-[Ollama](#local) ne-[Whisper](#local).

**[Ukulanda](#download)** · [Ukuthenga ngezwi · 33 s](https://saadkamal.github.io/opensky/#demo) · [Ukuqalisa](#quick-start) · [Ukuqhathanisa i-Opensky ne-OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Ukuthenga ngezwi · 33 s"></a>
</p>

**“Ungangibonisa imibono yabathengi?”** I-Opensky ibona ukuthi ukuphela kombono osekhasini lekhamera ephinki ukhuluma ngemodeli emhlophe.

[Imiyalo yasendaweni](#commands) · [Khetha uxhumano](#connections) · [Amamodeli asekhompyutheni](#local) · [Ijubane lokuphendula](#latency) · [Izindleko](#costs) · [Yakha ngekhodi yomthombo](#build-from-source)

<a id="download"></a>

## Ukulanda

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Uhlelo | Ukulanda | Ukufaka |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Vula i-DMG bese uhudulela i-Opensky ku-**Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Qalisa i-`Setup.exe`. Nge-ZIP, khipha yonke ifolda bese uvula i-`Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Faka [amathuluzi edeskithophu](../linux.md), khipha amafayela bese usebenzisa `./opensky`. Ukuqalisa i-AppImage (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Amaphakheji e-Mac ne-Windows asayiniwe. I-Apple iqinisekise uhlelo lwe-Mac nesithombe sediski. I-X11 isebenzisa `xdotool`. Ku-Omarchy, landela umhlahlandlela we-Hyprland ukuze ibha intante futhi usethe izinqamuleli. I-Hyprland idinga isikrini esisodwa esisebenzayo.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Bheka izibuyekezo ku-tray noma ku-**Settings → More → Updates**. I-Opensky ithatha izinguqulo ezintsha ku-GitHub kanye ngosuku, izifake uma uyivala. Zibuyekezele wena i-`tar.gz`.

<a id="quick-start"></a>

## Ukuqalisa

1. Vula i-Opensky ulandele ukusetha. Ihlola imakrofoni yakho, ikusize ukhethe i-AI, bese icela imvume eyidingayo.
2. Awunayo i-akhawunti? Khetha **Decide later** uqedele ukusetha. Bese uthayipha `label Sawubona` kubha ucindezele u-<kbd>Enter</kbd>. Ilebula ivela isikhashana. [`open downloads`](../commands.md) ivula ifolda ye-Downloads.
3. I-Opensky iyabuza ngaphambi kokuthumela, ukuthenga, ukususa, ukuhambisa noma ukurekhoda okuthile. Cindezela noma uthi **Allow**. Ukukhokha noma ukususa kudinga uchofoze noma ucindezele okhiye.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Izwi lifakiwe ku-Mac naku-Windows. Lapho, inkulumo yakho ngokuzenzakalela iguqulwa ibe umbhalo kukhompyutha yakho. Engxoxweni ebukhoma, izwi lakho liya kuleyo AI. I-ChatGPT nayo ikuzwa ngokuqondile uma i-**Turn speech into text on this computer** icishiwe, njengoba kunjalo ekuqaleni ku-Linux. Bheka i-**Settings → Voice** ngaphambi kokukhuluma. Uma imakrofoni icishiwe, vula i-**Settings → Access**.

### Sebenzisa ulimi lwakho

Vula **Settings → Voice → Language**. Shiya **Automatic** uma ushintsha izilimi noma ukhethe isiZulu ngemiyalo emifushane nezimpendulo. Thayipha `Skrolela phansi` ukuze uskrole ngaphandle kwemodeli. Imibuzo eyinkimbinkimbi idinga imodeli eqonda isiZulu.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Imiyalo yasendaweni

| Umyalo | Umphumela |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ivula uhlelo olutholakalayo. |
| `scroll down` · `scroll up 400` | Iskrola ngaphansi kwesikhombi. |
| `click` | Ichofoza endaweni yesikhombi. Thumela ngo-Enter. |
| `type Hello` | Ithayipha “Hello” kuhlelo olusebenzayo. |
| `press primary+a` | Ithumela Command+A ku-Mac noma Ctrl+A ku-Windows ne-Linux. |
| `label Sawubona` · `label Look here` | Ibonisa ilebula lesikhashana. |
| `screenshot` | Ifaka isithombe sesikrini endaweni yokuqukethwe ebhodini lokunamathisela. |
| `record 3` | Ilondoloza i-WebM ethule ku-Movies noma ku-Videos. Khetha imizuzwana engu-1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Cindezela **Stop** kubha noma kuthreyi ukuze uqede ukusakaza ngaphambi kokuthayipha. <kbd>Esc</kbd> imisa umsebenzi uma isinqamuleli sisebenza. Ukuchofoza futhi phakathi komzuzwana kufihla ibha. Ku-Hyprland setha [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) noma sebenzisa `opensky --stop`. Izinyathelo esezenzekile azibuyiselwa emuva.

## Ukuthenga ngezwi

Embukisweni i-Opensky ithole ikhamera ephinki i-Instax Mini 13 e-JB Hi-Fi, yavula izibuyekezo, yayifaka kubhasikidi lapho icelwa. Umsebenzi we-Linux nge-GPT-6.3 Astra nange-**Fast** uthathe imizuzwana engu-73. Izikhawu zisikiwe, kwafakwa ukulandisa nomculo.

[![Ukuthenga ngezwi · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Ukuthenga ngezwi · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → isithombe sangemuva esisha](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → isithombe sangemuva esisha**](https://saadkamal.github.io/opensky/#stargazing)

### Amawindi e-Opensky

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Ukuqhathanisa i-Opensky ne-OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Ukulanda | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Khetha uxhumano | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Izindleko](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Ngiyayidinga yini i-ChatGPT?** Cha. Imiyalo eyakhelwe ngaphakathi isebenza ngaphandle kwe-akhawunti. Izinsizakalo zamafu zingase zikhokhise imali eyengeziwe.

**Ngingayinika yini imiyalo ngezwi ngaphandle kwe-inthanethi?** Yebo. **Keep it on this Mac** / **this PC** — Kuyimfihlo futhi kumahhala ngemva kokulanda u-1.9 GB kanye. [Amamodeli asekhompyutheni](#local)

**Yini engingacela i-Opensky ukuthi iyenze?** “Ngibonise inkinobho yokuthulisa imakrofoni.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Khetha uxhumano

| **Settings → Your AI** | Khetha uxhumano |
| --- | --- |
| **Use ChatGPT** | Isebenzisa uhlelo lwakho lwe-ChatGPT. |
| **Keep it on this Mac** / **this PC** | Kuyimfihlo futhi kumahhala ngemva kokulanda u-1.9 GB kanye. |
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

## Amamodeli asekhompyutheni

- **Keep it on this Mac** / **this PC** — Kuyimfihlo futhi kumahhala ngemva kokulanda u-1.9 GB kanye.
- **Connect your own server** — Ku-Linux, noma kumodeli yakho, qala iseva bese ufaka ikheli layo. Izwi ku-Linux lidinga i-Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Ubumfihlo

I-Gemini Live ne-MiniCPM Live zabelana ngemakrofoni nesikrini esikhulu noma uthule. I-MiniCPM isebenza kukhompyutha yakho, futhi ingashiya amafayela esikhashana uma iphahlazeka. **Start listening when Opensky opens** iqala ukwabelana ngokushesha. Vala amawindi ayimfihlo uqaphe zonke izinyathelo. Imodeli ingaphambuka noma ibheke umbhalo wekhasi njengomyalo.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Ijubane lokuphendula

Esikrinini sokuhlola isizinda sashintsha sisuka koluhlaza okwesibhakabhaka saba bomvu phakathi nenkulumo. Izimpendulo eziyisishiyagalombili zathi kubomvu. Ukuxhuma kanye nesikhathi kusukela ekupheleni kwenkulumo kuya esicelweni kwakungu-0.83 no-1.31 s ku-Gemini 4 Live, no-3.47 no-1.16 s ku-Gemini 3.8 Live nge-OpenRouter. Ukuchofoza akubalwanga. I-Gemini ibekelwe [isithombe esisodwa ngomzuzwana](https://aistudio.google.com/docs/live-api/capabilities#sending-video). Ukuhlolwa kwe-[Skydive](https://learn.chatgpt.com/docs/features/skydive) kubala ukubona ushintsho nokuchofoza.

Ku-M3 Max eno-48 GB, i-Whisper elungele ukusebenza icele ukuskrola ngemva kuka-369 ms kusukela ekugcineni kwenkulumo, no-309 ms lapho kuphindwa. Isithombe asidingekanga. U-`label` ube nesikhathi esimaphakathi esingu-7.7 ms ezivivinyweni ezingu-20 ibha ivuliwe. Ithebula linemizamo eyisikhombisa ngemodeli, kusukela esithombeni esisememorini kuya ekuqinisekiseni uphawu. I-MiniCPM ibone umbala omusha ezivivinyweni eziyisithupha ngesikhathi esimaphakathi esingu-1.31 s. I-Memory Saver yehlise inkumbulo ephakeme isuka ku-11.47 yaya ku-9.89 GiB kwesinye isivivinyo.

| Imodeli yezithombe | Isikhathi esimaphakathi | Izimpawu ezifike endaweni |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Izindleko

I-Opensky imahhala. Imiyalo namamodeli asendaweni awakhokhisi i-API. I-ChatGPT isebenzisa isabelo se-Codex. Isilinganiso se-USD sisebenzisa imiyalo engama-30 yemizuzwana eyisithupha ngehora, isinyathelo nokulandela ngomyalelo kanye neseshini entsha ngemiyalo emithathu. Imigqa emibili ye-Gemini Live yehluka ngesikhathi sokwabelana.

| Uxhumano | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Ukuxazulula izinkinga

Izwi lifakiwe ku-Mac naku-Windows. Lapho, inkulumo yakho ngokuzenzakalela iguqulwa ibe umbhalo kukhompyutha yakho. Engxoxweni ebukhoma, izwi lakho liya kuleyo AI. I-ChatGPT nayo ikuzwa ngokuqondile uma i-**Turn speech into text on this computer** icishiwe, njengoba kunjalo ekuqaleni ku-Linux. Bheka i-**Settings → Voice** ngaphambi kokukhuluma. Uma imakrofoni icishiwe, vula i-**Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Yakha ngekhodi yomthombo

Uhlelo, izivivinyo namaphakheji kwakhiwe nge-[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ku-Codex.

Sebenzisa i-Node.js 24 ne-npm. Ku-Linux faka [amathuluzi edeskithophu](../linux.md) kuqala.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Sebenzisa `npm run check` ukuhlola ukufometha nokusebenza ngaphandle kwe-inthanethi, `npm run smoke` ukuhlola isikrini, no-`npm run test:local -- ollama` ukuhlola imodeli yasendaweni. `npm run pack` no-`npm run dist -- --publish never` kwakha amaphakheji. `npm run test:gemini` ingabiza imali ye-API.

## Umnikelo nelayisensi

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

I-Opensky yiphrojekthi ezimele enelayisensi ye-MIT. Ungayisebenzisa, uyiguqule noma wenze ikhophi yakho. Ayidingi i-akhawunti ye-Opensky noma iseva yangasese. Amamodeli namasevisi ezinkampani zangaphandle anemibandela yawo. Ilungelo lokushicilela 2026 Saad Kamal nabanikeli be-Opensky.
