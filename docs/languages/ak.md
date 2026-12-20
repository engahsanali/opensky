[← Kasa ahorow](README.md) · Akan · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — Dwumadi a ne koodu da hɔ ma obiara a eye paa a wubetumi de asi OpenAI Skydive ananmu

**Opensky yɛ AI boafo a wubetumi de adi dwuma kwa wɔ macOS, Windows ne Linux so.** Fa wo nne anaa nkyerɛwee ka kyerɛ no sɛ ɛmmue dwumadi bi, ɛnklik anaa ɛnkyerɛw wɔ mfɛnsere ahorow mu. Fa [ChatGPT](#connections) di dwuma fa Codex so, paw [Gemini Live](#connections) anaa fa [Ollama](#local) ne [Whisper](#local) di dwuma a intanɛt nni hɔ.

**[Twe Opensky](#download)** · [Fa nne tɔ ade · 33 s](https://saadkamal.github.io/opensky/#demo) · [Hyɛ ase](#quick-start) · [Opensky ne OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="Fa nne tɔ ade · 33 s"></a>
</p>

**“Wubetumi akyerɛ me nea adetɔfo aka?”** Opensky hu sɛ nea adetɔfo aka wɔ kamera a ɛyɛ pink no ho no fa nea ɛyɛ fitaa no ho.

[Ahyɛde a ɛyɛ adwuma wɔ kɔmputa no so](#commands) · [Paw nkitahodi](#connections) · [AI a ɛyɛ adwuma wɔ wo kɔmputa no so](#local) · [Mmuae no ahoɔhare](#latency) · [Ɛka](#costs) · [Fa koodu no yɛ Opensky](#build-from-source)

<a id="download"></a>

## Twe Opensky

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

| Sistem | Twe Opensky | Hyehyɛ |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [**DMG**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | Bue DMG na twe Opensky kɔ **Applications**. |
| Windows · x64 · 0.9.7 | [**EXE**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | Bue `Setup.exe`. Sɛ wopaw ZIP a, yi folda no nyinaa fi mu na bue `Opensky.exe`. |
| Linux · x64 · 0.9.7 | [**AppImage**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [**tar.gz**](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | Hyehyɛ [kɔmputa nnwinnade](../linux.md), yi nkrataa a wɔamia no fi mu na bue `./opensky`. Sɛ wode AppImage di dwuma a (`chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`). |

Wɔde dijitaal nsaano nkyerɛwee ahyɛ Mac ne Windows fael no ase. Apple agye Mac dwumadi ne disk mfonini no atom. X11 de `xdotool` di dwuma. Wɔ Omarchy so, di Hyprland akwankyerɛ no akyi na ma adwumahyɛbea no ntena mfɛnsere no so na hyehyɛ akwan tiawa. Hyprland hia skrin baako a ɛreyɛ adwuma.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

Hwehwɛ nkɔso foforo wɔ tray no mu anaa **Settings → More → Updates**. Opensky fa nkɔso foforo fi GitHub pɛnkoro da biara, na sɛ woto mu a ɛde hyɛ mu. Wo ara yɛ `tar.gz` no foforo.

<a id="quick-start"></a>

## Hyɛ ase

1. Bue Opensky na di nhyehyɛe no akyi. Ɛsɔ wo microphone hwɛ, ɛboa wo ma wopaw AI, na ɛsrɛ kwan a ehia.
2. Wunni akawnt? Paw **Decide later** na wie nhyehyɛe no. Afei kyerɛw `label Akwaaba` wɔ bar no mu na mia <kbd>Enter</kbd>. Nkyerɛwee bi bɛda adi kakra. [`open downloads`](../commands.md) bue wo Downloads folda.
3. Opensky bisa wo ansa na akɔmena, atɔ, apopa, atu anaa akyere biribi. Mia anaa ka **Allow**. Sɛ wutua ka anaa wopopa biribi a, ɛsɛ sɛ woklik anaa womia safoa no.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Nne ka ho wɔ Mac ne Windows so. Ɛhɔ no, wo kasa dan nkyerɛwee wɔ wo kɔmputa so gye sɛ wosesa no. Wɔ nkɔmmɔbɔ a ɛrekɔ so mu no, wo nne kɔ AI no nkyɛn. ChatGPT nso te wo nne tẽẽ sɛ **Turn speech into text on this computer** adum a, sɛnea ɛte wɔ Linux so mfitiase no. Hwɛ **Settings → Voice** ansa na woakasa. Sɛ microphone no adum a, bue **Settings → Access**.

### Fa wo kasa di dwuma

Bue **Settings → Voice → Language**. Paw **Automatic** na kasa nsesa anaa paw Akan. Fa AI a ɛte Twi sɔ `Dɛn na wuhu?` hwɛ. Ahyɛde a edidi so no tumi yɛ adwuma a AI nka ho.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [Whisper · 12](../benchmarks/whisper.md)

<a id="commands"></a>

## Ahyɛde a ɛyɛ adwuma wɔ kɔmputa no so

| Ahyɛde | Nea ɛba |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Ebue dwumadi a ɛwɔ kɔmputa no so. |
| `scroll down` · `scroll up 400` | Ɛpia krataafa no wɔ baabi a pointer no si. |
| `click` | Ɛmia baabi a pointer no si. Fa Enter mena. |
| `type Hello` | Ɛkyerɛw “Hello” wɔ dwumadi a ɛwɔ anim no mu. |
| `press primary+a` | Ɛde Command+A mena wɔ Mac so anaa Ctrl+A wɔ Windows ne Linux so. |
| `label Akwaaba` · `label Look here` | Ɛda nkyerɛwee bi adi bere tiaa bi. |
| `screenshot` | Ɛde skrin no mfonini si nea woakɔpi no ananmu. |
| `record 3` | Ɛkora WebM a nne nni mu wɔ Movies anaa Videos mu. Paw simasin 1–15. |

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

Mia **Stop** wɔ adwumahyɛbea no anaa sistɛm tray mu ansa na woakyerɛw ahyɛde, sɛ wopɛ sɛ wugyae nkyɛmu a. <kbd>Esc</kbd> gyae adwuma sɛ ɔkwan tiawa no yɛ adwuma. Mia bio wɔ simasin baako mu na ɛde adwumahyɛbea no sie. Wɔ Hyprland so, hyehyɛ [Super + Alt + Esc](../../packaging/omarchy/opensky.lua) anaa fa `opensky --stop`. Nea ayɛ dada no, Stop ntumi nsan mfa.

## Fa nne tɔ ade

Wɔ video no mu no, Opensky huu Instax Mini 13 a ne kɔla yɛ pink wɔ JB Hi-Fi. Ebuee adetɔfo nsɛm, na wɔsrɛɛ no no, ɛde mfiri no too kɛntɛn mu. GPT-6.3 Astra wɔ **Fast** mu wɔ Linux so gyee simasin 73. Wotwaa bere a wɔde twɛn no so na wɔde nne ne nnwom kaa ho.

[![Fa nne tɔ ade · 33 s](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[**Fa nne tɔ ade · 33 s**](https://saadkamal.github.io/opensky/#demo) · [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![3:40 · 2048 → LibreOffice → Excalidraw → skrin akyigyina foforo](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[**3:40 · 2048 → LibreOffice → Excalidraw → skrin akyigyina foforo**](https://saadkamal.github.io/opensky/#stargazing)

### Opensky mfɛnsere

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky ne OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| Twe Opensky | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| Paw nkitahodi | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [Ɛka](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**Mehia ChatGPT anaa?** Dabi. Wubetumi de ahyɛde a ɛka dwumadi no ho no adi dwuma a wunni akontaabu. Ebia intanɛt so nnwuma bi begye sika.

**Metumi de me nne adi dwuma a minnya intanɛt anaa?** Yiw. **Keep it on this Mac** / **this PC** — Ɛyɛ kokoam na wontua hwee, bere a woatwe 1.9 GB pɛnkoro no. [AI a ɛyɛ adwuma wɔ wo kɔmputa no so](#local)

**Dɛn na metumi abisa?** “Kyerɛ me bɔtn a wɔde dum maekrofon no.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## Paw nkitahodi

| **Settings → Your AI** | Paw nkitahodi |
| --- | --- |
| **Use ChatGPT** | Ɛde wo ChatGPT nhyehyɛe di dwuma. |
| **Keep it on this Mac** / **this PC** | Ɛyɛ kokoam na wontua hwee, bere a woatwe 1.9 GB pɛnkoro no. |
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

## AI a ɛyɛ adwuma wɔ wo kɔmputa no so

- **Keep it on this Mac** / **this PC** — Ɛyɛ kokoam na wontua hwee, bere a woatwe 1.9 GB pɛnkoro no.
- **Connect your own server** — Wɔ Linux so, anaa sɛ wopɛ w’ankasa model a, fi server ase na kyerɛw ne address. Nne wɔ Linux so hia Whisper.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

## Ankorankoro nsɛm

Gemini Live ne MiniCPM Live kyɛ maekrofon ne skrin titiriw no sɛ woyɛ dinn mpo. MiniCPM yɛ adwuma wɔ kɔmputa no so na sɛ egyae mpofirim a, ebetumi agyaw fael bere tiaa bi. **Start listening when Opensky opens** fi ase kyɛ bere a wubue no. To ankorankoro mfɛnsere mu, na hwɛ biribiara a ɛyɛ. AI betumi amia baabi a ɛmfata anaa afa krataafa nsɛm sɛ ahyɛde.

[SECURITY.md](../../SECURITY.md) · [Linux / Omarchy](../linux.md)

<a id="latency"></a>

## Mmuae no ahoɔhare

Wɔ sɔhwɛ mu no, akyi kɔla sesaa fii bruu kɔɔ kɔkɔɔ wɔ kasa no mfinimfini. Mmuae awotwe nyinaa kae sɛ kɔkɔɔ. Bere a ɛde hyehyɛ nkitahodi ne bere a efi kasa awiei kɔ abisade a edi kan no yɛ 0.83 ne 1.31 s ma Gemini 4 Live, ne 3.47 ne 1.16 s ma Gemini 3.8 Live wɔ OpenRouter. Wɔankan bɔtn a ɛmia no. Gemini tumi mena [mfonini baako simasin biara](https://aistudio.google.com/docs/live-api/capabilities#sending-video). [Skydive](https://learn.chatgpt.com/docs/features/skydive) sɔhwɛ no susuw bere a ɛde hu nsakrae na ɛmia bɔtn.

Wɔ M3 Max a ɛwɔ 48 GB so, Whisper a ayɛ krado no de ahyɛde a ɛpia krataafa no mena 369 ms wɔ nne a etwa to no akyi, na ɛyɛɛ 309 ms bere a wɔsan yɛe. Anhia mfonini. `label` sɔhwɛ 20 a adwumahyɛbea no abue no mfinimfini yɛ 7.7 ms. Tebea no kyerɛ sɔhwɛ ason wɔ AI biara ho, fi mfonini a ɛwɔ memory mu kosi sɛ wɔhwɛ agyiraehyɛde no. MiniCPM huu kɔla foforo no mprɛnsa abien nyinaa, 1.31 s wɔ mfinimfini. Wɔ sɔhwɛ foforo mu, Memory Saver tew memory a ɛdɔɔso sen biara fi 11.47 kɔ 9.89 GiB.

| AI a ɛte mfonini ase | Bere a ɛwɔ mfinimfini | Nsɛnkyerɛnne a eduu baabi a ɛsɛ |
| --- | --- | --- |
| Qwen3-VL 2B · Ollama | 1.14 s | 7/7 |
| Gemma 3 4B · Ollama | 1.58 s | 1/7 |
| Qwen4 35B-A3B · MonstarX Studio | 1.77 s | 7/7 |
| Qwen3-VL 4B · Ollama | 2.33 s | 7/7 |
| Qwen3-VL 8B · Ollama | 4.94 s | 7/7 |

[Opensky](https://saadkamal.github.io/opensky/inside-opensky/) · [Gemini Live](../latency.md) · [Whisper](../benchmarks/whisper.md) · [CSV / JSON](../benchmarks/)

<a id="costs"></a>

## Ɛka

Opensky yɛ kwa. Ahyɛde ne AI a ɛwɔ kɔmputa so no nni API ka. ChatGPT de Codex kyɛfa di dwuma. USD akontaa no gyina ahyɛde 30 a emu biara yɛ simasin asia wɔ dɔnhwerew mu, adwuma ne akyi asɛm baako wɔ ahyɛde biara ho, ne nhyiam foforo wɔ ahyɛde abiɛsa akyi. Bere a wɔkyɛ skrin no na ɛsono wɔ Gemini Live nkyerɛwde abien no mu.

| Nkitahodi | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min/h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min/h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md) · `npm run costs`

## Siesie ɔhaw

Nne ka ho wɔ Mac ne Windows so. Ɛhɔ no, wo kasa dan nkyerɛwee wɔ wo kɔmputa so gye sɛ wosesa no. Wɔ nkɔmmɔbɔ a ɛrekɔ so mu no, wo nne kɔ AI no nkyɛn. ChatGPT nso te wo nne tẽẽ sɛ **Turn speech into text on this computer** adum a, sɛnea ɛte wɔ Linux so mfitiase no. Hwɛ **Settings → Voice** ansa na woakasa. Sɛ microphone no adum a, bue **Settings → Access**. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

<a id="build-from-source"></a>

## Fa koodu no yɛ Opensky

Wɔde [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) wɔ Codex mu yɛɛ dwumadi, sɔhwɛ ne fael a wɔde hyehyɛ no.

Fa Node.js 24 ne npm. Wɔ Linux so, di kan hyehyɛ [kɔmputa nnwinnade](../linux.md).

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

Fa `npm run check` sɔ koodu no hwɛ a intanɛt nni hɔ, `npm run smoke` sɔ skrin no hwɛ, ne `npm run test:local -- ollama` sɔ kɔmputa AI hwɛ. `npm run pack` ne `npm run dist -- --publish never` yɛ fael a wɔde hyehyɛ. `npm run test:gemini` betumi de API ka aba.

## Ntoboa ne tumi krataa

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/commands.js`](../../app/commands.js) · [`app/main.js`](../../app/main.js) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml) · [MIT](../../LICENSE) · [Demo](../../demo/README.md#credits)

Opensky yɛ dwumadi a ɛde ne ho wɔ MIT tumi krataa ase. Wubetumi de adi dwuma, asesa anaa ayɛ wo de. Enhia Opensky akawnt anaa server a ɛyɛ kokoam. Nnwinnade ne AI a efi afoforo nkyɛn no wɔ wɔn ankasa nhyehyɛe. Hokwan 2026 Saad Kamal ne wɔn a wɔboa Opensky.
