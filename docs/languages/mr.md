[← भाषा](README.md) · मराठी · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive साठी सर्वोत्तम मुक्तस्रोत पर्याय

**Opensky हा macOS, Windows आणि Linux साठी मोफत AI डेस्कटॉप एजंट आहे.** बोलून किंवा लिहून त्याला ॲप उघडायला, वेगवेगळ्या विंडोमध्ये क्लिक करायला आणि टाइप करायला सांगा. Codex द्वारे [ChatGPT](#connections) वापरा किंवा [Gemini Live](#connections) निवडा. इंटरनेटशिवाय काम करण्यासाठी [Ollama](#local) आणि [Whisper](#local) वापरा.

**[डाउनलोड](#download)** · [बोलून खरेदी · 33 s](https://saadkamal.github.io/opensky/#demo) · [झटपट सुरुवात](#quick-start) · [Opensky आणि OpenAI Skydive यांची तुलना](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="बोलून खरेदी · 33 s"></a>
</p>

**“ग्राहकांचे अभिप्राय दाखवशील का?”** गुलाबी कॅमेऱ्याच्या पानावर एकच अभिप्राय आहे. तो पांढऱ्या मॉडेलबद्दल असल्याचे Opensky दाखवते.

[कनेक्शन आणि मॉडेल](#connections) · [आपल्या संगणकावर चालवा](#local) · [प्रतिसादाचा वेग](#latency) · [खर्च](#costs) · [स्रोत कोडवरून तयार करा](#build-from-source)

<a id="download"></a>

## डाउनलोड

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ट्रेमधून किंवा **Settings → More → Updates** मध्ये अपडेट शोधा. Opensky दिवसातून एकदा GitHub वरून नवीन आवृत्त्या आणते आणि तुम्ही ते बंद केल्यावर इंस्टॉल करते. `tar.gz` तुम्ही स्वतः अपडेट करा.

| OS | डाउनलोड | इंस्टॉल करा |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG उघडून Opensky **Applications** फोल्डरमध्ये ओढा. |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | इंस्टॉलर चालवा. ZIP असल्यास संपूर्ण फोल्डर उघडून `Opensky.exe` चालवा. |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage साठी `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [डेस्कटॉप साधने](../linux.md) इंस्टॉल करा, संग्रहातील फाइल काढा आणि `./opensky` चालवा. |

Mac आणि Windows डाउनलोडवर डिजिटल स्वाक्षरी आहे. Apple ने Mac अ‍ॅप आणि डिस्क इमेजचे नोटरीकरण केले आहे. Omarchy / Hyprland मध्ये एकच डिस्प्ले सक्रिय ठेवा. X11 साठी `xdotool` वापरले जाते.

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## बोलून खरेदी

मी Opensky ला JB Hi-Fi वर गुलाबी Instax Mini 13 शोधायला, परीक्षणे उघडायला आणि कॅमेरा कार्टमध्ये ठेवायला सांगितले. खरेदी करण्यापूर्वी काम थांबले. उपशीर्षकांसह व्हिडिओ 33 सेकंदांचा आहे. Linux वर ChatGPT आणि GPT-6.3 Astra **Fast** वापरून प्रत्यक्ष कामाला 73 सेकंद लागले. व्हिडिओत मी प्रतीक्षा कमी केली आणि कृत्रिम आवाज व संगीत जोडले. [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![बोलून खरेदी](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![डेस्कटॉप प्रात्यक्षिक · 3 मिनिटे 40 सेकंद · 2048 → LibreOffice → Excalidraw → वॉलपेपर](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[डेस्कटॉप प्रात्यक्षिक · 3 मिनिटे 40 सेकंद · 2048 → LibreOffice → Excalidraw → वॉलपेपर](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## झटपट सुरुवात

1. Opensky उघडा आणि सेटअप पूर्ण करा. ते मायक्रोफोन तपासते, AI निवडायला मदत करते आणि आवश्यक परवानगी मागते.
2. खाते नाही? **Decide later** निवडा आणि सेटअप पूर्ण करा. मग बारमध्ये `label नमस्कार` टाइप करा आणि <kbd>Enter</kbd> दाबा. थोडा वेळ एक लेबल दिसेल. [`open downloads`](../commands.md) तुमचे डाउनलोड फोल्डर उघडते.
3. काही पाठवण्या, विकत घेण्या, हटवण्या, हलवण्या किंवा रेकॉर्ड करण्याआधी Opensky विचारते. **Allow** दाबा किंवा म्हणा. पैसे देण्यासाठी किंवा हटवण्यासाठी क्लिक करावे किंवा की दाबाव्या लागतात.

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac आणि Windows वर आवाज समाविष्ट आहे. तिथे तुमचे बोलणे मुळात तुमच्या संगणकावरच मजकुरात बदलते. थेट संभाषणात तुमचा आवाज त्या AI कडे जातो. **Turn speech into text on this computer** बंद असल्यास ChatGPT देखील तुम्हाला थेट ऐकते. Linux वर सुरुवातीला ते बंद असते. बोलण्याआधी **Settings → Voice** पाहा. मायक्रोफोन बंद असल्यास **Settings → Access** उघडा.

> [!IMPORTANT]
> बार किंवा ट्रेमधील **Stop** सत्र थांबवते. ग्लोबल शॉर्टकट चालत असल्यास <kbd>Esc</kbd> काम थांबवते, एका सेकंदात पुन्हा दाबल्यास बार लपतो. Hyprland मध्ये `opensky --stop` साठी <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> जोडता येतो. **Gemini Live आणि MiniCPM Live शांततेतही माइक आणि मुख्य स्क्रीन शेअर करतात.** MiniCPM याच संगणकावर प्रक्रिया करते. **Start listening when Opensky opens** चालू असल्यास उघडताच शेअरिंग सुरू होते. खासगी विंडो बंद करा व कृती पाहत राहा. झालेली कृती **Stop** ने मागे जात नाही.

[Opensky · Security](../../SECURITY.md)

### मराठीत वापर

**Settings → Voice → Language** उघडा. भाषा बदलण्यासाठी **Automatic** ठेवा किंवा छोट्या आज्ञा व उत्तरांसाठी मराठी निवडा. `खाली स्क्रोल करा` · `वर स्क्रोल करा` · `कॅल्क्युलेटर उघडा` · `ब्राउझर उघडा` लिहिल्यास आज्ञा स्थानिकरीत्या चालते. भाषा आणि अवघड विनंत्या मॉडेलवर अवलंबून आहेत.

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## स्क्रीनशॉट

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky आणि OpenAI Skydive यांची तुलना

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| डाउनलोड | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| कनेक्शन आणि मॉडेल | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [खर्च](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT आवश्यक आहे का?** नाही. अंगभूत कमांडसाठी खाते लागत नाही. क्लाउड सेवांसाठी वेगळे शुल्क लागू शकते.

**इंटरनेटशिवाय आवाजाने नियंत्रण करता येते का?** होय. **Keep it on this Mac** / **this PC** — एकदा 1.9 GB डाउनलोड केल्यावर खाजगी आणि मोफत. [आपल्या संगणकावर चालवा](#local)

**मी Opensky ला काय सांगू शकतो?** “माइक म्यूट करण्याचे बटण दाखव.”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## कनेक्शन आणि मॉडेल

| **Settings → Your AI** | कनेक्शन आणि मॉडेल |
| --- | --- |
| **Use ChatGPT** | तुमचा ChatGPT प्लॅन वापरते. |
| **Keep it on this Mac** / **this PC** | एकदा 1.9 GB डाउनलोड केल्यावर खाजगी आणि मोफत. |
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

## आपल्या संगणकावर चालवा

- **Keep it on this Mac** / **this PC** — एकदा 1.9 GB डाउनलोड केल्यावर खाजगी आणि मोफत.
- **Connect your own server** — Linux वर किंवा स्वतःच्या मॉडेलसाठी सर्व्हर सुरू करा आणि त्याचा पत्ता टाका. Linux वर आवाजासाठी Whisper लागते.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## प्रतिसादाचा वेग

अ‍ॅप स्क्रीनशॉट कधी घेते, अनेक मॉडेलचे एकच चेकबॉक्स का चुकले आणि थेट आवाज व व्हिडिओ चाचणीत मला काय दिसले, हे मी लिहिले आहे. [तांत्रिक लेख](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive कृती चालू असतानाही पाहते आणि ऐकते. संपूर्ण डेस्कटॉप सत्रासाठी OpenAI चा सार्वजनिक API मला सापडला नाही. Gemini Live कृतीदरम्यान माहिती घेते, व्हिडिओ मात्र सेकंदाला एक फ्रेमपर्यंत आहे. Opensky आधी अंगभूत आज्ञा पाहते आणि आवश्यकतेनुसार स्क्रीन कॅप्चर करते.

चाचणीत बोलताना निळा नमुना स्क्रीन लाल केला. आठही प्रयत्नांत लाल ओळखला. Gemini 4 Live आणि Gemini 3.8 Live जोडण्याचा मध्यक 0.83 व 3.47 सेकंद होता. बोलणे संपल्यापासून कृतीच्या विनंतीपर्यंत 1.31 व 1.16 सेकंद. कृत्रिम आवाज व प्रत्यक्ष API वापरले, मोजणी क्लिकच्या आधी थांबली.

48 GB M3 Max वर तयार Whisper ने स्क्रोलची विनंती 369 ms आणि पुन्हा 309 ms मध्ये केली, स्क्रीनशॉट वगळला. तक्त्यात मेमरीत चित्र असल्यापासून खूण तपासेपर्यंतचा मध्यक आणि सातपैकी बरोबर खुणा आहेत. चुकांचाही वेळ मोजला.

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ने तयार मॉडेलच्या सहाही चाचण्यांत नवा रंग ओळखला. मजकूर उत्तराचा मध्यक 1.31 सेकंद होता. वेगळ्या चाचणीत **Memory Saver** मुळे मोजलेली कमाल मेमरी 11.47 वरून 9.89 GiB झाली.

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## खर्च

Opensky मोफत आहे. अंगभूत आज्ञा आणि स्थानिक मॉडेलना API शुल्क नाही. ChatGPT मध्ये Codex कोटा वापरला जातो. USD अंदाज ताशी 6 सेकंदांच्या 30 आज्ञा, प्रत्येकाला एक कृती व पुढचे उत्तर आणि तीन आज्ञांमागे नवे सत्र यावर आहेत. Gemini Live मध्ये आज्ञा तेवढ्याच, शेअरिंगचा वेळ वेगळा आहे.

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## अंगभूत आज्ञा

स्क्रीन किंवा माइक शेअर होत असल्यास आधी **Stop** दाबा. `open calculator`, `open files`, `open browser` उपलब्ध अ‍ॅप उघडतात. `scroll down`, `scroll up 400`, `scroll down a little` पॉइंटरखाली स्क्रोल करतात.

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` वापरून पहा. `click` <kbd>Enter</kbd> ने पाठवा. `type Hello` सक्रिय अ‍ॅपमध्ये लिहिते. `press primary+a` Mac वर Command+A, Windows व Linux वर Ctrl+A पाठवते. `label Look here` तात्पुरते लेबल दाखवते.

`screenshot` क्लिपबोर्डमध्ये स्क्रीनचे चित्र ठेवते. `record 3` Movies किंवा Videos मध्ये विनाआवाज WebM जतन करते, 1–15 सेकंद निवडा. Apple Silicon Mac वर उघड्या बारमध्ये 20 वेळा `label` चालवल्यावर स्क्रीन रिफ्रेशपूर्वी मध्यक 7.7 ms आणि 95वा पर्सेंटाइल 10.1 ms आला.

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## अडचणी सोडवा

Mac आणि Windows वर आवाज समाविष्ट आहे. तिथे तुमचे बोलणे मुळात तुमच्या संगणकावरच मजकुरात बदलते. थेट संभाषणात तुमचा आवाज त्या AI कडे जातो. **Turn speech into text on this computer** बंद असल्यास ChatGPT देखील तुम्हाला थेट ऐकते. Linux वर सुरुवातीला ते बंद असते. बोलण्याआधी **Settings → Voice** पाहा. मायक्रोफोन बंद असल्यास **Settings → Access** उघडा. [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## स्रोत कोडवरून तयार करा

Codex मधील [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) वापरून अ‍ॅप, चाचण्या आणि तिन्ही प्लॅटफॉर्मची पॅकेज बनवली.

Node.js 24 आणि npm वापरा. Linux वर आधी [डेस्कटॉप साधने](../linux.md) बसवा.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` फॉरमॅट व ऑफलाइन चाचण्या, `npm run smoke` कृत्रिम स्क्रीनची स्वतंत्र ग्राफिकल चाचणी, `npm run pack` इंस्टॉलरशिवाय अ‍ॅप, `npm run dist` पॅकेज तयार करते. `npm run test:local -- ollama` स्थानिक मॉडेल आजमावते. `npm run test:gemini` प्रत्यक्ष API वापरते, शुल्क लागू शकते.

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky स्वतंत्र प्रकल्प आहे. [MIT परवान्याने](../../LICENSE) वापर, बदल आणि फोर्क करता येतो. Opensky खाते किंवा खासगी सर्व्हर लागत नाही. बाह्य सेवा व मॉडेलना त्यांचे नियम आहेत. [चाचण्यांचे श्रेय](../../demo/README.md#credits).

© 2026 Saad Kamal
