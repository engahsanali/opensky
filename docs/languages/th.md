[← ภาษา](README.md) · ไทย · [English](../../README.md)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/"><img src="../social.png" width="600" alt="Opensky"></a>
</p>

# Opensky — ทางเลือกโอเพนซอร์สที่ดีที่สุดแทน OpenAI Skydive

**Opensky เป็นผู้ช่วย AI ฟรีสำหรับ macOS, Windows และ Linux** สั่งด้วยเสียงหรือพิมพ์ข้อความให้เปิดแอป คลิกปุ่ม และพิมพ์ในหน้าต่างต่าง ๆ ได้ ใช้ [ChatGPT](#connections) ผ่าน Codex หรือเลือก [Gemini Live](#connections) หากต้องการทำงานแบบออฟไลน์ ให้ใช้ [Ollama](#local) และ [Whisper](#local)

**[ดาวน์โหลด](#download)** · [ซื้อของด้วยเสียง · 33 วินาที](https://saadkamal.github.io/opensky/#demo) · [เริ่มต้นใช้งาน](#quick-start) · [เปรียบเทียบ Opensky กับ OpenAI Skydive](#compare)

<p align="center">
  <a href="https://saadkamal.github.io/opensky/#demo"><img src="../demo/opensky.gif" width="640" alt="ซื้อของด้วยเสียง · 33 วินาที"></a>
</p>

**“ช่วยเปิดรีวิวให้ดูหน่อยได้ไหม”** Opensky พบรีวิวเดียวในหน้ากล้องสีชมพู และชี้ให้เห็นว่าเป็นรีวิวของรุ่นสีขาว

[เลือกการเชื่อมต่อและโมเดล](#connections) · [รันบนเครื่องของคุณ](#local) · [ความเร็วในการตอบสนอง](#latency) · [ค่าใช้จ่าย](#costs) · [สร้างจากซอร์สโค้ด](#build-from-source)

<a id="download"></a>

## ดาวน์โหลด

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) · [SHA-256](https://github.com/saadkamal/opensky/releases/download/v0.9.7/SHA256SUMS) · [Linux / Omarchy](../linux.md)

ดูการอัปเดตได้จากถาดระบบหรือที่ **Settings → More → Updates** Opensky จะดึงเวอร์ชันใหม่จาก GitHub วันละครั้ง และติดตั้งเมื่อคุณปิดโปรแกรม ส่วนไฟล์ `tar.gz` ต้องอัปเดตเอง

| OS | ดาวน์โหลด | ติดตั้ง |
| --- | --- | --- |
| macOS · Apple Silicon · 0.9.7 | [DMG](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.dmg) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-mac-arm64.zip) | เปิดไฟล์ DMG แล้วลาก Opensky ไปที่ **Applications** |
| Windows · x64 · 0.9.7 | [Setup EXE](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64-Setup.exe) · [ZIP](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-win-x64.zip) | เรียกใช้ตัวติดตั้ง ถ้าใช้ ZIP ให้แตกไฟล์ทั้งโฟลเดอร์แล้วเปิด `Opensky.exe` |
| Linux · x64 · 0.9.7 | [AppImage](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.AppImage) · [tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.9.7/Opensky-0.9.7-linux-x64.tar.gz) | สำหรับ AppImage ให้รัน `chmod +x Opensky-0.9.7-linux-x64.AppImage && ./Opensky-0.9.7-linux-x64.AppImage`. **tar.gz** · ติดตั้ง[เครื่องมือเดสก์ท็อป](../linux.md) แตกไฟล์ แล้วเรียกใช้ `./opensky` |

ไฟล์ดาวน์โหลด Mac และ Windows มีลายเซ็นดิจิทัล และ Apple รับรองแอปกับอิมเมจดิสก์ Mac แล้ว เมื่อใช้ Omarchy / Hyprland ให้เปิดใช้งานเพียงจอเดียว ส่วน X11 ใช้ `xdotool`

[GNOME / Wayland](../linux.md#gnome-on-wayland)

## ซื้อของด้วยเสียง

ผมให้ Opensky ค้นหากล้อง Instax Mini 13 สีชมพูที่ JB Hi-Fi เปิดหน้ารีวิว แล้วใส่กล้องในรถเข็นก่อนหยุด วิดีโอพร้อมคำบรรยายยาว 33 วินาที ส่วนการใช้งานจริงบน Linux กับ ChatGPT และ GPT-6.3 Astra **Fast** ใช้ 73 วินาที ผมตัดช่วงรอออกบางส่วนและเพิ่มเสียงบรรยายสังเคราะห์กับเพลง [MP4](https://saadkamal.github.io/opensky/demo/shopping.mp4)

[![ซื้อของด้วยเสียง](../demo/shopping-preview.jpg)](https://saadkamal.github.io/opensky/#demo)

[![เดโมเดสก์ท็อป · 3 นาที 40 วินาที · 2048 → LibreOffice → Excalidraw → ภาพพื้นหลัง](../demo/stargazing-preview.jpg)](https://saadkamal.github.io/opensky/#stargazing)

[เดโมเดสก์ท็อป · 3 นาที 40 วินาที · 2048 → LibreOffice → Excalidraw → ภาพพื้นหลัง](https://saadkamal.github.io/opensky/#stargazing)

<a id="quick-start"></a>

## เริ่มต้นใช้งาน

1. เปิด Opensky แล้วทำตามขั้นตอนตั้งค่า ระบบจะลองไมโครโฟน ช่วยเลือก AI และขอสิทธิ์ที่จำเป็น
2. ไม่มีบัญชีใช่ไหม เลือก **Decide later** แล้วตั้งค่าให้เสร็จ จากนั้นพิมพ์ `label สวัสดี` ในแถบแล้วกด <kbd>Enter</kbd> ป้ายข้อความจะปรากฏครู่หนึ่ง ส่วน [`open downloads`](../commands.md) จะเปิดโฟลเดอร์ดาวน์โหลด
3. Opensky จะถามก่อนส่ง ซื้อ ลบ ย้าย หรือบันทึกสิ่งใด กดหรือพูดว่า **Allow** การจ่ายเงินหรือลบต้องคลิกหรือกดปุ่มเท่านั้น

<kbd>Ctrl</kbd> + <kbd>Space</kbd> · **Ask Opensky**

Mac และ Windows มีระบบเสียงมาให้แล้ว โดยปกติเสียงพูดจะถูกแปลงเป็นข้อความบนคอมพิวเตอร์ของคุณ ในการสนทนาสด เสียงของคุณจะถูกส่งไปยัง AI นั้น ChatGPT ก็ได้ยินคุณโดยตรงเช่นกันเมื่อปิด **Turn speech into text on this computer** ซึ่งบน Linux จะปิดอยู่ตอนเริ่มต้น ดูที่ **Settings → Voice** ก่อนพูด หากไมโครโฟนปิดอยู่ ให้เปิด **Settings → Access**

> [!IMPORTANT]
> กด **Stop** ในแถบหรือถาดระบบเพื่อจบเซสชัน ถ้าแป้นลัดส่วนกลางทำงาน กด <kbd>Esc</kbd> เพื่อหยุด และกดซ้ำภายในหนึ่งวินาทีเพื่อซ่อนแถบ สำหรับ Hyprland ตั้ง `opensky --stop` ไว้กับ <kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>Esc</kbd> ได้ **Gemini Live และ MiniCPM Live แชร์ไมค์และจอหลักต่อแม้ไม่มีเสียงพูด** MiniCPM ประมวลผลบนเครื่อง หากเปิด **Start listening when Opensky opens** จะเริ่มแชร์ตั้งแต่เปิดแอป ปิดหน้าต่างส่วนตัวและเฝ้าดูแต่ละการกระทำ ปุ่มหยุดย้อนการคลิกหรือกดแป้นที่เกิดไปแล้วไม่ได้

[Opensky · Security](../../SECURITY.md)

### ใช้งานภาษาไทย

ไปที่ **Settings → Voice → Language** เลือก **Automatic** เพื่อสลับภาษา หรือเลือกภาษาไทยสำหรับคำสั่งเสียงสั้น ๆ และคำตอบ พิมพ์ `เลื่อนลง` · `เลื่อนขึ้น` · `เปิดเครื่องคิดเลข` · `เปิดเบราว์เซอร์` เพื่อให้ทำงานบนเครื่อง ภาษาเสียงและคำขอซับซ้อนขึ้นอยู่กับโมเดล

[**Language**](../screenshots/settings-voice.png) · [Whisper](../local.md#add-voice-with-whisper) · [`phrases.json`](../../app/phrases.json)

## ภาพหน้าจอ

| **Ask Opensky** | **Settings** |
| --- | --- |
| ![Ask Opensky](../screenshots/bar-reply.png) | ![Settings](../screenshots/settings-main.png) |
| **Your AI** | **Access** |
| ![Your AI](../screenshots/setup-ai.png) | ![Access](../screenshots/setup-access.png) |

[**Voice**](../screenshots/settings-voice.png) · [**Ask before**](../screenshots/settings-ask.png) · [**More**](../screenshots/settings-more.png)

<a id="compare"></a>

## เปรียบเทียบ Opensky กับ OpenAI Skydive

| | Opensky | [OpenAI Skydive](https://openai.com/index/meet-skydive/) |
| --- | --- | --- |
| ดาวน์โหลด | [macOS · Windows · Linux](#download) | [ChatGPT · macOS 26+](https://learn.chatgpt.com/docs/features/skydive) |
| เลือกการเชื่อมต่อและโมเดล | [ChatGPT · Gemini Live · OpenRouter](#connections) · [Ollama · Whisper](#local) | OpenAI · ChatGPT |
| [ค่าใช้จ่าย](#costs) | $0 · [MIT](../../LICENSE) | [ChatGPT Pro · Business Premium](https://learn.chatgpt.com/docs/features/skydive) |

**จำเป็นต้องใช้ ChatGPT ไหม** ไม่จำเป็น คำสั่งที่มีมาให้ใช้ได้โดยไม่ต้องมีบัญชี บริการคลาวด์อาจคิดค่าใช้จ่ายเพิ่มเติม

**สั่งงานด้วยเสียงโดยไม่ต่ออินเทอร์เน็ตได้ไหม** ได้ **Keep it on this Mac** / **this PC** — เป็นส่วนตัวและฟรีหลังดาวน์โหลด 1.9 GB ครั้งเดียว [รันบนเครื่องของคุณ](#local)

**ขอให้ Opensky ทำอะไรได้บ้าง** “ชี้ปุ่มปิดไมค์ให้หน่อย”

[Opensky vs. OpenAI Skydive (English)](../../README.md#opensky-vs-openai-skydive) · [FAQ (English)](../../README.md#frequently-asked-questions)

<a id="connections"></a>

## เลือกการเชื่อมต่อและโมเดล

| **Settings → Your AI** | เลือกการเชื่อมต่อและโมเดล |
| --- | --- |
| **Use ChatGPT** | ใช้แพ็กเกจ ChatGPT ของคุณ |
| **Keep it on this Mac** / **this PC** | เป็นส่วนตัวและฟรีหลังดาวน์โหลด 1.9 GB ครั้งเดียว |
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

## รันบนเครื่องของคุณ

- **Keep it on this Mac** / **this PC** — เป็นส่วนตัวและฟรีหลังดาวน์โหลด 1.9 GB ครั้งเดียว
- **Connect your own server** — บน Linux หรือเมื่อใช้โมเดลของคุณเอง ให้เปิดเซิร์ฟเวอร์แล้วใส่ที่อยู่ เสียงบน Linux ต้องใช้ Whisper

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

[Ollama](../local.md#ollama) · [MonstarX Studio](../local.md#monstarx-studio) · [Whisper](../local.md#add-voice-with-whisper)

<a id="latency"></a>

## ความเร็วในการตอบสนอง

ผมเขียนถึงวิธีที่แอปเลือกจังหวะจับภาพหน้าจอ เหตุที่หลายโมเดลชี้ช่องทำเครื่องหมายเดียวกันพลาด และสิ่งที่ได้จากการทดสอบเสียงและวิดีโอสด [บทความด้านเทคนิค](https://saadkamal.github.io/opensky/inside-opensky/)

Skydive รับฟังและดูหน้าจอได้ระหว่างทำงาน ผมไม่พบ OpenAI API สาธารณะที่ให้เซสชันเดสก์ท็อปเต็มรูปแบบ Gemini Live รับข้อมูลขณะทำงานได้ แต่ภาพจำกัดหนึ่งเฟรมต่อวินาที Opensky ตรวจสอบคำสั่งในตัวก่อนและจับภาพเท่าที่จำเป็น

เมื่อฉากจำลองเปลี่ยนจากน้ำเงินเป็นแดงระหว่างพูด ทั้งแปดรอบตอบถูกว่าสีแดง เวลากลางในการเชื่อมต่อ Gemini 4 Live และ Gemini 3.8 Live คือ 0.83 และ 3.47 วินาที เวลาจากจบคำพูดถึงคำขอให้ทำงานแรกคือ 1.31 และ 1.16 วินาที ใช้เสียงสังเคราะห์กับ API จริง จับเวลาถึงก่อนเริ่มคลิกหรือกดแป้น

บน M3 Max หน่วยความจำ 48 GB ที่เตรียม Whisper ไว้แล้ว คำสั่งเลื่อนใช้ 369 ms และทำซ้ำใช้ 309 ms โดยไม่จับภาพ ตารางแสดงค่ามัธยฐานตั้งแต่รูปอยู่ในหน่วยความจำจนตรวจสอบตำแหน่งเสร็จ และจำนวนที่ชี้ถูกจากเจ็ดเป้าหมาย คิดรวมเวลาครั้งที่ชี้พลาด

| Ollama / Studio | ms | ✓ / 7 |
| --- | ---: | ---: |
| Qwen3-VL 2B · Ollama | 1140 | 7 |
| Gemma 3 4B · Ollama | 1580 | 1 |
| Qwen4 35B-A3B · Studio | 1770 | 7 |
| Qwen3-VL 4B · Ollama | 2330 | 7 |
| Qwen3-VL 8B · Ollama | 4940 | 7 |

MiniCPM Live ระบุสีใหม่ถูกทั้งหกครั้งหลังโหลดโมเดลไว้แล้ว ค่ามัธยฐานตอบข้อความ 1.31 วินาที การทดลองอีกชุดพบว่า **Memory Saver** ลดหน่วยความจำสูงสุดที่สุ่มวัดจาก 11.47 เป็น 9.89 GiB

[Gemini Live API](https://aistudio.google.com/docs/live-api/capabilities#sending-video) · [Skydive](https://learn.chatgpt.com/docs/features/skydive) · [Gemini Live / Ollama / Studio](../latency.md) · [JSON](../benchmarks/)

<a id="costs"></a>

## ค่าใช้จ่าย

Opensky ใช้ฟรี คำสั่งในตัวและโมเดลบนเครื่องไม่มีค่า API ส่วน ChatGPT ใช้โควตา Codex ตารางคิดเป็นดอลลาร์สหรัฐ สำหรับ 30 คำสั่งเสียงชั่วโมงละ 6 วินาทีต่อคำสั่ง แต่ละคำสั่งมีหนึ่งการกระทำและคำตอบตามมา และเริ่มเซสชันใหม่ทุกสามคำสั่ง Gemini Live สองแบบมีจำนวนคำสั่งเท่ากัน แต่เวลาแชร์ต่างกัน

| API | 1 h | 5 h | 8 h |
| --- | --- | --- | --- |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| Vercel AI Gateway · Gemini 4 Neon Fast | $0.92 | $4.58 | $7.34 |
| OpenRouter · Gemini 4 Neon | $0.55 | $2.76 | $4.41 |
| Gemini Live · 10 min / h | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min / h | $3.08 | $15.39 | $24.63 |

[USD](../costs.md)

## คำสั่งในตัว

หากกำลังแชร์หน้าจอหรือไมค์ ให้กด **Stop** ก่อน พิมพ์ `open calculator`, `open files` หรือ `open browser` เพื่อเปิดแอปที่มีอยู่ `scroll down`, `scroll up 400` และ `scroll down a little` เลื่อนบริเวณใต้ตัวชี้

ลอง `next tab`, `zoom in`, `open downloads`, `select all` และ `bold the selection` ส่ง `click` ด้วย <kbd>Enter</kbd> เพื่อคลิกที่ตัวชี้ `type Hello` พิมพ์ในแอปที่กำลังใช้ `press primary+a` ส่ง Command+A บน Mac หรือ Ctrl+A บน Windows และ Linux `label Look here` แสดงป้ายชั่วคราว

`screenshot` แทนที่คลิปบอร์ดด้วยภาพหน้าจอ `record 3` บันทึก WebM แบบไม่มีเสียงใน Movies หรือ Videos เลือกได้ 1–15 วินาที ทดสอบ `label` 20 ครั้งบน Mac Apple Silicon โดยเปิดแถบไว้ ได้มัธยฐาน 7.7 ms และเปอร์เซ็นไทล์ 95 ที่ 10.1 ms ก่อนหน้าจอรีเฟรช

[**`open downloads` · `next tab` · `zoom in` · `a little more`**](../commands.md)

## การแก้ปัญหา

Mac และ Windows มีระบบเสียงมาให้แล้ว โดยปกติเสียงพูดจะถูกแปลงเป็นข้อความบนคอมพิวเตอร์ของคุณ ในการสนทนาสด เสียงของคุณจะถูกส่งไปยัง AI นั้น ChatGPT ก็ได้ยินคุณโดยตรงเช่นกันเมื่อปิด **Turn speech into text on this computer** ซึ่งบน Linux จะปิดอยู่ตอนเริ่มต้น ดูที่ **Settings → Voice** ก่อนพูด หากไมโครโฟนปิดอยู่ ให้เปิด **Settings → Access** [GitHub Issues](https://github.com/saadkamal/opensky/issues)

[Linux / Omarchy](../linux.md) · [`opensky.lua`](../../packaging/omarchy/opensky.lua) · [GitHub Issues](https://github.com/saadkamal/opensky/issues/new?template=bug.yml)

<a id="build-from-source"></a>

## สร้างจากซอร์สโค้ด

ผมใช้ [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) ใน Codex เขียนแอป ทดสอบ และจัดแพ็กเกจทั้งสามแพลตฟอร์ม คุณเลือกโมเดลเองเมื่อใช้งาน

ใช้ Node.js 24 และ npm บน Linux ให้ลง[เครื่องมือเดสก์ท็อป](../linux.md) ก่อน

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

`npm run check` ตรวจรูปแบบและทดสอบแบบออฟไลน์ `npm run smoke` ทดสอบกราฟิกแบบแยกด้วยหน้าจอจำลอง `npm run pack` สร้างแอปแบบไม่รวมตัวติดตั้ง และ `npm run dist` สร้างแพ็กเกจ `npm run test:local -- ollama` ทดสอบโมเดลในเครื่อง `npm run test:gemini` ใช้ API จริงและอาจเสียค่าใช้จ่าย

[CONTRIBUTING.md](../../CONTRIBUTING.md) · [`app/`](../../app/) · [MIT](../../LICENSE)

Opensky เป็นโครงการอิสระ สัญญาอนุญาต [MIT](../../LICENSE) ให้ใช้งาน ปรับแก้ และแตกโครงการได้ ใช้งานโดยไม่ต้องมีบัญชี Opensky หรือเซิร์ฟเวอร์ส่วนตัว บริการและโมเดลภายนอกมีเงื่อนไขของตัวเอง [เครดิตการทดสอบ](../../demo/README.md#credits)

© 2026 Saad Kamal
