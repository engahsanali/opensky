[← Mga wika](README.md) · Filipino · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Ang pinakamahusay na open-source na alternatibo sa OpenAI Skydive

**Ang Opensky ay libreng AI assistant para sa macOS, Windows at Linux.** Sabihin o i-type kung aling app ang bubuksan, saan magki-click at ano ang ita-type sa iba’t ibang window. Gamitin ang [ChatGPT](#connections) sa pamamagitan ng Codex o piliin ang [Gemini Live](#connections). Para magamit ito offline, piliin ang [Ollama](#local) at [Whisper](#local).

**[I-download](#download)** · [Pamimili gamit ang boses · 33 s](https://saadkamal.github.io/opensky/#demo) · [Pagsisimula](#quick-start) · [Paghahambing ng Opensky at OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Pamimili gamit ang boses · 33 s"></a>
</p>

**“Puwede mo bang ipakita ang mga review?”** Napansin ng Opensky na ang nag-iisang review sa pahina ng pink na camera ay para sa puting modelo.

[Piliin ang koneksyon at modelo](#connections) · [Patakbuhin sa sariling computer](#local) · [Bilis ng pagtugon](#latency) · [Gastos](#costs) · [I-build mula sa source](#build-from-source)

<a id="download"></a>

## I-download

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

Maghanap ng update sa tray o sa **Settings → More → Updates**. Kumukuha ang Opensky ng mga bagong bersyon mula sa GitHub isang beses bawat araw at ini-install ang mga ito kapag isinara mo ito. Ikaw ang mag-a-update ng `tar.gz`.

| OS | I-download | Pag-install |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Buksan ang DMG at i-drag ang Opensky sa **Applications**. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Patakbuhin ang installer. Kung ZIP ang gamit, i-extract ang buong folder at buksan ang `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Para sa AppImage `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · I-install ang [desktop tools](../linux.md), i-extract ang archive at patakbuhin ang `./opensky`. |

May digital signature ang mga download para sa Mac at Windows. Na-notaryo rin ng Apple ang Mac app at disk image. Sa Omarchy / Hyprland, isang display lang ang dapat na aktibo. Gumagamit ang X11 ng `xdotool`.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## Pamimili gamit ang boses

Hiniling ko sa Opensky na hanapin ang pink na Instax Mini 13 sa JB Hi-Fi, buksan ang mga review, at ilagay ang camera sa cart bago huminto. May caption ang 33 segundong video. Tumagal ng 73 segundo ang aktuwal na gawain sa Linux gamit ang ChatGPT at GPT-6.3 Astra **Fast**. Pinaikli ko ang mga paghihintay at nilagyan ng sintetikong voiceover at musika. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![Pamimili gamit ang boses](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![Demo sa desktop · 3 minuto 40 segundo · 2048 → LibreOffice → Excalidraw → wallpaper](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[Demo sa desktop · 3 minuto 40 segundo · 2048 → LibreOffice → Excalidraw → wallpaper](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## Pagsisimula

1. Buksan ang Opensky at sundan ang setup. Susubukan nito ang mikropono, tutulungan kang pumili ng AI, at hihingin ang access na kailangan.
2. Walang account? Piliin ang **Decide later** at tapusin ang setup. Pagkatapos, i-type ang `label Kumusta` sa bar at pindutin ang <kbd>Enter</kbd>. Lalabas sandali ang isang label. Binubuksan ng [`open downloads`](../commands.md) ang Downloads folder mo.
3. Nagtatanong ang Opensky bago magpadala, bumili, magbura, maglipat, o mag-record. Pindutin o sabihin ang **Allow**. Para magbayad o magbura, kailangang mag-click o pindutin ang mga key.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Kasama na ang boses sa Mac at Windows. Doon, karaniwang ginagawang teksto ang sinasabi mo sa sarili mong computer. Sa live na usapan, napupunta ang boses mo sa AI na iyon. Direkta ka ring naririnig ng ChatGPT kapag naka-off ang **Turn speech into text on this computer**, gaya sa simula sa Linux. Tingnan ang **Settings → Voice** bago magsalita. Kung naka-off ang mikropono, buksan ang **Settings → Access**.

> [!IMPORTANT]
> Piliin ang **Stop** sa bar o tray para tapusin ang session. Kung gumagana ang global shortcut, pindutin ang <kbd>Esc</kbd> para ihinto ang gawain at ulitin sa loob ng isang segundo para itago ang bar. Sa Hyprland, gamitin ang `opensky --stop` o italaga ito sa <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd>. **Patuloy na ibinabahagi ng Gemini Live at MiniCPM Live ang mikropono at pangunahing screen kahit tahimik.** Lokal ang proseso ng MiniCPM. Kapag naka-on ang **Start listening when Opensky opens**, magsisimula agad ang pagbabahagi sa pagbukas. Isara ang mga pribadong window at bantayan ang mga aksyon. Hindi binabawi ng **Stop** ang click o input na naisagawa na.

[Opensky · Security](../../SECURITY.md)

### Gamitin ang sariling wika

Buksan ang **Settings → Voice → Language**. Piliin ang **Automatic** kung nagpapalit-palit ng wika, o Filipino para sa maiikling utos at tugon. I-type ang `Mag-scroll pababa` · `Mag-scroll pataas` · `Buksan ang calculator` · `Buksan ang browser` para patakbuhin ito nang lokal. Nakadepende sa modelo ang mas kumplikadong utos at pagsasalita.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Mga screenshot

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Paghahambing ng Opensky at OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| I-download | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Piliin ang koneksyon at modelo | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Gastos](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Kailangan ko ba ng ChatGPT?** Hindi. Gumagana ang mga built-in na utos kahit walang account. Maaaring may dagdag na bayad ang mga serbisyo sa cloud.

**Puwede ba akong magbigay ng utos gamit ang boses kahit offline?** Oo. **Keep it on this Mac** / **this PC** — Pribado at libre pagkatapos ng isang 1.9 GB na download. [Patakbuhin sa sariling computer](#local)

**Ano ang puwede kong hilingin sa Opensky?** “Ituro mo ang pindutan para i-mute ang mikropono.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Piliin ang koneksyon at modelo

| **Settings → Your AI** | Piliin ang koneksyon at modelo |
| --- | --- |
| **Use ChatGPT** | Ginagamit ang plan mo sa ChatGPT. |
| **Keep it on this Mac** / **this PC** | Pribado at libre pagkatapos ng isang 1.9 GB na download. |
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

## Patakbuhin sa sariling computer

- **Keep it on this Mac** / **this PC** — Pribado at libre pagkatapos ng isang 1.9 GB na download.
- **Connect your own server** — Sa Linux, o para sa sarili mong model, magpatakbo ng server at ilagay ang address nito. Kailangan ng Whisper ang boses sa Linux.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## Bilis ng pagtugon

Isinulat ko kung kailan kumukuha ng screenshot ang app, kung bakit sabay-sabay na mintis sa isang checkbox ang ilang modelo, at kung ano ang nakita ko sa live na audio at video. [Artikulo tungkol sa app](https://saadkamal.github.io/opensky/inside-opensky/)

Nakikinig at tumitingin ang Skydive habang kumikilos. Wala akong nahanap na pampublikong OpenAI API para sa buong desktop session. Patuloy na nakakatanggap ng updates ang Gemini Live, hanggang isang frame bawat segundo. Tinitingnan muna ng Opensky kung built-in ang utos at saka kumukuha ng screenshot kung kailangan.

Sa test, nagbago mula asul hanggang pula ang simulated na screen sa gitna ng pagsasalita. Pula ang sagot sa lahat ng walong run. Ang median ng pagkonekta ng Gemini 4 Live at Gemini 3.8 Live ay 0.83 at 3.47 segundo. Mula matapos ang boses hanggang unang action request, 1.31 at 1.16 segundo. Gumamit ng sintetikong boses at totoong API. Huminto ang timer bago mag-click o mag-type.

Sa 48 GB M3 Max, umabot ng 369 ms at 309 ms sa pag-ulit ang scroll request gamit ang handa nang Whisper at walang screenshot. Nasa table ang median mula sa imaheng nasa memory hanggang sa pag-verify ng lokasyon sa pitong control, pati ang bilang ng tama. Kasama sa oras ang sumablay na pagtatangka.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

Tama ang bagong kulay sa lahat ng anim na warm trial ng MiniCPM Live, na may 1.31 segundong median na text reply. Sa hiwalay na test, ibinaba ng **Memory Saver** ang nasukat na pinakamataas na memory mula 11.47 GiB sa 9.89 GiB.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## Gastos

Libre ang Opensky. Walang bayad sa API ang mga built-in na utos at lokal na modelo. Ginagamit ng ChatGPT ang limit ng Codex. Ang tantiyang USD ay para sa 30 utos na tig-6 segundo kada oras, isang aksyon at follow-up bawat utos, at bagong session kada tatlong utos. Pareho ang bilang ng utos sa dalawang tantiya ng Gemini Live at magkaiba ang tagal ng pagbabahagi.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## Mga built-in na utos

Pindutin muna ang **Stop** kung naka-share pa ang screen o mikropono. I-type ang `open calculator`, `open files`, o `open browser` para buksan ang available na app. Ang `scroll down`, `scroll up 400`, at `scroll down a little` ay nag-i-scroll sa may pointer.

Subukan din ang `next tab`, `zoom in`, `open downloads`, `select all`, at `bold the selection`. Isumite ang `click` gamit ang <kbd>Enter</kbd> para mag-click sa pointer. Nagta-type ang `type Hello` sa aktibong app. Ang `press primary+a` ay Command+A sa Mac o Ctrl+A sa Windows at Linux. May pansamantalang label ang `label Look here`.

Pinapalitan ng `screenshot` ng larawan ang laman ng clipboard. Nagsa-save ang `record 3` ng tahimik na WebM sa Movies o Videos. Puwedeng 1–15 segundo. Sa 20 pagsubok gamit ang `label` sa Apple Silicon Mac na bukas na ang bar, 7.7 ms ang median at 10.1 ms ang ika-95 percentile bago mag-refresh ang screen.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## Kapag may problema

Kasama na ang boses sa Mac at Windows. Doon, karaniwang ginagawang teksto ang sinasabi mo sa sarili mong computer. Sa live na usapan, napupunta ang boses mo sa AI na iyon. Direkta ka ring naririnig ng ChatGPT kapag naka-off ang **Turn speech into text on this computer**, gaya sa simula sa Linux. Tingnan ang **Settings → Voice** bago magsalita. Kung naka-off ang mikropono, buksan ang **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## I-build mula sa source

Ginamit ang [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) sa Codex para sa app, mga test at package para sa tatlong platform.

Gamitin ang Node.js 24 at npm. Sa Linux, i-install muna ang [desktop tools](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Ang `npm run check` ay para sa format at offline tests, ang `npm run smoke` sa hiwalay na graphical test na may sintetikong screen, ang `npm run pack` sa app na wala pang installer, at ang `npm run dist` sa mga installer at archive. Sinusubok ng `npm run test:local -- ollama` ang lokal na modelo. Ang `npm run test:gemini` ay tumatawag ng totoong API at maaaring maningil.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Independiyenteng proyekto ang Opensky. Puwede itong gamitin, baguhin, at i-fork sa ilalim ng [MIT license](../../LICENSE). Walang kailangang Opensky account o pribadong backend. May sariling terms ang mga modelo at serbisyo ng ibang partido. [Mga kredito sa benchmark](../../demo/README.md#credits).

© 2026 Saad Kamal
