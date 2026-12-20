# How I got a page to scroll in 266 ms

When I say “scroll down”, my computer already knows which window has focus. Sending a picture of it to a model adds a round trip. I let Whisper start transcribing the command during the pause at the end of my sentence. By the time Opensky decides I’ve stopped speaking, the words are usually ready.

**266 ms** was the median time from the last voiced audio block to the first changed pixels in my test window. I had ChatGPT connected and GPT-6.1 Terra selected. **Whisper alone took 267 ms.** Neither set of scrolls called a vision model. I wouldn't buy an API key to speed up a scroll.

[Choose a setup](#choose-a-setup) · [How I measured it](#how-i-measured-it) · [Run the test](#run-the-test) · [Raw timings](benchmarks/README.md)

## Choose a setup

[Opensky 0.9.7](../README.md#download) turns speech into text on your Mac or Windows PC, with nothing to install. If you have an older version, choose **Check for updates** in the menu bar or tray.

<p align="center">
  <img src="screenshots/setup-ai.png" width="60%" alt="Choose your AI: ChatGPT, this computer, an API key or your own server">
</p>

### I want it to follow my screen as I talk

In setup, choose **Use an API key** and paste a [Google AI Studio key](https://aistudio.google.com/apikey). It starts with **Gemini 4 Live**. Already have OpenRouter credits? Paste that key, then turn on **Live conversation** for **Gemini 3.8 Live**. Both stream microphone audio and sample your primary screen while listening, including quiet moments. Close private windows first. Press **Stop** to end sharing. [What leaves your computer](../SECURITY.md) · [API costs](costs.md)

In my [changing-screen test](latency.md), Gemini 4 Live took a median **1.31 seconds** after the voice clip ended to request a label for the new background color. That clock stops before the label appears.

### I have a ChatGPT subscription and want quick commands

1. In setup, choose **Use ChatGPT** and sign in.
2. Check the model under **Settings → Your AI**. I used [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra). If it’s missing, use another one from your account’s list.
3. Choose your spoken language under **Settings → Voice → Language**, or leave it on **Automatic**.
4. With a long page open, try “scroll down” and “a little more”. For something it has to see, try “what does this warning mean?”

Audio stays on your computer while **Settings → Voice → Turn speech into text on this computer** is on. If it’s off, ChatGPT gets a voice clip and even a scroll takes a model call. With it on, a built-in scroll uses none of your plan. For the warning, ChatGPT gets the text and a screenshot. Plan limits apply. Choosing **Fast** can affect requests to ChatGPT. You can always type instead.

### I want speech and vision to stay on my computer

On Mac or Windows, choose **Keep it on this Mac** or **this PC** in setup. It downloads Qwen3-VL 2B once, 1.9 GB, and uses it with the speech recognition that’s already included. To keep everything offline after that, turn off **Settings → More → Updates → Check every day**.

On Linux, or to use your own model, set up [Ollama](local.md#ollama) or [MonstarX Studio](local.md#monstarx-studio) and choose **Connect your own server**.

In my [seven-control test](latency.md#pointing-at-controls), Qwen3-VL 2B in Ollama located all seven controls with a median of **1.14 seconds** from an image already in memory to a checked location. Qwen3-VL 4B also found all seven and took **2.33 seconds**. Seven controls are a small sample. Try pointing before you let a new model click.

### Start Whisper

You only need this on Linux, for the [scroll test](#run-the-test), or to try a larger speech model.

Use Node.js 24, CMake, a C++ toolchain, curl and tar. The [Studio helper](https://github.com/saadkamal/monstarx-studio/blob/main/docs/opensky.md) runs independently of the Studio app. I tested this on Apple silicon. The Windows and Linux helper builds still need testing on those platforms.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Setup builds whisper.cpp and downloads the multilingual `base` weights (148 MB). The default address is `127.0.0.1:8178`. If your server uses another port, set `OPENSKY_WHISPER_PORT` for Opensky too. [More local setup help](local.md#add-voice-with-whisper)

## What happens during the pause?

![Two routes through Opensky. Local speech recognition starts during the pause and either runs a built-in action or asks a model. Gemini Live streams audio and samples the screen while acting.](voice-paths.svg)

The [speech detector](../app/speech.js) works in 20 ms blocks. On the local speech path it needs 13 quiet blocks, 260 ms, to end a command. Six blocks in, it can start Whisper. That gives transcription **140 ms** to run while the detector waits for the rest of the pause.

**What you’ve said so far decides how long it waits.** If the words are a whole command that runs on this computer, such as “scroll down”, “open Chrome” or “new tab”, it goes straight to the desktop controller after those 260 ms. Anything else could be half a sentence, so Opensky waits for **1.2 seconds** of quiet before it takes the model route. Go on within that time and it stays one request. That includes “click”, typing and keys such as Return, because “click” is often followed by what to click. The bar keeps listening during the pause, with **Stop** in reach, and nothing goes to an AI until it’s over.

If you keep talking, Opensky discards the early transcript. It starts one ahead of the 260 ms at most twice per utterance, only on clips up to three seconds long. Otherwise it starts when they’re over. A short noise doesn’t restart the wait. Stop cancels pending work. Whisper can still mishear a command, so stay at the keyboard.

If the AI gets a voice clip directly, Opensky has no words to look at. It waits for 1.2 seconds of quiet, or 0.9 seconds with ChatGPT’s **Fast** mode.

[OpenAI’s Skydive](https://openai.com/index/meet-skydive/) streams voice and screen video while it acts. In Opensky, [Gemini Live](../app/gemini.js) comes closest. The microphone stays live, background samples go out about once a second when the screen changes, and tool feedback can include a fresh image. The [ChatGPT route](../app/codex.js) uses a screenshot when the model needs one. A change between samples can cost time. The local scrolling shortcut avoids that wait entirely.

## How I measured it

I played “Scroll down” and “Scroll up” in real time through the voice pipeline, alternating directions. I used two generated clips, one per direction. Each run started on the green middle section of a three-color page. The controller sent a wheel event to a hidden Electron window. The test checked both the expected new color at the edge of the page and the direction of the document’s scroll position.

| Connection | First action, median | First changed pixels, median | Range | Correct |
| --- | ---: | ---: | ---: | ---: |
| [Whisper with ChatGPT connected](benchmarks/scroll-chatgpt.jsonl) | 260.5 ms | 266 ms | 265–269 ms | 10/10 |
| [Whisper alone](benchmarks/scroll-local.jsonl) | 260.45 ms | 267 ms | 262–271 ms | 10/10 |

Both medians fall in my **200–300 ms** target range for a familiar voice shortcut. Every warm trial finished in under 300 ms. The 1 ms gap is too small to prefer one setup. The pause itself takes about 260 ms.

- **Start** is delivery of the last loud 20 ms block. **Finish** is the first matching paint event in a 500 × 352 offscreen window set to 60 fps. Each log retains a separate warm-up trial, excluded from the table.
- **Machine** was an Apple M3 Max with 48 GB of memory, macOS 27.2.1 and Electron 45.7.0. I used the [speech code at 28cee97](https://github.com/saadkamal/opensky/tree/28cee97/app), macOS Samantha, 16 kHz mono PCM, English, multilingual Whisper `base` and [whisper.cpp](https://github.com/ggml-org/whisper.cpp/tree/96ec4d9823e9d0211944172da35f9f29134af990) with four threads.
- **Limits** include repeated synthetic clips, a warm server and a single machine. The test skips microphone hardware, OS input injection, other applications and physical display scanout. It fails on a screenshot request or a remote model turn. The signed-in test includes an account check and session setup outside the timed section.

[OpenAI’s visual reaction test](https://openai.com/index/meet-skydive/) starts when new information appears on screen and ends at a click. A full desktop task can require many such decisions. The scroll timings above answer a different question and can’t establish a speed advantage over [Skydive](https://learn.chatgpt.com/docs/features/skydive).

## Run the test

To inspect the published data without a microphone, model, key or network connection, run `npm run results` from the Opensky checkout.

For a fresh run, [start Whisper](#start-whisper), then in a second terminal use the [Opensky source checkout](../README.md#build-from-source).

```sh
npm ci
npm run test:scroll
npm run test:scroll -- --chatgpt
```

The last command also needs Codex signed in with a ChatGPT account that offers `gpt-6.1-terra`. The local command needs only Whisper. On macOS the [test script](../scripts/check-scroll.js) generates the speech. On other systems set `OPENSKY_TEST_CLIPS` to a directory containing `up.pcm` and `down.pcm` with the two spoken commands. Use raw mono signed 16-bit little-endian PCM at 16 kHz, up to ten seconds per clip.

The JSON lines report `whisperMs` when transcription starts, `actionMs` at dispatch and `paintMs` at the first matching paint, all relative to the same audio block. Look at the warm trials in both directions and count misses as well as elapsed time.
