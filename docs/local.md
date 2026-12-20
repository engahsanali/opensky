# Run Opensky locally

**On a Mac or Windows PC, choose Keep it on this Mac or this PC in setup.** Opensky downloads a vision model once, 1.9 GB, and runs it together with the speech recognition that’s already included. There’s nothing else to install, no account, no API key and no charge. After that it works with the internet disconnected.

The rest of this page is for Linux, or for running a model of your own with **Ollama**, [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) or **Rapid-MLX**. Those servers run separately from Opensky. Choose one and connect it with **Connect your own server**.

## Find a running server

Under **Settings → Your AI → Switch → Connect your own server**, click **Find local servers**. Opensky checks Ollama (11434), LM Studio (1234), llama.cpp (8080), Muse Inference or vLLM (8000) and SGLang (30000) in parallel. The names are hints based on the port. Pick an address, leave the key blank if the server needs none, then connect. For another port or a trusted remote server such as a Tailscale HTTPS endpoint, enter its OpenAI-compatible base URL ending in `/v1` manually. Discovery never scans the network. Make sure your server does not forward requests to the cloud if you want offline operation.

Use the model ID your server exposes, for example `muse-glimmer-1.5:30b`, `muse-glimmer`, `muse-glimmer:30b`, `qwen3-vl:2b-instruct` or `gemma3:4b`. Opensky requests streaming completions, allows at least 8,192 output tokens and caps the full-screen picture at 1,024 pixels on its longest side for these presets. Zoom still uses the original frame. For Muse, Fast, Balanced and Accurate (the most thorough profile) request low, medium and high reasoning respectively. If the server explicitly rejects the effort field, Opensky retries without that field. A server must support images and native tool calls for desktop actions through this connection. A model name alone proves neither. Hidden thinking is not an answer or an action.

