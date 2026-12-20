[← भाषाएँ](README.md) · हिन्दी · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive का सबसे अच्छा ओपन सोर्स विकल्प

**Opensky, macOS, Windows और Linux के लिए एक मुफ़्त AI डेस्कटॉप एजेंट है।** इसे बोलकर या लिखकर ऐप खोलने, अलग-अलग विंडो में क्लिक करने और टाइप करने को कहें। Codex के ज़रिए [ChatGPT](#connections) इस्तेमाल करें या [Gemini Live](#connections) चुनें। ऑफ़लाइन काम करने के लिए [Ollama](#local) और [Whisper](#local) चुनें।

**[डाउनलोड](#download)** · [बोलकर खरीदारी · 33 सेकंड](https://saadkamal.github.io/opensky/#demo) · [पहली बार इस्तेमाल](#quick-start) · [Opensky और OpenAI Skydive की तुलना](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="बोलकर खरीदारी · 33 सेकंड"></a>
</p>

**“क्या तुम मुझे रिव्यू दिखा सकते हो?”** गुलाबी कैमरे के पेज पर एक ही रिव्यू है। Opensky बताता है कि यह सफ़ेद मॉडल का है।

[कनेक्शन और मॉडल](#connections) · [अपने कंप्यूटर पर चलाएँ](#local) · [जवाब मिलने की गति](#latency) · [खर्च](#costs) · [सोर्स कोड से बनाएँ](#build-from-source)

<a id="download"></a>

## डाउनलोड

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

अपडेट ट्रे से या **Settings → More → Updates** में देखें। Opensky दिन में एक बार GitHub से नए संस्करण लाता है और बंद करने पर उन्हें इंस्टॉल करता है। `tar.gz` आपको खुद अपडेट करना होगा।

| OS | डाउनलोड | इंस्टॉल करें |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG खोलें और Opensky को **Applications** फ़ोल्डर में खींचें। |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | इंस्टॉलर चलाएँ। ZIP के लिए पूरा फ़ोल्डर निकालकर `Opensky.exe` चलाएँ। |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage के लिए `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [डेस्कटॉप टूल](../linux.md) इंस्टॉल करें। आर्काइव निकालकर `./opensky` चलाएँ। |

Mac और Windows डाउनलोड डिजिटल रूप से हस्ताक्षरित हैं। Apple ने Mac ऐप और डिस्क इमेज का नोटरीकरण किया है। Omarchy / Hyprland में सिर्फ़ एक डिस्प्ले चालू रखें। X11 में `xdotool` इस्तेमाल होता है।

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## बोलकर खरीदारी

मैंने JB Hi-Fi पर गुलाबी Instax Mini 13 ढूँढने, उसकी समीक्षाएँ खोलने और कैमरा कार्ट में डालने को कहा। खरीदारी करने से पहले काम रुक गया। कैप्शन वाला डेमो 33 सेकंड का है। Linux पर ChatGPT और GPT-6.3 Astra **Fast** के साथ वास्तविक काम में 73 सेकंड लगे। वीडियो में मैंने इंतज़ार घटाया और कृत्रिम आवाज़ व संगीत जोड़ा। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![बोलकर खरीदारी](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![डेस्कटॉप डेमो · 3 मिनट 40 सेकंड · 2048 → LibreOffice → Excalidraw → वॉलपेपर](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[डेस्कटॉप डेमो · 3 मिनट 40 सेकंड · 2048 → LibreOffice → Excalidraw → वॉलपेपर](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## पहली बार इस्तेमाल

1. Opensky खोलें और सेटअप पूरा करें। यह माइक्रोफ़ोन आज़माता है, AI चुनने में मदद करता है और ज़रूरी अनुमति माँगता है।
2. खाता नहीं है? **Decide later** चुनें और सेटअप पूरा करें। फिर बार में `label नमस्ते` लिखें और <kbd>Enter</kbd> दबाएँ। थोड़ी देर के लिए एक लेबल दिखेगा। [`open downloads`](../commands.md) आपका डाउनलोड फ़ोल्डर खोलता है।
3. कुछ भेजने, खरीदने, मिटाने, हटाकर कहीं और रखने या रिकॉर्ड करने से पहले Opensky पूछता है। **Allow** दबाएँ या बोलें। भुगतान करने या मिटाने के लिए क्लिक करना या कुंजियाँ दबाना ज़रूरी है।

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac और Windows पर आवाज़ साथ आती है। वहाँ आपकी बात डिफ़ॉल्ट रूप से आपके कंप्यूटर पर ही टेक्स्ट बनती है। लाइव बातचीत में आपकी आवाज़ उस AI तक जाती है। **Turn speech into text on this computer** बंद हो तो ChatGPT भी आपको सीधे सुनता है। Linux पर शुरू में यह बंद रहता है। बोलने से पहले **Settings → Voice** देखें। माइक्रोफ़ोन बंद हो तो **Settings → Access** खोलें।

> [!IMPORTANT]
> बार या ट्रे में **Stop** से सत्र समाप्त करें। वैश्विक शॉर्टकट चलने पर <kbd>Esc</kbd> से काम रोकें और एक सेकंड में फिर दबाकर बार छिपाएँ। Hyprland में `opensky --stop` को <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> से बाँध सकते हैं। **Gemini Live और MiniCPM Live चुप रहने पर भी माइक और मुख्य स्क्रीन साझा करते हैं।** MiniCPM इसी कंप्यूटर पर काम करता है। **Start listening when Opensky opens** चालू होने पर ऐप खोलते ही साझाकरण शुरू होता है। निजी विंडो बंद रखें और हर क्रिया देखें। पहले से हुए क्लिक या टाइप **Stop** से वापस नहीं होते।

[Opensky · Security](../../SECURITY.md)

### हिन्दी में इस्तेमाल

**Settings → Voice → Language** खोलें। भाषाएँ बदलते हों तो **Automatic** रखें या छोटे वॉइस कमांड और उत्तर के लिए हिन्दी चुनें। `नीचे स्क्रॉल करें` · `ऊपर स्क्रॉल करो` · `कैलकुलेटर खोलो` · `ब्राउज़र खोलो` लिखें, ऐप उन्हें स्थानीय रूप से चलाता है। जटिल अनुरोध और आवाज़ का समर्थन मॉडल पर निर्भर है।

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## स्क्रीनशॉट

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky और OpenAI Skydive की तुलना

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| डाउनलोड | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| कनेक्शन और मॉडल | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [खर्च](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**क्या ChatGPT ज़रूरी है?** नहीं। पहले से मौजूद कमांड बिना खाते के काम करते हैं। क्लाउड सेवाओं के लिए अलग से शुल्क लग सकता है।

**क्या बिना इंटरनेट के बोलकर काम कर सकता हूँ?** हाँ। **Keep it on this Mac** / **this PC** — एक बार 1.9 GB डाउनलोड के बाद निजी और मुफ़्त। [अपने कंप्यूटर पर चलाएँ](#local)

**मैं Opensky से क्या कह सकता हूँ?** “माइक म्यूट करने वाला बटन दिखाओ।”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## कनेक्शन और मॉडल

| **Settings → Your AI** | कनेक्शन और मॉडल |
| --- | --- |
| **Use ChatGPT** | आपका ChatGPT प्लान इस्तेमाल करता है। |
| **Keep it on this Mac** / **this PC** | एक बार 1.9 GB डाउनलोड के बाद निजी और मुफ़्त। |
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

## अपने कंप्यूटर पर चलाएँ

- **Keep it on this Mac** / **this PC** — एक बार 1.9 GB डाउनलोड के बाद निजी और मुफ़्त।
- **Connect your own server** — Linux पर या अपने मॉडल के लिए सर्वर चालू करें और उसका पता लिखें। Linux पर आवाज़ के लिए Whisper चाहिए।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## जवाब मिलने की गति

मैंने लिखा है कि ऐप स्क्रीनशॉट कब लेता है, कई मॉडल एक ही चेकबॉक्स क्यों चूके और लाइव ऑडियो व वीडियो की जाँच में क्या पता चला। [तकनीकी लेख](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive काम करते समय भी स्क्रीन और आवाज़ देखता-सुनता है। मुझे पूरे डेस्कटॉप सत्र के लिए OpenAI का सार्वजनिक API नहीं मिला। Gemini Live काम के दौरान अपडेट लेता है, लेकिन वीडियो एक फ़्रेम प्रति सेकंड तक है। Opensky पहले अंतर्निर्मित कमांड पहचानता है और ज़रूरत पर तस्वीर लेता है।

परीक्षण में बोलते समय नकली स्क्रीन नीली से लाल हुई। आठों कोशिश में मॉडल ने लाल बताया। Gemini 4 Live और Gemini 3.8 Live का कनेक्शन माध्यक 0.83 और 3.47 सेकंड था। आवाज़ खत्म होने से क्रिया अनुरोध तक 1.31 और 1.16 सेकंड लगे। कृत्रिम आवाज़ और असली API इस्तेमाल हुए, समय क्लिक या टाइप होने से पहले तक का है।

48 GB वाले M3 Max पर तैयार Whisper ने स्क्रॉल का अनुरोध 369 ms और दोबारा 309 ms में किया, स्क्रीनशॉट नहीं लिया। तालिका तस्वीर मेमोरी में होने से जगह की पुष्टि तक का माध्यक और सात में सही निशानों की संख्या दिखाती है। गलत कोशिशों का समय भी शामिल है।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ने तैयार मॉडल के साथ छहों कोशिशों में नया रंग बताया। टेक्स्ट उत्तर का माध्यक 1.31 सेकंड था। अलग परीक्षण में **Memory Saver** से मापा गया सबसे अधिक सर्वर मेमोरी उपयोग 11.47 से 9.89 GiB हुआ।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## खर्च

Opensky मुफ़्त है। अंतर्निर्मित कमांड और स्थानीय मॉडलों का API शुल्क नहीं है। ChatGPT में Codex का कोटा लगता है। अमेरिकी डॉलर के अनुमान में हर घंटे 6 सेकंड के 30 वॉइस कमांड, हर कमांड पर एक क्रिया और अगला उत्तर, और हर तीन कमांड पर नया सत्र माना गया है। Gemini Live की दोनों पंक्तियों में कमांड उतने ही हैं और साझाकरण का समय अलग है।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## पहले से उपलब्ध कमांड

माइक या स्क्रीन साझा हो रही है तो पहले **Stop** दबाएँ। `open calculator`, `open files`, `open browser` उपलब्ध ऐप खोलते हैं। `scroll down`, `scroll up 400`, `scroll down a little` पॉइंटर के नीचे स्क्रॉल करते हैं।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` भी आज़माएँ। `click` को <kbd>Enter</kbd> से भेजें। `type Hello` सक्रिय ऐप में लिखता है। `press primary+a` Mac पर Command+A और Windows या Linux पर Ctrl+A है। `label Look here` एक अस्थायी लेबल लगाता है।

`screenshot` स्क्रीन की तस्वीर क्लिपबोर्ड में रखता है और पुरानी सामग्री हट जाती है। `record 3` Movies या Videos में बिना आवाज़ WebM सहेजता है, अवधि 1–15 सेकंड रखें। Apple Silicon Mac पर खुले बार में 20 बार `label` की जाँच में स्क्रीन रीफ़्रेश से पहले लेबल अपडेट का माध्यक 7.7 ms, 95वाँ पर्सेंटाइल 10.1 ms था।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## समस्या का समाधान

Mac और Windows पर आवाज़ साथ आती है। वहाँ आपकी बात डिफ़ॉल्ट रूप से आपके कंप्यूटर पर ही टेक्स्ट बनती है। लाइव बातचीत में आपकी आवाज़ उस AI तक जाती है। **Turn speech into text on this computer** बंद हो तो ChatGPT भी आपको सीधे सुनता है। Linux पर शुरू में यह बंद रहता है। बोलने से पहले **Settings → Voice** देखें। माइक्रोफ़ोन बंद हो तो **Settings → Access** खोलें। [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## सोर्स कोड से बनाएँ

Codex में [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) की मदद से ऐप, टेस्ट और तीनों प्लेटफ़ॉर्म के पैकेज बनाए।

Node.js 24 और npm लें। Linux में पहले [डेस्कटॉप टूल](../linux.md) लगाएँ।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` फ़ॉर्मैट और ऑफ़लाइन टेस्ट चलाता है, `npm run smoke` कृत्रिम स्क्रीन का अलग ग्राफ़िकल टेस्ट शुरू करता है, `npm run pack` बिना इंस्टॉलर का ऐप बनाता है, `npm run dist` पैकेज बनाता है। `npm run test:local -- ollama` स्थानीय मॉडल का टेस्ट है। `npm run test:gemini` असली API चलाता है, शुल्क लग सकता है।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky स्वतंत्र प्रोजेक्ट है। [MIT लाइसेंस](../../LICENSE) के तहत इस्तेमाल, बदलाव और फ़ोर्क कर सकते हैं। Opensky खाता या निजी बैकएंड नहीं चाहिए। बाहरी मॉडल और सेवाओं की अपनी शर्तें हैं। [परीक्षण का श्रेय](../../demo/README.md#credits)।

© 2026 Saad Kamal
