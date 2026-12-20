[← ഭാഷകൾ](README.md) · മലയാളം · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive-നുള്ള ഏറ്റവും മികച്ച ഓപ്പൺ സോഴ്സ് ബദൽ

**macOS, Windows, Linux എന്നിവയ്ക്കുള്ള സൗജന്യ AI സഹായിയാണ് Opensky.** ആപ്പുകൾ തുറക്കാനും പല വിൻഡോകളിൽ ക്ലിക്ക് ചെയ്യാനും ടൈപ്പ് ചെയ്യാനും ശബ്ദത്തിലൂടെയോ എഴുത്തിലൂടെയോ ആവശ്യപ്പെടാം. Codex വഴി [ChatGPT](#connections) ഉപയോഗിക്കാം അല്ലെങ്കിൽ [Gemini Live](#connections) തിരഞ്ഞെടുക്കാം. ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കാൻ [Ollama](#local), [Whisper](#local) എന്നിവ ഉപയോഗിക്കുക.

**[ഡൗൺലോഡ്](#download)** · [സംസാരിച്ച് സാധനം വാങ്ങുക · 33 s](https://saadkamal.github.io/opensky/#demo) · [വേഗത്തിൽ തുടങ്ങാം](#quick-start) · [Opensky യും OpenAI Skydive ഉം തമ്മിലുള്ള താരതമ്യം](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="സംസാരിച്ച് സാധനം വാങ്ങുക · 33 s"></a>
</p>

**“റിവ്യൂകൾ കാണിക്കാമോ?”** പിങ്ക് ക്യാമറയുടെ പേജിലെ ഒരേയൊരു റിവ്യൂ വെള്ള മോഡലിനെക്കുറിച്ചാണെന്ന് Opensky ചൂണ്ടിക്കാട്ടുന്നു.

[കണക്ഷനും മോഡലും](#connections) · [സ്വന്തം കമ്പ്യൂട്ടറിൽ പ്രവർത്തിപ്പിക്കുക](#local) · [പ്രതികരണവേഗം](#latency) · [ചെലവ്](#costs) · [സോഴ്സ് കോഡിൽനിന്ന് നിർമിക്കുക](#build-from-source)

<a id="download"></a>

## ഡൗൺലോഡ്

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ട്രേയിൽ നിന്നോ **Settings → More → Updates** എന്നതിലോ അപ്‌ഡേറ്റുകൾ നോക്കുക. Opensky ദിവസത്തിൽ ഒരിക്കൽ GitHub-ൽ നിന്ന് പുതിയ പതിപ്പുകൾ എടുക്കും, നിങ്ങൾ അത് അടയ്ക്കുമ്പോൾ ഇൻസ്റ്റാൾ ചെയ്യും. `tar.gz` നിങ്ങൾ തന്നെ പുതുക്കണം.

| OS | ഡൗൺലോഡ് | ഇൻസ്റ്റാൾ ചെയ്യുക |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG തുറന്ന് Opensky **Applications** ഫോൾഡറിലേക്ക് വലിച്ചിടുക. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | ഇൻസ്റ്റാളർ പ്രവർത്തിപ്പിക്കുക. ZIP ഉപയോഗിച്ചാൽ ഫോൾഡർ മുഴുവൻ അൺസിപ്പ് ചെയ്ത് `Opensky.exe` തുറക്കുക. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage-ന് `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [ഡെസ്ക്ടോപ്പ് ഉപകരണങ്ങൾ](../linux.md) ഇൻസ്റ്റാൾ ചെയ്ത് ആർക്കൈവ് പുറത്തെടുത്ത് `./opensky` പ്രവർത്തിപ്പിക്കുക. |

Mac, Windows ഡൗൺലോഡുകൾ ഡിജിറ്റൽ ഒപ്പിട്ടവയാണ്. Mac ആപ്പും ഡിസ്ക് ഇമേജും Apple നോട്ടറൈസ് ചെയ്തു. Omarchy / Hyprland ഉപയോഗിക്കുമ്പോൾ ഒരു ഡിസ്പ്ലേ മാത്രം സജീവമാക്കുക. X11-ൽ `xdotool` ഉപയോഗിക്കുന്നു.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## സംസാരിച്ച് സാധനം വാങ്ങുക

JB Hi-Fi-യിൽ പിങ്ക് Instax Mini 13 കണ്ടെത്താനും റിവ്യൂ തുറക്കാനും ക്യാമറ കാർട്ടിലേക്ക് ചേർക്കാനും ആവശ്യപ്പെട്ടു. വാങ്ങുന്നതിനു മുമ്പ് പ്രവൃത്തി അവസാനിച്ചു. അടിക്കുറിപ്പുകളുള്ള വീഡിയോ 33 സെക്കൻഡാണ്. Linux-ൽ ChatGPT, GPT-6.3 Astra **Fast** എന്നിവ ഉപയോഗിച്ച യഥാർഥ പ്രവർത്തനം 73 സെക്കൻഡ് എടുത്തു. വീഡിയോയിൽ കാത്തിരിപ്പ് വെട്ടിക്കുറച്ച് കൃത്രിമ ശബ്ദവും സംഗീതവും ചേർത്തു. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![സംസാരിച്ച് സാധനം വാങ്ങുക](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![ഡെസ്ക്ടോപ്പ് ഡെമോ · 3 മിനിറ്റ് 40 സെക്കൻഡ് · 2048 → LibreOffice → Excalidraw → വാൾപേപ്പർ](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[ഡെസ്ക്ടോപ്പ് ഡെമോ · 3 മിനിറ്റ് 40 സെക്കൻഡ് · 2048 → LibreOffice → Excalidraw → വാൾപേപ്പർ](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## വേഗത്തിൽ തുടങ്ങാം

1. Opensky തുറന്ന് സെറ്റപ്പ് പിന്തുടരുക. അത് മൈക്രോഫോൺ പരീക്ഷിക്കും, AI തിരഞ്ഞെടുക്കാൻ സഹായിക്കും, ആവശ്യമായ അനുമതി ചോദിക്കും.
2. അക്കൗണ്ട് ഇല്ലേ? **Decide later** തിരഞ്ഞെടുത്ത് സെറ്റപ്പ് പൂർത്തിയാക്കുക. പിന്നെ ബാറിൽ `label നമസ്കാരം` എന്ന് ടൈപ്പ് ചെയ്ത് <kbd>Enter</kbd> അമർത്തുക. ഒരു ലേബൽ അൽപനേരം കാണാം. [`open downloads`](../commands.md) ഡൗൺലോഡ് ഫോൾഡർ തുറക്കും.
3. എന്തെങ്കിലും അയയ്ക്കുന്നതിനോ വാങ്ങുന്നതിനോ ഇല്ലാതാക്കുന്നതിനോ മാറ്റുന്നതിനോ റെക്കോർഡ് ചെയ്യുന്നതിനോ മുമ്പ് Opensky ചോദിക്കും. **Allow** അമർത്തുക അല്ലെങ്കിൽ പറയുക. പണമടയ്ക്കാനും ഇല്ലാതാക്കാനും ക്ലിക്ക് ചെയ്യണം അല്ലെങ്കിൽ കീകൾ അമർത്തണം.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac, Windows എന്നിവയിൽ ശബ്ദം ഉൾപ്പെടുന്നു. അവിടെ നിങ്ങളുടെ സംസാരം സാധാരണയായി നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ തന്നെ ടെക്സ്റ്റാകും. ലൈവ് സംഭാഷണത്തിൽ നിങ്ങളുടെ ശബ്ദം ആ AI-ലേക്ക് പോകും. **Turn speech into text on this computer** ഓഫാണെങ്കിൽ ChatGPT-യും നിങ്ങളെ നേരിട്ട് കേൾക്കും. Linux-ൽ തുടക്കത്തിൽ ഇത് ഓഫാണ്. സംസാരിക്കുന്നതിന് മുമ്പ് **Settings → Voice** നോക്കുക. മൈക്രോഫോൺ ഓഫാണെങ്കിൽ **Settings → Access** തുറക്കുക.

> [!IMPORTANT]
> ബാറിലോ ട്രേയിലോ ഉള്ള **Stop** സെഷൻ അവസാനിപ്പിക്കും. ഗ്ലോബൽ ഷോർട്ട്കട്ട് പ്രവർത്തിച്ചാൽ <kbd>Esc</kbd> പ്രവൃത്തി നിർത്തും, ഒരു സെക്കൻഡിനുള്ളിൽ വീണ്ടും അമർത്തിയാൽ ബാർ മറയും. Hyprland-ൽ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> എന്നതിന് `opensky --stop` നൽകാം. **Gemini Live, MiniCPM Live എന്നിവ നിശ്ശബ്ദതയിലും മൈക്കും പ്രധാന സ്ക്രീനും പങ്കിടുന്നു.** MiniCPM ഈ കമ്പ്യൂട്ടറിൽത്തന്നെ പ്രോസസ് ചെയ്യുന്നു. **Start listening when Opensky opens** പ്രവർത്തിപ്പിച്ചാൽ ആപ്പ് തുറക്കുമ്പോൾ പങ്കിടൽ തുടങ്ങും. സ്വകാര്യ വിൻഡോകൾ അടച്ച് പ്രവർത്തനങ്ങൾ നിരീക്ഷിക്കുക. കഴിഞ്ഞ ക്ലിക്കുകളോ ടൈപ്പിങ്ങോ **Stop** വഴി പഴയപടിയാകില്ല.

[Opensky · Security](../../SECURITY.md)

### മലയാളത്തിൽ ഉപയോഗിക്കുക

**Settings → Voice → Language** തുറക്കുക. ഭാഷകൾ മാറിമാറി ഉപയോഗിക്കുന്നെങ്കിൽ **Automatic** വെക്കുക. ഹ്രസ്വ ശബ്ദനിർദേശങ്ങൾക്കും മറുപടികൾക്കും മലയാളം തിരഞ്ഞെടുക്കാം. `താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ` · `മുകളിലേക്ക് സ്ക്രോൾ ചെയ്യൂ` · `കാൽക്കുലേറ്റർ തുറക്കൂ` · `ബ്രൗസർ തുറക്കൂ` ടൈപ്പ് ചെയ്താൽ പ്രാദേശികമായി പ്രവർത്തിക്കും. സങ്കീർണ അഭ്യർഥനകളും ശബ്ദഭാഷയും മോഡലിനെ ആശ്രയിക്കുന്നു.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## സ്ക്രീൻഷോട്ടുകൾ

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky യും OpenAI Skydive ഉം തമ്മിലുള്ള താരതമ്യം

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ഡൗൺലോഡ് | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| കണക്ഷനും മോഡലും | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ചെലവ്](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT ആവശ്യമാണോ?** ഇല്ല. ആപ്പിലുള്ള കമാൻഡുകൾക്ക് അക്കൗണ്ട് വേണ്ട. ക്ലൗഡ് സേവനങ്ങൾക്ക് അധിക നിരക്ക് ഈടാക്കിയേക്കാം.

**ഇന്റർനെറ്റ് ഇല്ലാതെ ശബ്ദം ഉപയോഗിച്ച് നിയന്ത്രിക്കാമോ?** അതെ. **Keep it on this Mac** / **this PC** — ഒരിക്കൽ 1.9 GB ഡൗൺലോഡ് ചെയ്താൽ സ്വകാര്യവും സൗജന്യവും. [സ്വന്തം കമ്പ്യൂട്ടറിൽ പ്രവർത്തിപ്പിക്കുക](#local)

**എനിക്ക് Opensky-യോട് എന്ത് ചോദിക്കാം?** “മൈക്ക് മ്യൂട്ട് ചെയ്യാനുള്ള ബട്ടൺ കാണിക്കൂ.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## കണക്ഷനും മോഡലും

| **Settings → Your AI** | കണക്ഷനും മോഡലും |
| --- | --- |
| **Use ChatGPT** | നിങ്ങളുടെ ChatGPT പ്ലാൻ ഉപയോഗിക്കുന്നു. |
| **Keep it on this Mac** / **this PC** | ഒരിക്കൽ 1.9 GB ഡൗൺലോഡ് ചെയ്താൽ സ്വകാര്യവും സൗജന്യവും. |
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

## സ്വന്തം കമ്പ്യൂട്ടറിൽ പ്രവർത്തിപ്പിക്കുക

- **Keep it on this Mac** / **this PC** — ഒരിക്കൽ 1.9 GB ഡൗൺലോഡ് ചെയ്താൽ സ്വകാര്യവും സൗജന്യവും.
- **Connect your own server** — Linux-ൽ, അല്ലെങ്കിൽ സ്വന്തം മോഡലിന്, ഒരു സെർവർ തുടങ്ങി വിലാസം നൽകുക. Linux-ൽ ശബ്ദത്തിന് Whisper വേണം.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## പ്രതികരണവേഗം

ആപ്പ് എപ്പോൾ സ്ക്രീൻ പകർത്തുന്നു, ഒരേ ചെക്ക്ബോക്സ് പല മോഡലുകൾക്കും തെറ്റിയത് എന്തുകൊണ്ട്, തത്സമയ ഓഡിയോയും വീഡിയോയും പരീക്ഷിച്ചപ്പോൾ എന്തു മനസ്സിലായി എന്നിവ ഞാൻ എഴുതിയിട്ടുണ്ട്. [സാങ്കേതിക ലേഖനം](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive പ്രവർത്തിക്കുന്നതിനിടെയും കേൾക്കുകയും കാണുകയും ചെയ്യുന്നു. പൂർണ ഡെസ്ക്ടോപ്പ് സെഷനുള്ള OpenAI-യുടെ പൊതു API കണ്ടെത്താനായില്ല. Gemini Live പ്രവർത്തനത്തിനിടെ മാറ്റങ്ങൾ സ്വീകരിക്കും. വീഡിയോ സെക്കൻഡിൽ ഒരു ഫ്രെയിം വരെയാണ്. Opensky ആദ്യം ഉൾപ്പെടുത്തിയ കമാൻഡ് പരിശോധിച്ച് ആവശ്യമെങ്കിൽ സ്ക്രീൻ പകർത്തുന്നു.

സംസാരത്തിനിടെ കൃത്രിമ സ്ക്രീൻ നീലയിൽനിന്ന് ചുവപ്പാക്കി. എട്ടു ശ്രമങ്ങളിലും ചുവപ്പ് തിരിച്ചറിഞ്ഞു. Gemini 4 Live, Gemini 3.8 Live എന്നിവ കണക്റ്റ് ചെയ്യാനുള്ള മധ്യകം 0.83, 3.47 സെക്കൻഡ്, സംസാരം തീർന്നതുമുതൽ ആദ്യ പ്രവർത്തന അഭ്യർഥന വരെ 1.31, 1.16 സെക്കൻഡായിരുന്നു. കൃത്രിമ ശബ്ദവും യഥാർഥ API-യും ഉപയോഗിച്ചു. ക്ലിക്കിനും ടൈപ്പിങ്ങിനും മുമ്പ് സമയം നിർത്തി.

48 GB M3 Max-ൽ തയ്യാറാക്കിയ Whisper സ്ക്രോൾ അഭ്യർഥന 369 ms-ലും ആവർത്തനത്തിൽ 309 ms-ലും നൽകി. സ്ക്രീൻഷോട്ട് എടുത്തില്ല. ചിത്രം മെമ്മറിയിൽ ഉള്ളപ്പോൾ തുടങ്ങി സ്ഥാനം പരിശോധിക്കുന്നതുവരെയുള്ള മധ്യകവും ഏഴിൽ ശരിയായ സ്ഥാനങ്ങളും പട്ടികയിലുണ്ട്. തെറ്റിയ ശ്രമങ്ങളുടെ സമയവും ഉൾപ്പെടുത്തി.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live തയ്യാറായ ആറു ടെസ്റ്റിലും പുതിയ നിറം കണ്ടെത്തി. എഴുത്ത് മറുപടിയുടെ മധ്യകം 1.31 സെക്കൻഡ്. മറ്റൊരു പരീക്ഷണത്തിൽ **Memory Saver** അളന്ന പരമാവധി മെമ്മറി 11.47-ൽനിന്ന് 9.89 GiB ആക്കി.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ചെലവ്

Opensky സൗജന്യമാണ്. ഉൾപ്പെടുത്തിയ കമാൻഡുകൾക്കും ലോക്കൽ മോഡലുകൾക്കും API ഫീസില്ല. ChatGPT Codex ക്വോട്ട ഉപയോഗിക്കുന്നു. USD കണക്ക് മണിക്കൂറിൽ ആറു സെക്കൻഡ് വീതമുള്ള 30 വോയ്സ് കമാൻഡ്, ഒന്നിന് ഒരു പ്രവൃത്തിയും അതിനു ശേഷമുള്ള മറുപടിയും, മൂന്നിന് ഒരു പുതിയ സെഷൻ എന്നിങ്ങനെയാണ്. Gemini Live-ലെ രണ്ടു കണക്കിനും കമാൻഡുകളുടെ എണ്ണം തുല്യം, പങ്കിടൽ സമയം വേറെ.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## ഉൾപ്പെടുത്തിയ കമാൻഡുകൾ

സ്ക്രീനോ മൈക്കോ പങ്കിടുന്നെങ്കിൽ ആദ്യം **Stop** അമർത്തുക. `open calculator`, `open files`, `open browser` ലഭ്യമായ ആപ്പുകൾ തുറക്കും. `scroll down`, `scroll up 400`, `scroll down a little` പോയിന്ററിന് താഴെ സ്ക്രോൾ ചെയ്യും.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` പരീക്ഷിക്കുക. `click` <kbd>Enter</kbd> വഴി അയക്കുക. `type Hello` സജീവ ആപ്പിൽ ടൈപ്പ് ചെയ്യും. `press primary+a` Mac-ൽ Command+A, Windows-ലും Linux-ലും Ctrl+A അയക്കും. `label Look here` താൽക്കാലിക ലേബൽ കാണിക്കും.

`screenshot` ക്ലിപ്പ്ബോർഡിലെ ഉള്ളടക്കത്തെ സ്ക്രീൻ ചിത്രമാക്കി മാറ്റും. `record 3` Movies അല്ലെങ്കിൽ Videos-ൽ ശബ്ദമില്ലാത്ത WebM സേവ് ചെയ്യും, 1–15 സെക്കൻഡ് തിരഞ്ഞെടുക്കാം. Apple Silicon Mac-ൽ ബാർ തുറന്ന് 20 തവണ `label` പരീക്ഷിച്ചപ്പോൾ സ്ക്രീൻ പുതുക്കുന്നതിനു മുമ്പുള്ള മധ്യകം 7.7 ms, 95-ാം പെർസെൻ്റൈൽ 10.1 ms.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## പ്രശ്നപരിഹാരം

Mac, Windows എന്നിവയിൽ ശബ്ദം ഉൾപ്പെടുന്നു. അവിടെ നിങ്ങളുടെ സംസാരം സാധാരണയായി നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ തന്നെ ടെക്സ്റ്റാകും. ലൈവ് സംഭാഷണത്തിൽ നിങ്ങളുടെ ശബ്ദം ആ AI-ലേക്ക് പോകും. **Turn speech into text on this computer** ഓഫാണെങ്കിൽ ChatGPT-യും നിങ്ങളെ നേരിട്ട് കേൾക്കും. Linux-ൽ തുടക്കത്തിൽ ഇത് ഓഫാണ്. സംസാരിക്കുന്നതിന് മുമ്പ് **Settings → Voice** നോക്കുക. മൈക്രോഫോൺ ഓഫാണെങ്കിൽ **Settings → Access** തുറക്കുക. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## സോഴ്സ് കോഡിൽനിന്ന് നിർമിക്കുക

Codex-ൽ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ഉപയോഗിച്ച് ആപ്പും ടെസ്റ്റുകളും മൂന്നു പ്ലാറ്റ്ഫോമിനും വേണ്ട പാക്കേജുകളും നിർമിച്ചു.

Node.js 24, npm ഉപയോഗിക്കുക. Linux-ൽ ആദ്യം [ഡെസ്ക്ടോപ്പ് ഉപകരണങ്ങൾ](../linux.md) ഇൻസ്റ്റാൾ ചെയ്യുക.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ഫോർമാറ്റും ഓഫ്‌ലൈൻ ടെസ്റ്റും, `npm run smoke` കൃത്രിമ സ്ക്രീനുള്ള വേറിട്ട ഗ്രാഫിക്കൽ ടെസ്റ്റ്, `npm run pack` ഇൻസ്റ്റാളറില്ലാത്ത ആപ്പ്, `npm run dist` ഇൻസ്റ്റാളർ പാക്കേജുകൾ നിർമിക്കും. `npm run test:local -- ollama` ലോക്കൽ മോഡൽ പരീക്ഷിക്കും. `npm run test:gemini` യഥാർഥ API ഉപയോഗിക്കും, പണം ഈടാക്കിയേക്കാം.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky സ്വതന്ത്ര പദ്ധതിയാണ്. [MIT ലൈസൻസ്](../../LICENSE) പ്രകാരം ഉപയോഗിക്കാം, മാറ്റാം, ഫോർക്കു ചെയ്യാം. Opensky അക്കൗണ്ടോ സ്വകാര്യ സെർവറോ വേണ്ട. മറ്റു സേവനങ്ങൾക്കും മോഡലുകൾക്കും അവരുടേതായ നിബന്ധനകളുണ്ട്. [പരീക്ഷണത്തിൽ പങ്കെടുത്തവർ](../../demo/README.md#credits).

© 2026 Saad Kamal