The [Ollama Muse Glimmer 1.5 30B package](https://ollama.com/library/muse-glimmer-1.5) is larger than 8 GB of video memory. The picture limit reduces work but does not shrink the model. Use system memory offload if your runtime supports it, a smaller vision model, or a trusted larger machine. CPU inference can be slow. Speech recognition uses its own GPU or CPU path.

## Ollama

1. Install [Ollama](https://ollama.com/download), disable its cloud features and start it. Keep the server on this computer.
2. Run `ollama pull qwen3-vl:2b-instruct`. This was the quickest model in my [pointing test](latency.md#local-models).
3. In setup, or under **Settings → Your AI → Switch**, choose **Connect your own server** and enter `http://localhost:11434/v1`. Press **Connect**, pick the model and press **Continue**. Try `point to the mute button` while the call controls are visible. This phrasing draws a label. It won’t click a guessed coordinate.

Opensky sends each likely model a tiny test picture and grays out those that can’t see it. For speech on Linux, add Whisper below.

I’d try [Qwen3-VL 2B Instruct](https://ollama.com/library/qwen3-vl:2b-instruct) first. It placed the marker inside all seven controls in my [screenshot test](latency.md#pointing-at-controls). [4B Instruct](https://ollama.com/library/qwen3-vl:4b-instruct) matched that result and took longer. Gemma 3 4B found one of seven. Check the labels in your own apps before asking a model to click. These results cover seven images and say little about longer tasks.

## MonstarX Studio

1. Open [MonstarX Studio](https://github.com/saadkamal/monstarx-studio) on Mac or Windows. Load a model that accepts pictures. I tested **Qwen4 35B-A3B 4-bit** on Apple silicon. Leave network sharing off.
2. Keep the local API on port `8080`. In Opensky choose **Connect your own server** and enter `http://localhost:8080/v1`. Check that you see the model you loaded. If you change models in Studio, connect again here too.
3. Press **Continue** and try `highlight the Save button`. For a first test, use a window with sample data.

For fast responses, keep Qwen4 in memory if it fits. In the latest Studio source the 10 GB Memory Saver preset can also read screenshots with compatible Qwen4 weights. It was much slower on my Mac. The 5 GB preset is for text. With Studio 0.6.0, switch Memory Saver off for images.

## Rapid-MLX

1. On a Mac with Apple silicon, install [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) with `pip install rapid-mlx` and run `rapid-mlx --no-telemetry serve qwen3.5-4b-4bit --port 8000`. Official Rapid-MLX builds send anonymous usage metadata by default; `--no-telemetry` turns that off for this run only, without changing your saved preference, so screenshots and requests stay on your Mac. This Qwen3.5 model reads screenshots and returns tool calls. With `--port` set, the server exits instead of moving to another port when 8000 is busy, so check that startup succeeded and that `http://127.0.0.1:8000/v1/models` lists the model before you continue. If you pick another port, use it in the base URL and the models URL below.
2. In Opensky choose **Connect your own server** and enter `http://127.0.0.1:8000/v1`. Pick `mlx-community/Qwen3.5-4B-MLX-4bit`, the ID listed at `http://127.0.0.1:8000/v1/models`. Leave the key blank.
3. Save and try `highlight the Save button`. For a first test, use a window with sample data.

## Follow-up questions about the conversation

After an answer, try “What did I just ask?” or “No, I meant the second suggestion. Why is it faster?” In English, Opensky can answer explicit questions about the conversation and corrections using the recent dialogue without adding a new screenshot or control labels. It keeps up to four exchanges while the same client is open. A question like “Which button is selected?” still uses a fresh screen.

This applies to your own server, Vercel AI Gateway, OpenRouter and TrustedRouter, typed or spoken. It does not change a live conversation. The company or server you chose still receives the question and conversation history.

## Add voice with Whisper

**The Mac and Windows apps include Whisper.** There’s nothing to install or start. Opensky runs it when you first use voice and stops it when you quit. While it’s in use, your audio stays on this computer. A live conversation sends your voice to that AI instead. Check **Settings → Voice** before you speak. It shows who hears you.

The rest of this section is for Linux, or for running your own speech server. Set `OPENSKY_WHISPER_PORT` to use your server in place of the included one, for example to try the larger `small` model.

I added two optional servers to the [Studio source tree](https://github.com/saadkamal/monstarx-studio/blob/main/docs/opensky.md). You can run either from a terminal without installing the Studio desktop app. They’re separate from the Studio 0.6.0 downloads. For the setup scripts you’ll need Node.js 22.18+ or 24, CMake, a C++ toolchain, curl and tar. I tested the builds on Apple silicon. The Windows and Linux helper builds still need testing on those platforms.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Setup builds whisper.cpp and downloads the multilingual `base` model (148 MB). If you already have `base.en`, stop the server, update the Studio checkout and rerun setup. The English-only file stays on disk. The updated helper uses the multilingual model on the next start.

Start with `base` for faster transcription, especially on a CPU. If Whisper often mishears short commands, try `small` (488 MB). In the [12-command test](benchmarks/whisper.md), `small` matched 10 shortcuts and `base` matched 8. Your microphone, language and hardware can change the result.

To switch, stop the server, run `npm run setup:opensky -- whisper --small`, then restart it with `npm run opensky -- whisper`. Repeat without `--small` to switch back.

Leave the server running and open Opensky. **If you use ChatGPT, turn on Settings → Voice → Turn speech into text on this computer.** Until you do, ChatGPT gets your voice clips, even with Whisper running. Set your language under **Settings → Voice → Language**, or use **Automatic**. If Whisper doesn’t know your language, type instead or use a live conversation.

Try “scroll down” in a test window. Requests that need to see the screen go to the AI you chose, as text with a screenshot. [Who receives what](../SECURITY.md#what-leaves-your-computer)

**If a spoken command feels slow**, try typing the same [built-in command](commands.md) first. A match like “scroll down” runs locally. If Whisper hears different words, Opensky may ask the vision model instead. With a cloud model, an action and a follow-up check of the updated screen can take two network round trips after transcription.

Whisper can mishear you. A spoken command can click or type as soon as it’s recognized. Stay at the keyboard and press or say **Stop** to end listening.

**If voice seems stuck**, press **Stop** and type `label Hello`. If the label appears, try speaking again. The bar shows **Starting voice…** until it can hear you. Check for a microphone prompt if it stays there.

If the microphone disconnects or stops delivering audio for five seconds, Opensky ends the session and releases screen sharing. A quiet room is fine. If Whisper receives audio but can’t recognize a command, Opensky keeps listening and lets you try again or type it.

If voice can’t start, the bar says why and offers **Try again** or **Type instead**. An address like `127.0.0.1` is on your computer, not a download link.

On Windows, if the bar keeps focus when voice starts, Opensky briefly hides it and shows it again without activating it. If Opensky cannot confirm that focus returned to the intended window, it pauses before opening the microphone. Select the target window and try again. Returning to the bar during a command still pauses it.

### Using Whisper with a ChatGPT subscription

Choose **Use ChatGPT** in setup and sign in. Then look at **Settings → Voice → Turn speech into text on this computer**. While it’s on, the sound stays with you. While it’s off, ChatGPT gets a voice clip of each request, if the model understands speech. Mac and Windows start with it on. If you turned it off in an earlier version, it’s still off. On Linux, start Whisper, then turn it on yourself. Try “scroll down”, “a little more” or “new tab”. These run on your computer without sending a screenshot. Try “what does this error mean?” and ChatGPT receives the text and a screenshot. Your usual plan limits apply.

Whisper can start on a short command during the pause at the end. If you keep talking, Opensky discards that attempt. Press Escape to stop. If Whisper goes offline, you can still type.

[See my setup with Terra and rerun the scroll benchmark](fast-voice.md#run-the-test).

## MiniCPM Live

**This can’t be chosen in the new setup.** If you connected MiniCPM Live in an earlier version, it keeps working and these steps still apply. If you’d like it back in setup, [tell us how you use it](https://github.com/saadkamal/opensky/discussions).

MiniCPM-o 4.5 takes both microphone audio and images. It works on its own, without Whisper, Ollama or a second language model. MiniCPM Live answers in text. Its replies can’t click or type. You can still type [built-in commands](../README.md#local-commands) yourself.

From the Studio checkout above, run these commands.

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

The model files total about 6.8 GB. Allow extra space for the build. For repeated sessions you can omit `--memory-saver` to keep the model loaded between connections. In a current source build of Studio, **Settings → Advanced → Opensky** also has Load and Unload controls for both servers. Choose one way to start each server.

Start listening and ask “What color is the button now?” as you switch windows. Opensky sends one second of audio and one JPEG at a time, including during silence. **Stop** closes the session. In Memory Saver this releases the model. Stop the terminal server with Ctrl+C when you’re finished.

## Local services and privacy

| Service | Default address | Port override in Opensky |
| --- | --- | --- |
| Ollama | `127.0.0.1:11434` | `OPENSKY_OLLAMA_PORT` |
| MonstarX Studio | `127.0.0.1:8080` | `OPENSKY_STUDIO_PORT` |
| Whisper | `127.0.0.1:8178` | `OPENSKY_WHISPER_PORT` |
| MiniCPM | `127.0.0.1:9060` | `OPENSKY_MINICPM_PORT` |

Overrides change the client port only. Use trusted local services. Loopback keeps traffic on this computer, but other programs on it could impersonate a service. Opensky rejects redirects and requires Studio’s restricted MiniCPM build. That server uses temporary media files. An interrupted process can leave files behind. [Read the privacy notes](../SECURITY.md) before sharing a sensitive window.

If the model list is empty, start the server and refresh the connection. If you see **Text only**, check Whisper. For MiniCPM, unload other large models and give the first connection time to load the weights. No local route automatically falls back to a cloud provider.
