[← भाषाहरू](README.md) · नेपाली · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive को उत्कृष्ट खुला स्रोत विकल्प

**Opensky macOS, Windows र Linux का लागि निःशुल्क AI डेस्कटप सहायक हो।** बोलेर वा लेखेर यसलाई एप खोल्न, फरक विन्डोमा क्लिक गर्न र टाइप गर्न लगाउनुहोस्। Codex मार्फत [ChatGPT](#connections) प्रयोग गर्नुहोस् वा [Gemini Live](#connections) छान्नुहोस्। इन्टरनेटबिना काम गर्न [Ollama](#local) र [Whisper](#local) प्रयोग गर्नुहोस्।

**[डाउनलोड](#download)** · [बोलेर किनमेल · 33 s](https://saadkamal.github.io/opensky/#demo) · [छिटो सुरु गर्नुहोस्](#quick-start) · [Opensky र OpenAI Skydive को तुलना](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="बोलेर किनमेल · 33 s"></a>
</p>

**“समीक्षाहरू देखाउन सक्छौ?”** गुलाबी क्यामेराको पृष्ठमा भएको एक मात्र समीक्षा सेतो मोडेलको हो भनेर Opensky ले देखाउँछ।

[जडान र मोडेल छान्नुहोस्](#connections) · [आफ्नै कम्प्युटरमा चलाउनुहोस्](#local) · [प्रतिक्रिया कति छिटो आउँछ](#latency) · [लागत](#costs) · [स्रोत कोडबाट बनाउनुहोस्](#build-from-source)

<a id="download"></a>

## डाउनलोड

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ट्रेबाट वा **Settings → More → Updates** मा अपडेट खोज्नुहोस्। Opensky ले दिनमा एक पटक GitHub बाट नयाँ संस्करण ल्याउँछ र तपाईंले बन्द गर्दा इन्स्टल गर्छ। `tar.gz` आफैँ अपडेट गर्नुहोस्।

| OS | डाउनलोड | स्थापना |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG खोल्नुहोस् र Opensky लाई **Applications** फोल्डरमा तान्नुहोस्। |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | इन्स्टलर चलाउनुहोस्। ZIP भए पूरै फोल्डर निकालेर `Opensky.exe` खोल्नुहोस्। |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage का लागि `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [डेस्कटप उपकरण](../linux.md) स्थापना गरी आर्काइभ निकाल्नुहोस् र `./opensky` चलाउनुहोस्। |

Mac र Windows का डाउनलोड डिजिटल हस्ताक्षर गरिएका छन्। Apple ले Mac एप र डिस्क इमेज नोटराइज पनि गरेको छ। Omarchy / Hyprland मा एउटा मात्र स्क्रिन सक्रिय राख्नुहोस्। X11 मा `xdotool` प्रयोग हुन्छ।

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## बोलेर किनमेल

मैले JB Hi-Fi मा गुलाबी Instax Mini 13 खोज्न, समीक्षा खोल्न र क्यामेरा कार्टमा राख्न भनेँ। काम खरिद गर्नुअघि रोकियो। क्याप्सन भएको भिडियो 33 सेकेन्डको छ। Linux मा ChatGPT र GPT-6.3 Astra **Fast** प्रयोग गर्दा 73 सेकेन्ड लाग्यो। भिडियोमा प्रतीक्षा घटाएर कृत्रिम आवाज र सङ्गीत थपेको छु। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![बोलेर किनमेल](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![डेस्कटप प्रदर्शन · 3 मिनेट 40 सेकेन्ड · 2048 → LibreOffice → Excalidraw → पृष्ठभूमि](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[डेस्कटप प्रदर्शन · 3 मिनेट 40 सेकेन्ड · 2048 → LibreOffice → Excalidraw → पृष्ठभूमि](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## छिटो सुरु गर्नुहोस्

1. Opensky खोलेर सेटअप पछ्याउनुहोस्। यसले माइक्रोफोन जाँच्छ, AI छान्न मद्दत गर्छ र चाहिने अनुमति माग्छ।
2. खाता छैन? **Decide later** छान्नुहोस् र सेटअप पूरा गर्नुहोस्। त्यसपछि बारमा `label नमस्ते` टाइप गर्नुहोस् र <kbd>Enter</kbd> थिच्नुहोस्। केही बेर लेबल देखिन्छ। [`open downloads`](../commands.md) ले डाउनलोड फोल्डर खोल्छ।
3. केही पठाउनु, किन्नु, मेटाउनु, सार्नु वा रेकर्ड गर्नुअघि Opensky ले सोध्छ। **Allow** थिच्नुहोस् वा भन्नुहोस्। तिर्न वा मेटाउन क्लिक गर्नु वा कुञ्जी थिच्नु पर्छ।

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac र Windows मा आवाज समावेश छ। त्यहाँ तपाईंको बोली सामान्यतया तपाईंकै कम्प्युटरमा पाठ बन्छ। प्रत्यक्ष कुराकानीमा तपाईंको आवाज त्यो AI मा जान्छ। **Turn speech into text on this computer** बन्द भए ChatGPT ले पनि तपाईंलाई सीधै सुन्छ। Linux मा सुरुमा यो बन्द हुन्छ। बोल्नुअघि **Settings → Voice** हेर्नुहोस्। माइक्रोफोन बन्द भए **Settings → Access** खोल्नुहोस्।

> [!IMPORTANT]
> बार वा ट्रेको **Stop** ले सत्र अन्त्य गर्छ। ग्लोबल सर्टकट चलेमा <kbd>Esc</kbd> ले काम रोक्नुहोस्, एक सेकेन्डभित्र फेरि थिचे बार लुक्छ। Hyprland मा <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> मा `opensky --stop` राख्न सक्नुहुन्छ। **Gemini Live र MiniCPM Live ले नबोल्दा पनि माइक र मुख्य स्क्रिन साझा गर्छन्।** MiniCPM ले यही कम्प्युटरमा प्रशोधन गर्छ। **Start listening when Opensky opens** चालू भए एप खुल्नेबित्तिकै साझेदारी सुरु हुन्छ। निजी विन्डो बन्द गरेर काम हेर्नुहोस्। **Stop** ले भइसकेको क्लिक वा टाइप उल्टाउँदैन।

[Opensky · Security](../../SECURITY.md)

### नेपालीमा चलाउनुहोस्

**Settings → Voice → Language** खोल्नुहोस्। भाषा फेर्न **Automatic** राख्नुहोस् वा छोटा आदेश र जवाफका लागि नेपाली छान्नुहोस्। `तल स्क्रोल गर्नुहोस्` · `माथि स्क्रोल गर्नुहोस्` · `क्याल्कुलेटर खोल्नुहोस्` · `ब्राउजर खोल्नुहोस्` टाइप गर्दा स्थानीय रूपमा चल्छ। जटिल अनुरोध र बोली मोडेलमा निर्भर छन्।

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## स्क्रिनका तस्बिर

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky र OpenAI Skydive को तुलना

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| डाउनलोड | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| जडान र मोडेल छान्नुहोस् | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [लागत](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**के ChatGPT चाहिन्छ?** पर्दैन। एपमै भएका कमान्डहरू खाताबिनै चल्छन्। क्लाउड सेवाका लागि थप शुल्क लाग्न सक्छ।

**के इन्टरनेटबिना आवाजले नियन्त्रण गर्न सकिन्छ?** सकिन्छ। **Keep it on this Mac** / **this PC** — एक पटक 1.9 GB डाउनलोड गरेपछि निजी र निःशुल्क। [आफ्नै कम्प्युटरमा चलाउनुहोस्](#local)

**म Opensky लाई के भन्न सक्छु?** “माइक बन्द गर्ने बटन देखाऊ।”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## जडान र मोडेल छान्नुहोस्

| **Settings → Your AI** | जडान र मोडेल छान्नुहोस् |
| --- | --- |
| **Use ChatGPT** | तपाईंको ChatGPT प्लान प्रयोग गर्छ। |
| **Keep it on this Mac** / **this PC** | एक पटक 1.9 GB डाउनलोड गरेपछि निजी र निःशुल्क। |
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

## आफ्नै कम्प्युटरमा चलाउनुहोस्

- **Keep it on this Mac** / **this PC** — एक पटक 1.9 GB डाउनलोड गरेपछि निजी र निःशुल्क।
- **Connect your own server** — Linux मा वा आफ्नै मोडेलका लागि सर्भर सुरु गरेर त्यसको ठेगाना लेख्नुहोस्। Linux मा आवाजका लागि Whisper चाहिन्छ।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## प्रतिक्रिया कति छिटो आउँछ

एपले स्क्रिन कहिले खिच्छ, किन धेरै मोडेलले एउटै चेकबक्स छुटाए र लाइभ अडियो तथा भिडियो जाँचबाट के थाहा पाएँ भन्ने लेखेको छु। [प्राविधिक लेख](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive ले काम गर्ने बेला पनि हेर्छ र सुन्छ। पूर्ण डेस्कटप सत्रका लागि OpenAI को सार्वजनिक API मैले फेला पारिनँ। Gemini Live ले काम हुँदा अद्यावधिक पठाउँछ, तर भिडियो प्रति सेकेन्ड एक फ्रेमसम्म छ। Opensky ले पहिले अन्तर्निर्मित आदेश खोज्छ र आवश्यक परे स्क्रिन खिच्छ।

परीक्षणमा बोल्दै गर्दा नक्कली स्क्रिन नीलोबाट रातो बनाइयो। आठै पटक रातो चिनियो। Gemini 4 Live र Gemini 3.8 Live को जडान मध्यक 0.83 र 3.47 सेकेन्ड, बोलीको अन्त्यबाट पहिलो कामको अनुरोधसम्म 1.31 र 1.16 सेकेन्ड। कृत्रिम आवाज र वास्तविक API प्रयोग गरियो, क्लिक वा टाइप हुनुअघि समय रोकियो।

48 GB को M3 Max मा तयार Whisper ले स्क्रोलको अनुरोध 369 ms र दोहोर्‍याउँदा 309 ms मा दियो, स्क्रिन खिचिएन। तालिकामा तस्बिर मेमोरीमा हुँदादेखि स्थान जाँच हुँदासम्मको मध्यक र सातमध्ये सही लक्ष्य देखाइएको छ। गलत प्रयासको समय पनि समावेश छ।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live तयार भएको छवटै प्रयासमा नयाँ रङ भेटियो। लिखित जवाफको मध्यक 1.31 सेकेन्ड थियो। फरक परीक्षणमा **Memory Saver** ले मापन गरिएको अधिकतम मेमोरी 11.47 बाट 9.89 GiB मा घटायो।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## लागत

Opensky निःशुल्क छ। अन्तर्निर्मित आदेश र स्थानीय मोडेलमा API शुल्क छैन। ChatGPT ले Codex को कोटा चलाउँछ। USD अनुमानमा घण्टामा 6 सेकेन्डका 30 आदेश, प्रत्येकमा एउटा काम र त्यसपछिको जवाफ, अनि तीन आदेशपछि नयाँ सत्र मानिएको छ। Gemini Live मा आदेश सङ्ख्या उही छ, साझा गर्ने समय फरक छ।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## अन्तर्निर्मित आदेश

स्क्रिन वा माइक साझा भइरहेको छ भने पहिले **Stop** थिच्नुहोस्। `open calculator`, `open files`, `open browser` ले उपलब्ध एप खोल्छन्। `scroll down`, `scroll up 400`, `scroll down a little` ले सूचक मुनि सार्छन्।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` चलाएर हेर्नुहोस्। `click` लाई <kbd>Enter</kbd> बाट पठाउनुहोस्। `type Hello` सक्रिय एपमा लेख्छ। `press primary+a` Mac मा Command+A र Windows वा Linux मा Ctrl+A हो। `label Look here` ले केहीबेर लेबल देखाउँछ।

`screenshot` ले क्लिपबोर्डलाई स्क्रिनको चित्रले बदल्छ। `record 3` ले Movies वा Videos मा आवाजबिनाको WebM राख्छ, अवधि 1–15 सेकेन्ड। Apple Silicon मा बार खोलेर 20 पटक `label` गर्दा स्क्रिन रिफ्रेसअघि मध्यक 7.7 ms र 95औँ पर्सेन्टाइल 10.1 ms थियो।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## समस्या समाधान

Mac र Windows मा आवाज समावेश छ। त्यहाँ तपाईंको बोली सामान्यतया तपाईंकै कम्प्युटरमा पाठ बन्छ। प्रत्यक्ष कुराकानीमा तपाईंको आवाज त्यो AI मा जान्छ। **Turn speech into text on this computer** बन्द भए ChatGPT ले पनि तपाईंलाई सीधै सुन्छ। Linux मा सुरुमा यो बन्द हुन्छ। बोल्नुअघि **Settings → Voice** हेर्नुहोस्। माइक्रोफोन बन्द भए **Settings → Access** खोल्नुहोस्। [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## स्रोत कोडबाट बनाउनुहोस्

Codex मा [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) प्रयोग गरेर एप, परीक्षण र तीनै प्लेटफर्मका प्याकेज बनाएँ।

Node.js 24 र npm चलाउनुहोस्। Linux मा पहिले [डेस्कटप उपकरण](../linux.md) स्थापना गर्नुहोस्।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ढाँचा र अफलाइन परीक्षण, `npm run smoke` कृत्रिम स्क्रिनको छुट्टै ग्राफिकल परीक्षण, `npm run pack` इन्स्टलरबिनाको एप, `npm run dist` प्याकेज बनाउने आदेश हो। `npm run test:local -- ollama` ले स्थानीय मोडेल जाँच्छ। `npm run test:gemini` ले वास्तविक API चलाउँछ, शुल्क लाग्न सक्छ।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky स्वतन्त्र परियोजना हो। [MIT इजाजतपत्र](../../LICENSE) अनुसार चलाउन, बदल्न र फोर्क गर्न सकिन्छ। Opensky खाता वा निजी सर्भर चाहिँदैन। बाहिरी सेवा र मोडेलका आफ्नै सर्त छन्। [परीक्षणका श्रेय](../../demo/README.md#credits)।

© 2026 Saad Kamal
