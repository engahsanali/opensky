[← Opensky](../README.md) · [Language guides](languages/README.md) · [Local voice setup](local.md#add-voice-with-whisper)

# Local desktop commands

For a first test, type `label Hello` in the bar and press Enter. A label appears for a few seconds. You can do this without an account, API key or installed model.

Try the following in an empty browser window. Submit each line separately.

```text
open a new tab
zoom in
reset zoom
open downloads
```

[Opensky 0.9.7](../README.md#download) includes [numbered navigation](#choose-a-control-by-number) and [saved workflows](#save-and-replay-a-workflow). Both work with typed commands or local Whisper on supported connections.

## What runs locally?

- **Typed commands.** Opensky checks the whole phrase before asking a model. Matching commands run directly. For a strict offline test, choose **Decide later** when setup asks for an AI. With a provider connected, a phrase that doesn't match can go to the model. Use **Stop** to end any live sharing session first.
- **Voice.** When speech becomes text on your computer, Opensky checks for a built-in command before asking your AI or taking a screenshot. Try “go to the next tab” or “zoom in”. Other requests send the text and a screenshot to the AI you chose. This is how Mac and Windows start. If **Settings → Voice** says an AI hears you directly, your voice goes there first. On Linux, [start Whisper](local.md#add-voice-with-whisper), and with ChatGPT also turn on **Turn speech into text on this computer**.
- **Live conversation.** Google or OpenAI hears you directly and can see your screen until you stop. [Privacy details](../SECURITY.md)

Spoken English can include “Hey Opensky”, “Can you”, “Could you” and “please”. For example, try “Hey Opensky, can you open Chrome?” The greeting is optional. It won't turn the microphone on. For other languages, see the [exact local phrases](../app/phrases.json) or choose a [translated README](languages/README.md).

## Use a separate browser window

Type `open browser https://example.org/` to open a site in a temporary window. On a page with those controls, `browser type Search = ferry tickets` replaces the contents of **Search**, and `browser click Find` activates **Find**. Each action needs its own approval. Type `close browser` to end the session. The shorter `open browser` still opens your usual browser. [Supported controls and privacy](browser.md)

## Save and replay a workflow

Type each line separately in the bar. The first line saves the definition without running it. Bring the browser window you want to search to the front before running the second line.

```text
save workflow find-text ["find on page","type {{query}}"]
run workflow find-text with ferry tickets
list workflows
delete workflow find-text
```

With local Whisper transcription you can also say “Hey Opensky, could you run workflow find text with ferry tickets?” or “List workflows”. Use the bar to save and delete workflows. Pick a name of up to 48 letters, numbers or hyphens, starting with a letter. Spaces become hyphens. Delete a workflow before reusing its name.

The definition is a JSON array of up to eight local commands. For typing, use a named input like `type {{query}}`. Values stay literal, even if they sound like commands. Supply one value after `with` or pass a JSON object for multiple inputs.

```text
save workflow select-view ["wait for {{section}}","click {{section}}","expect {{heading}}"]
run workflow select-view {"section":"Reports","heading":"Overview"}
```

If the tabs **Page 1**, **Page 2** and **Page 3** stay visible, `expect Page 1` can succeed on any of them. To advance only from the first page, check which tab is selected.

```text
save workflow advance ["expect selected Page 1","click Next","wait for selected Page 2"]
run workflow advance
```

Running this again on Page 2 stops before clicking **Next**. Use the same checks after `expect` or `wait for`.

| Control | Checks |
| --- | --- |
| Tab or radio button | `selected` · `unselected` |
| Checkbox or switch | `checked` · `unchecked` |
| Menu item with a submenu | `expanded` · `collapsed` |

For example, `expect unchecked Preview` needs a unique **Preview** control that the app explicitly reports as off. Missing state, mixed values and duplicate names cannot satisfy a check. Opensky checks the state again before the next action, including after an approval. You can use an input such as `wait for selected {{section}}`.

To look for a label that starts with a check word or “named”, use `expect named Selected photos` or `wait for named Selected photos`. Existing saved names, values supplied when you run a workflow, and names after `click` keep their literal meaning.

- `wait` pauses for 400 ms. `wait for` looks for a uniquely named accessible control for about four seconds. `expect` checks once.
- `click Reports` looks up the control again before the click. Consecutive conditions and the next action must match the same active window. A search that times out or stops early can’t establish a unique match. If the search can’t finish, try narrowing the view in the app before running the workflow again.
- Clicks, typing, most keyboard shortcuts, recording and copying screen regions require approval even if you’ve reduced prompts for model actions. Press Escape or Stop to interrupt. A failed check skips the remaining steps. Completed steps stay in effect.
- The limited local mode for niri and Sway does not support workflows.

Opensky stores names and step templates as plain text in `workflows.json` in its app data directory. Keep private text out of names and literal labels. The file excludes runtime inputs, audio and screen images. Opensky handles recognized typed and local Whisper workflow commands on your computer, including requests for missing workflows. Other voice connections may already be sharing audio and video, so stop live sharing before entering private information.

## Open an app or a folder

| Type | Result |
| --- | --- |
| `open browser` · `open chrome` · `open files` | Launch the configured browser, Chrome or the file manager. On Windows, Opensky checks Chrome’s standard system and per-user install folders. Linux uses Chromium for `open chrome`. |
| `open calculator` · `open calendar` · `open notes` | Open the corresponding app if installed. See the [Mac and Windows list](../app/commands.js) or [Linux list](../app/linux.js). |
| `open safari` · `open finder` · `open up the calculator app` | Common names such as Safari, Finder, File Explorer, Google Chrome and System Settings map to the entries above. `open up` and a trailing `app` are optional. |
| `open edge` · `open word` · `open excel` · `open vs code` | On Windows, Opensky looks in the standard install folders for Edge, Office 16 or Microsoft 365, and VS Code. |
| `open whatsapp` · `open teams` | On Windows, Opensky opens the packaged version registered for your account. |
| `open downloads` · `open my pictures folder` | Open a standard folder in the system file manager. Desktop, Documents and Videos also work. The command accepts only these five folder names. |

## Move around

| Type | What happens |
| --- | --- |
| `scroll down` · `scroll up 400` | Scroll under the pointer. The default amount is 600. Accepts integers up to 3000. Actual distance depends on the system. |
| `scroll down a bit` · `scroll up a little` | A smaller scroll of 200. |
| `a little more` · `a bit more` | Scroll another 200 in the same direction within 15 seconds of a successful local scroll. An intervening command or **Stop** clears the direction. |
| `再滚动一点` · `再滾動一點` · `再捲動一點` | The same follow-up works with **Language** set to Automatic or Chinese. Try `向下滚动`, then `再滚动一点`. |
| `scroll to the top` · `scroll to the bottom` | Jump to the beginning or end in the focused app. |
| `page up` · `page down` · `press the left arrow key` | Send a page key or any of the four arrows. ChatGPT with local Whisper can send a single arrow key without taking a screenshot. |
| `按向左键` · `按下向右鍵` | Set **Language** to Automatic or Chinese to send one arrow key. Use 左, 右, 上 or 下 in either script. |
| `click` · `double click` · `right click` | Click at the current pointer. Place the pointer first, then submit with Enter. |
| `switch apps` | Send Command+Tab on Mac or Alt+Tab on Windows and Linux. |

## Work in a browser

| Type | What happens |
| --- | --- |
| `new tab` · `reopen closed tab` | Open a tab or restore the most recently closed one. |
| `next tab` · `previous tab` · `switch to tab 3` · `last tab` | Change tabs. Numbers 1–8 select a position. Most browsers use 9 for the last tab. |
| `go back` · `go forward` | Use the browser history. |
| `address bar` · `find on page` | Focus the location field or search within the page. |
| `zoom in` · `zoom out` · `reset zoom` | Change the page scale or return to the default. |

## Work with text

Focus a scratch document before testing. Commands use the active application's keyboard shortcuts, so a browser can interpret `underline the selection` differently from a word processor.

| Type | What happens |
| --- | --- |
| `start of line` · `end of line` | Move the caret. |
| `select previous word` · `select next word` | Extend the selection by a word. |
| `select to the start of the line` · `select to the end of the line` | Select from the cursor to the chosen end. |
| `select all` · `copy selection` | Select everything or copy the selection to the clipboard. |
| `bold the selection` · `italicize the selection` · `underline the selection` | Toggle formatting in a compatible editor. |
| `type Hello, world!` | Type the text after the first space. Start the command with `type` to preserve its content. |
| `press primary+a` | Send Command+A on Mac or Ctrl+A on Windows and Linux. Other modifiers include `ctrl`, `alt`, `shift` and `meta`. |

## Your mouse and Opensky

On Mac and Windows, Opensky has its own blue pointer. It shows where Opensky is about to act. Keep using your mouse. Moving it doesn’t pause anything. On Windows 10, the blue pointer blinks when Opensky looks at the screen.

- **Buttons it can press directly** don’t involve your mouse at all.
- **Other clicks and scrolling** borrow your mouse for a few hundredths of a second, then put it back. If you’re holding a mouse button, Opensky waits up to 5 seconds for you to let go, then pauses.
- **A request to hover** moves your real pointer and leaves it there, because a menu closes when the pointer leaves.
- **Typing in another app** can continue during a voice request. Opensky can read, point or press a visible button directly. If it needs the keyboard or would have to move your mouse, it pauses. Opening the bar during work also pauses it.

**Using two screens.** Place the editor in the middle of the display you want Opensky to work on. In **Settings → More → Screen to share until you quit**, choose that display. Leave the editor visible, click into your notes on the other screen and ask “Click the Play button”. Opensky checks the button and its window again before pressing it. If it needs focus, click the editor and choose **Carry on**. The setting also controls screenshots, live sharing and recordings. Changing it stops the current session. The next launch starts on the main screen.

To stop, press or say **Stop**, or press <kbd>Esc</kbd>.

### Linux

On Linux, Opensky drives your real pointer, so moving the mouse pauses it. If it says “Paused. You took over.” while your hands are off the mouse or stick, open **Settings → More → Pause when I move the mouse**. Changes apply right away.

| Setting | When to use it |
| --- | --- |
| Easily | The default. Pauses beyond 5 logical pixels during actions or 6 while waiting for a model. |
| Normal | Allows up to 10 logical pixels of movement. |
| Less | Allows up to 16 logical pixels during an action. While waiting for a model, it also follows slow drift up to 25 pixels per second, with a hard stop beyond 64 pixels from the starting point. |

## Capture the screen

| Type | Result |
| --- | --- |
| `label Look here` | Show a temporary overlay. The text after `label` is literal. |
| `screenshot` · `take a screenshot` | Copy an image of the shared screen to the clipboard, replacing the previous contents. |
| `record 3` | Save a silent WebM to Movies or Videos. Choose 1–15 seconds. |

If input goes to the wrong window, use **Stop**, refocus the app and try a single shortcut. Open **Settings → Access** and press **Test everything**. On Windows, keep the target at normal privileges. On Linux, check [desktop tools and Hyprland bindings](linux.md).

[All supported phrases](../app/shortcuts.js) · [Matching and limits](../app/commands.js) · [Tests](../test/shortcuts.test.js)

## Choose a control by number

Try this in a window with several buttons on your shared display. Type the commands or say them. Stop a live conversation first. Typed commands work without a model.

1. Enter `show numbers`. Opensky numbers up to 48 named controls in the active window for 20 seconds. It skips ambiguous targets and badges that would overlap.
2. Enter `click 2` or say “click number two”. Check the number, name and picture in the question. Press or say **Allow**, or use the keys shown there. **Cancel** dismisses it.
3. Use `hide numbers` to dismiss the badges without selecting anything. A selection uses up the list. If the window changes or a number expires, use `show numbers` again.

With **Language** set to Automatic or Chinese, try `显示编号`, then `点击编号 2` or `隐藏编号`. In Traditional Chinese, use `顯示編號`, then `點擊編號二` or `隱藏編號`. Include `编号` or `編號` when selecting a control. Both scripts accept digits or Chinese numerals from 1 to 48.

Numbering uses the [same desktop support as local pointing](#how-opensky-checks-a-target). On Linux it requires X11 at normal display scaling. GNOME Wayland and Hyprland do not support numbering. The review needs screen capture access. Recognized number commands stay local, including a selection that cannot be verified. Whisper can mishear a number, so always check the preview.

## How Opensky checks a target

Open a window with a visible Search button and type **point to the Search button**. If Opensky finds a single matching control and can verify its location, it marks it locally. An exact match also works with local Whisper on supported connections. If the lookup fails, your configured model can still receive a screenshot to help locate it. Use **Stop** first to end any live stream.

Pointing and workflows can search past the first 64 controls on Mac and X11 or 96 on Windows. They check for duplicates throughout the supported controls in the window. A partial list can’t establish that a name is unique. Workflows always stay local.

With **Language** set to Automatic or Chinese, try **指出静音按钮** for a button named **静音**, or **指出靜音按鈕** for **靜音**. The name must match the button's accessibility label. If the local lookup fails, Ollama and Studio can return coordinates for a marker. Opensky rejects click instructions from these models for a pointing request.

- **Mac** uses Accessibility. Make sure Opensky is enabled in **Privacy & Security → Accessibility**.
- **Windows** uses the built-in Windows PowerShell and UI Automation. Restricted systems, elevated windows and slow applications can prevent a match.
- **Linux** uses AT-SPI on X11 at normal display scaling. It needs system Python 3 with the D-Bus and Xlib modules. On Debian or Ubuntu the packages are `python3-dbus` and `python3-xlib`. Hyprland keeps the existing screenshot and pointer path.

When the model targets the center of a supported button, Opensky can press it directly without moving your pointer. Your usual approval rules apply. A covered button, a different window or a changed label can cancel the action. An app may open another window when its button is pressed.

### Reviewing an action

When Opensky asks, check the app and exactly what it will click, type or send. **Allow** covers that one action. You can press it, say it or use the keys shown. Paying, deleting, running a command and clicking something Opensky can’t read need a click or the keys, not your voice. The other button, **Stop** or 24 seconds without an answer cancels. Where global shortcuts work, **Esc** cancels too. After a button press it isn’t sure about, Opensky stops rather than click twice.

**Settings → Ask before** has three choices. **Only when it matters** is the default for new setups. It asks before a step that could pay, send, share, delete, move or record something, or when Opensky can’t tell. **Every click and keystroke** asks before nearly everything. **Never** doesn’t ask. If you had **Every click and keystroke** before 0.9.1, the update moves you to **Only when it matters** once and tells you. Choose it again and it stays. [What it can miss](../SECURITY.md#when-opensky-asks-first)

Numbered selections always ask. Switching to another AI changes **Never** back to **Only when it matters**. Opensky still checks the target and pauses if you take control or an action has no visible effect.

After an input that should affect the screen, Opensky checks for a visible response. For a click with coordinates it checks the area around the click, so an animation elsewhere doesn't count as feedback. If that area stays the same after a second sample, Opensky skips dependent steps and asks the model to inspect the new image. The click may have worked elsewhere on the screen. A changed image alone cannot prove that a payment, save or other operation succeeded. Check the result in the app.

For a single click, Opensky also checks whether a checkbox or switch toggled, a tab or radio button is selected, or a submenu opened or closed. This works when the app reports a clear state before the click. If the app can’t confirm the expected result afterward, Opensky stops. **Look again** lets you check the result without repeating the click.

When a sequence opens a Mac app or directly launches a known Windows executable, Opensky waits for that app to come forward before continuing. For folders, system links and launchers that can hand off to another program, Opensky keeps using the window and screen checks.

**Settings → More → Share button names** is optional. It can help distinguish similar targets. Check [what gets shared](../SECURITY.md#active-window-controls) before turning it on.
