[← ভাষাসমূহ](README.md) · বাংলা · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — OpenAI Skydive-এর সেরা ওপেন সোর্স বিকল্প

**Opensky হলো macOS, Windows ও Linux-এর জন্য বিনামূল্যের AI ডেস্কটপ এজেন্ট।** মুখে বলে বা লিখে এটিকে দিয়ে অ্যাপ খুলুন, বিভিন্ন উইন্ডোতে ক্লিক করুন বা লেখা টাইপ করান। Codex দিয়ে [ChatGPT](#connections) অথবা সরাসরি [Gemini Live](#connections) ব্যবহার করুন। অফলাইনে কাজ করতে বেছে নিন [Ollama](#local) ও [Whisper](#local)।

**[ডাউনলোড](#download)** · [মুখে বলে কেনাকাটা · ৩৩ সেকেন্ড](https://saadkamal.github.io/opensky/#demo) · [দ্রুত শুরু](#quick-start) · [Opensky ও OpenAI Skydive-এর তুলনা](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="মুখে বলে কেনাকাটা · ৩৩ সেকেন্ড"></a>
</p>

**“রিভিউগুলো দেখাতে পারবে?”** গোলাপি ক্যামেরার পাতায় একটিই রিভিউ। Opensky খেয়াল করে সেটি সাদা মডেলের।

[সংযোগ ও মডেল বাছাই](#connections) · [নিজের কম্পিউটারে চালান](#local) · [সাড়া পেতে কতক্ষণ](#latency) · [খরচ](#costs) · [সোর্স কোড থেকে তৈরি](#build-from-source)

<a id="download"></a>

## ডাউনলোড

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ট্রে থেকে অথবা **Settings → More → Updates**-এ আপডেট খুঁজুন। Opensky দিনে একবার GitHub থেকে নতুন সংস্করণ নামায় এবং আপনি এটি বন্ধ করলে ইনস্টল করে। `tar.gz` নিজে আপডেট করুন।

| OS | ডাউনলোড | ইনস্টল |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | DMG খুলে Opensky-কে **Applications** ফোল্ডারে টেনে আনুন। |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | ইনস্টলার চালান। ZIP নিলে পুরো ফোল্ডারটি বের করে `Opensky.exe` চালান। |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | AppImage চালাতে `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · [ডেস্কটপ টুল](../linux.md) ইনস্টল করে আর্কাইভ খুলুন, তারপর `./opensky` চালান। |

Mac ও Windows-এর ডাউনলোডে ডিজিটাল স্বাক্ষর আছে। Apple Mac অ্যাপ এবং ডিস্ক ইমেজ নোটারাইজ করেছে। Omarchy / Hyprland-এ শুধু একটি ডিসপ্লে চালু রাখুন। X11-এ `xdotool` লাগে।

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## মুখে বলে কেনাকাটা

আমি JB Hi-Fi-তে গোলাপি Instax Mini 13 খুঁজতে, রিভিউ খুলতে ও ক্যামেরা কার্টে রাখতে বলেছিলাম। কেনার আগেই কাজটি থামানো হয়। সাবটাইটেলসহ ভিডিও 33 সেকেন্ড। Linux-এ ChatGPT ও GPT-6.3 Astra **Fast** দিয়ে কাজটি করতে 73 সেকেন্ড লেগেছিল। ভিডিওতে অপেক্ষার অংশ ছোট করে কৃত্রিম কণ্ঠ ও সংগীত যোগ করেছি। [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![মুখে বলে কেনাকাটা](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![ডেস্কটপ ডেমো · ৩ মিনিট ৪০ সেকেন্ড · 2048 → LibreOffice → Excalidraw → ওয়ালপেপার](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[ডেস্কটপ ডেমো · ৩ মিনিট ৪০ সেকেন্ড · 2048 → LibreOffice → Excalidraw → ওয়ালপেপার](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## দ্রুত শুরু

1. Opensky খুলে সেটআপ অনুসরণ করুন। এটি মাইক্রোফোন পরীক্ষা করে, AI বেছে নিতে সাহায্য করে এবং দরকারি অনুমতি চায়।
2. অ্যাকাউন্ট নেই? **Decide later** বেছে নিয়ে সেটআপ শেষ করুন। তারপর বারে `label স্বাগতম` লিখে <kbd>Enter</kbd> চাপুন। অল্প সময়ের জন্য একটি লেবেল দেখা যাবে। [`open downloads`](../commands.md) আপনার ডাউনলোড ফোল্ডার খোলে।
3. কিছু পাঠানো, কেনা, মোছা, সরানো বা রেকর্ড করার আগে Opensky জিজ্ঞাসা করে। **Allow** চাপুন বা বলুন। টাকা দিতে বা মুছতে ক্লিক করতে হবে বা কী চাপতে হবে।

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac ও Windows-এ ভয়েস সঙ্গেই থাকে। সেখানে আপনার কথা ডিফল্টভাবে আপনার কম্পিউটারেই লেখায় রূপান্তরিত হয়। লাইভ কথোপকথনে আপনার কণ্ঠ সেই AI-এর কাছে যায়। **Turn speech into text on this computer** বন্ধ থাকলে ChatGPT-ও সরাসরি আপনার কথা শোনে, Linux-এ শুরুতে এটি বন্ধই থাকে। কথা বলার আগে **Settings → Voice** দেখে নিন। মাইক্রোফোন বন্ধ থাকলে **Settings → Access** খুলুন।

> [!IMPORTANT]
> বার বা ট্রের **Stop** সেশন শেষ করে। গ্লোবাল শর্টকাট থাকলে কাজ থামাতে <kbd>Esc</kbd> চাপুন এবং এক সেকেন্ডের মধ্যে আবার চাপলে বার লুকাবে। Hyprland-এ `opensky --stop`-এর জন্য <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> বাঁধতে পারেন। **Gemini Live ও MiniCPM Live নীরব থাকলেও মাইক ও প্রধান পর্দা শেয়ার করে।** MiniCPM এই কম্পিউটারেই প্রক্রিয়া করে। **Start listening when Opensky opens** চালু থাকলে অ্যাপ খোলার সঙ্গে শেয়ার শুরু হয়। ব্যক্তিগত উইন্ডো বন্ধ রাখুন, কাজ দেখুন। **Stop** হয়ে যাওয়া ক্লিক বা টাইপ ফিরিয়ে দিতে পারে না।

[Opensky · Security](../../SECURITY.md)

### বাংলায় ব্যবহার

**Settings → Voice → Language** খুলুন। ভাষা বদলাতে **Automatic** রাখুন বা ছোট নির্দেশ ও উত্তরের জন্য বাংলা বেছে নিন। `নিচে স্ক্রল করুন` · `উপরে স্ক্রল করো` · `ক্যালকুলেটর খোলো` · `ব্রাউজার খোলো` লিখলে স্থানীয়ভাবে চলে। কণ্ঠ ও জটিল অনুরোধ মডেলের ওপর নির্ভর করে।

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## Opensky-এর পর্দা

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## Opensky ও OpenAI Skydive-এর তুলনা

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ডাউনলোড | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| সংযোগ ও মডেল বাছাই | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [খরচ](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**ChatGPT কি লাগবে?** না। বিল্ট-ইন কমান্ডের জন্য অ্যাকাউন্ট লাগে না। ক্লাউড পরিষেবার জন্য আলাদা খরচ হতে পারে।

**ইন্টারনেট ছাড়া কি মুখে বলে কাজ করা যায়?** হ্যাঁ। **Keep it on this Mac** / **this PC** — একবার 1.9 GB ডাউনলোডের পর ব্যক্তিগত ও বিনামূল্যে। [নিজের কম্পিউটারে চালান](#local)

**Opensky-কে কী বলতে পারি?** “মাইক বন্ধ করার বোতামটা দেখাও।”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## সংযোগ ও মডেল বাছাই

| **Settings → Your AI** | সংযোগ ও মডেল বাছাই |
| --- | --- |
| **Use ChatGPT** | আপনার ChatGPT প্ল্যান ব্যবহার করে। |
| **Keep it on this Mac** / **this PC** | একবার 1.9 GB ডাউনলোডের পর ব্যক্তিগত ও বিনামূল্যে। |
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

## নিজের কম্পিউটারে চালান

- **Keep it on this Mac** / **this PC** — একবার 1.9 GB ডাউনলোডের পর ব্যক্তিগত ও বিনামূল্যে।
- **Connect your own server** — Linux-এ বা নিজের মডেলের জন্য একটি সার্ভার চালু করে তার ঠিকানা দিন। Linux-এ ভয়েসের জন্য Whisper লাগে।

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## সাড়া পেতে কতক্ষণ

কখন পর্দার ছবি নেওয়া হয়, কয়েকটি মডেল একই চেকবক্স কেন মিস করেছিল এবং লাইভ অডিও ও ভিডিওতে কী দেখেছি, তা লিখেছি। [প্রকৌশল নিবন্ধ](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive কাজের মধ্যেও দেখে ও শোনে। পুরো ডেস্কটপ সেশনের জন্য OpenAI-এর পাবলিক API খুঁজে পাইনি। Gemini Live কাজ চলাকালে আপডেট পাঠাতে পারে, ভিডিও সর্বোচ্চ প্রতি সেকেন্ডে এক ফ্রেম। Opensky আগে অন্তর্নির্মিত নির্দেশ মেলায়, দরকার হলে পর্দা ধরে।

পরীক্ষায় কথার মাঝখানে নকল ডেস্কটপ নীল থেকে লাল করেছিলাম। আটবারই লাল বলেছে। Gemini 4 Live ও Gemini 3.8 Live সংযোগের মধ্যক 0.83 ও 3.47 সেকেন্ড, কথা শেষ থেকে প্রথম কাজের অনুরোধে 1.31 ও 1.16 সেকেন্ড। কৃত্রিম কণ্ঠ ও আসল API দিয়ে মাপা হয়েছে, ক্লিক বা টাইপের আগে সময় ধরা বন্ধ হয়েছে।

48 GB M3 Max-এ প্রস্তুত Whisper দিয়ে স্ক্রল নির্দেশে 369 ms, পুনরায় 309 ms লেগেছে, ছবি নেওয়া হয়নি। ছবিটি মেমরিতে থাকা থেকে অবস্থান যাচাই পর্যন্ত মধ্যক এবং সাতটি লক্ষ্যের মধ্যে সঠিক সংখ্যা সারণিতে আছে। ভুল লক্ষ্যেও সময় ধরা হয়েছে।

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live প্রস্তুত অবস্থায় ছয়বারই নতুন রং চিনেছে, লিখিত উত্তরের মধ্যক 1.31 সেকেন্ড। আলাদা পরীক্ষায় **Memory Saver** মাপা সর্বোচ্চ মেমরি 11.47 থেকে 9.89 GiB করেছে।

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## খরচ

Opensky বিনামূল্যে। স্থানীয় মডেল ও অন্তর্নির্মিত নির্দেশে API ফি নেই। ChatGPT Codex বরাদ্দ ব্যবহার করে। মার্কিন ডলারের হিসাবে প্রতি ঘণ্টায় 6 সেকেন্ডের 30টি নির্দেশ, প্রতিটিতে একটি কাজ ও পরের উত্তর, প্রতি তিনটিতে নতুন সেশন ধরা হয়েছে। Gemini Live-এর দুই হিসাবে নির্দেশ সমান, শেয়ারের সময় আলাদা।

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## অন্তর্নির্মিত নির্দেশ

মাইক বা পর্দা শেয়ার চললে আগে **Stop** চাপুন। `open calculator`, `open files`, `open browser` থাকলে সংশ্লিষ্ট অ্যাপ খোলে। `scroll down`, `scroll up 400`, `scroll down a little` পয়েন্টারের নিচে স্ক্রল করে।

`next tab`, `zoom in`, `open downloads`, `select all`, `bold the selection` চেষ্টা করুন। `click` লিখে <kbd>Enter</kbd> দিলে পয়েন্টারে ক্লিক হবে। `type Hello` সক্রিয় অ্যাপে টাইপ করে। `press primary+a` Mac-এ Command+A, Windows ও Linux-এ Ctrl+A পাঠায়। `label Look here` সাময়িক লেবেল দেয়।

`screenshot` ক্লিপবোর্ডে পর্দার ছবি বসায়। `record 3` Movies বা Videos-এ নিঃশব্দ WebM রাখে, 1–15 সেকেন্ড বাছা যায়। Apple Silicon Mac-এ খোলা বারে 20 বার `label` চালালে ওভারলে আপডেটের মধ্যক 7.7 ms ও 95তম পার্সেন্টাইল 10.1 ms, পর্দা রিফ্রেশের আগে।

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## সমস্যা হলে

Mac ও Windows-এ ভয়েস সঙ্গেই থাকে। সেখানে আপনার কথা ডিফল্টভাবে আপনার কম্পিউটারেই লেখায় রূপান্তরিত হয়। লাইভ কথোপকথনে আপনার কণ্ঠ সেই AI-এর কাছে যায়। **Turn speech into text on this computer** বন্ধ থাকলে ChatGPT-ও সরাসরি আপনার কথা শোনে, Linux-এ শুরুতে এটি বন্ধই থাকে। কথা বলার আগে **Settings → Voice** দেখে নিন। মাইক্রোফোন বন্ধ থাকলে **Settings → Access** খুলুন। [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## সোর্স কোড থেকে তৈরি

Codex-এ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) দিয়ে অ্যাপ, পরীক্ষা এবং তিন প্ল্যাটফর্মের প্যাকেজ তৈরি করেছি।

Node.js 24 ও npm ব্যবহার করুন। Linux-এ আগে [ডেস্কটপ টুল](../linux.md) বসান।

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ফরম্যাট ও অফলাইন পরীক্ষা চালায়। `npm run smoke` নকল পর্দা দিয়ে আলাদা গ্রাফিক্যাল পরীক্ষা করে। `npm run pack` ইনস্টলার ছাড়া অ্যাপ, `npm run dist` প্যাকেজ বানায়। `npm run test:local -- ollama` লোকাল মডেল পরীক্ষা করে। `npm run test:gemini` আসল API চালায়, ফি লাগতে পারে।

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky স্বাধীন প্রকল্প। [MIT লাইসেন্সে](../../LICENSE) ব্যবহার, পরিবর্তন ও ফর্ক করা যায়। Opensky অ্যাকাউন্ট বা ব্যক্তিগত সার্ভার লাগে না। তৃতীয় পক্ষের মডেল ও পরিষেবার নিজস্ব শর্ত আছে। [পরীক্ষার কৃতিত্ব](../../demo/README.md#credits)।

© 2026 Saad Kamal
