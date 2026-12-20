# Every step

What people do, what Opensky does and what happens when it goes wrong. Names like `mic` match the pictures in [SCREENS.md](SCREENS.md), and open directly in the prototype: `prototype.html#mic`.

Every screen must appear here. `npm run check` looks for it.

## Setup

```mermaid
flowchart LR
  welcome --> mic --> voice-try --> voice-heard --> ai --> access --> shortcut --> practice --> ready
  mic -. "Don’t Allow" .-> off-mic -. fixed .-> voice-try
  mic -. "Continue without voice" .-> ai
  ai -. "sign-in closed" .-> off-signin -.-> ai
  access -. "Not now" .-> off-access -.-> shortcut
  ready -. "something off" .-> off-ready
```

Windows has no `access` step. Linux has one system dialog there. Each step can be revisited with the back button, and closing the window keeps what’s done. Opening Opensky again returns to the same step.

### 1. Welcome

| Person | Opensky | Screen |
| --- | --- | --- |
| Opens Opensky for the first time | Plays three requests in the bar, so the idea lands without reading | `welcome`, `win-welcome` |
| Presses **Set up Opensky** | Goes to the microphone | |

Nothing is asked for, installed or sent on this screen.

### 2. Voice

| Person | Opensky | Screen |
| --- | --- | --- |
| Sees the microphone | The large microphone and the main button do the same thing | `mic`, `win-mic` |
| Presses it | macOS asks. Windows doesn’t, so listening starts at once | `mic-prompt` |
| Chooses **Allow** | Starts listening and asks for “Scroll down” | `voice-try` |
| Says it | Scrolls the list, says the speech never left the computer, shows **Continue** | `voice-heard` |

| If | Then | Screen |
| --- | --- | --- |
| They press **Don’t Allow** | macOS won’t ask twice. Opensky says so and opens the exact page | `off-mic`, `off-mic-settings` |
| They turn it on there | Opensky notices within a second and continues by itself | `voice-try` |
| They choose **Continue without voice** or **Type instead** | Setup carries on, and every later step says “type” instead of “say” | `ai` |
| They’re on Linux | Opensky says voice needs a guide for now, and offers typing | `linux-voice` |
| Nothing is heard for 8 seconds | The sentence under the heading suggests checking the right microphone is selected. **Skip** stays | `voice-try` |

### 3. Choose your AI

Four ways in. All of them end with a model already chosen. People can press back and pick another at any time without losing the first one.

| Person | Opensky | Screen |
| --- | --- | --- |
| Arrives | One large choice and three smaller ones | `ai`, `win-ai` |

**ChatGPT**

| Person | Opensky | Screen |
| --- | --- | --- |
| Chooses it | Installs OpenAI’s connector, then opens the browser | `chatgpt` |
| Approves in the browser | Comes back to the front, picks the best model on their plan | `chatgpt-done` |
| Closes the browser tab or presses Cancel | Says nothing changed. **Try again** or **Choose another way** | `off-signin` |

**On this computer**

| Person | Opensky | Screen |
| --- | --- | --- |
| Chooses it | Checks memory and storage before offering anything | `local` |
| Presses **Download** | Shows real progress, **Cancel** and **Continue while it downloads**. Cancel also works during verification | `local-getting` |
| Presses **Cancel** | Keeps the downloaded bytes for **Resume**. Only finished, verified files reduce the space required | `local-stopped` |
| Loses the connection | Keeps what’s there. **Resume** | `local-stopped` |
| Has too little storage | Says how much to free. **Check again** | `local-space` |

**API key**

| Person | Opensky | Screen |
| --- | --- | --- |
| Chooses it | Names the services it works with, and says where the key is kept | `key` |
| Pastes a Google key | Recognizes it, selects Gemini 4 Live and says the voice goes to Google | `key-google` |
| Pastes another key | Recognizes it and selects the default for that service | `key-openrouter` |
| Pastes a key that could be from two services | Asks which one. One click | `key-which` |
| Pastes something else | Lists the services again | `key-unknown` |
| Presses **Continue** | Encrypts the key, makes one small request to prove it works, then continues | `access` |

If the computer can’t encrypt, Opensky doesn’t save the key. It says it will ask again next time.

**Your own server**

| Person | Opensky | Screen |
| --- | --- | --- |
| Chooses it | Asks for an address, and a key if there is one | `server` |
| Presses **Connect** | Lists the models, sends each likely one a small test picture, and grays out those that can’t see | `server-done` |
| Has a model that isn’t listed, or none that can see | Offers a field for its name and tests that one | `server-done`, `server-name` |
| Changes the address, key or name after a test starts | Forgets that test. **Connect** tests what’s typed now | `server` |
| Names a model that answers with nothing, an error or half a reply | Says it didn’t give a usable answer, and keeps the AI they had | `server-name` |
| Uses an address without encryption | Allowed for home networks, with an amber note. Refused for addresses on the internet | `server-done` |
| Gets no answer | Lists what to check. **Try again** | `server-none` |

### 4. Let it help on screen

macOS and Linux only.

| Person | Opensky | Screen |
| --- | --- | --- |
| Arrives | Two rows. The whole row opens the right page | `access` |
| Presses either row or the main button | Opens System Settings with a tile floating below it | `access-drag` |
| Drags the tile into the list | Notices, moves to the second list, then returns to setup | `access-done` |
| Is on Linux | One “Share your screen” dialog covers both | `linux-share` |
| Presses **Not now** | Says what won’t work. **Continue for now** | `off-access` |

macOS may need Opensky to restart after seeing the screen is allowed. Opensky restarts itself and comes back to this step.

### 5. Shortcut

| Person | Opensky | Screen |
| --- | --- | --- |
| Presses both keys | The keys move, and the bar drops in where it will always be | `shortcut`, `shortcut-done`, `win-shortcut` |
| Can’t, because another app has them | Offers another shortcut, already checked to be free | `settings-shortcut-taken` |

### 6. Practice

Three short tasks on the person’s own desktop, so they finish with something done.

| Task | What it teaches | Screens |
| --- | --- | --- |
| “Turn on dark mode” | It can do things for you | `practice-1`, `practice-1-done`, `win-practice` |
| “How do I make text bigger?” | It can show you instead | `practice-2` |
| “Put my screenshots in a folder” | It checks with you first | `practice-3`, `practice-3-done` |

Each task can be skipped. The bar announces the practice instructions. Tab moves from the last button in the bar to the practice heading, then Back, Skip and the command field again. Shift+Tab from the command field goes straight to Skip. After a task, Continue takes the place of Skip.

If there are no screenshots on the desktop, task 3 makes a folder called “Practice” and asks before removing it. If a permission is off, the task stops to offer it, then carries on from the same place: `off-task`.

### 7. Ready

| Person | Opensky | Screen |
| --- | --- | --- |
| Arrives | Daylight. Lists what’s on, and offers to open at login | `ready` |
| Skipped something | Shows it in amber with **Turn on**. The main button still works | `off-ready` |

## Every day

```mermaid
stateDiagram-v2
  [*] --> Idle
  [*] --> Listening: opened with the shortcut, tray or Dock
  Idle --> Listening: microphone
  Idle --> Working: type and press Return
  Listening --> Working: you stop talking
  Listening --> Idle: nothing heard
  Working --> Asking: the next action could cost something
  Asking --> Working: Allow
  Asking --> Idle: no, or 24 seconds
  Working --> Paused: open the bar or use an input the task needs
  Paused --> Working: Carry on
  Working --> Reply
  Working --> Done
  Reply --> Listening: follow-up
  Done --> Idle: 2 seconds
```

Stop works from every state and goes straight to Idle.

### The bar

| State | Starts when | Ends when | Screen |
| --- | --- | --- | --- |
| Idle | It opens and listening is off, or Stop was pressed | The shortcut or Escape hides it | `bar` |
| Typing | Someone points at it or types | They press Return or Escape | `bar-typing` |
| Listening | The bar opens, or the microphone is pressed. Never in the tray or at login | They stop talking for a moment, or start typing | `bar-listening` |
| Didn’t catch that | Nothing useful was heard | They press the microphone or type | `bar-missed` |
| Working | There’s something to do | It finishes, asks or is stopped | `bar-working`, `bar-pointer` |
| Paused | The person opens the bar or uses an input the task needs. On Mac and Windows a voice request can keep reading, pointing or pressing a verified button while they type elsewhere | **Carry on** or Stop, or they type or open the bar again | `bar-paused` |
| Recording | They asked to record | Time’s up or Stop | `bar-recording` |
| Done | It worked and there’s nothing to say | After 2 seconds | `bar-done` |
| Reply | There’s an answer | They ask again or hide it | `bar-reply`, `bar-long` |

### Asking first

| Action | Asks by default | What the question shows | Screen |
| --- | --- | --- | --- |
| Open, scroll, find, read, point | No | | |
| Click and type along the way | No | | |
| Move or rename files | Yes | How many, and where they go | `practice-3` |
| Delete anything | Yes, and not by voice | What, and whether it can be undone | `ask-delete` |
| Send, post or share | Yes | To whom, and the exact words | `ask-send`, `ask-click` |
| Pay, order or book | Yes, and not by voice | The amount first, then who and from what | `ask-pay` |
| Record the screen | Yes | How long, and that there’s no sound | `ask-record` |
| Type words for someone else to read | Yes, or always with “Every click and keystroke” | The exact words and where | `ask-type` |
| Replace a named field or click a control in the separate browser | Always, by hand | Site and field with the replacement text, or site and control with a local preview. Cancel keeps the page unchanged. A changed target returns to the bar. | `ask-type`, `ask-click`, `bar-reply` |

| Answer | Then | Screen |
| --- | --- | --- |
| **Allow**, by click, keyboard or voice | Does it, then checks that it worked | `bar-working` |
| The other button | Stops, keeps the work and offers it again | `ask-cancelled` |
| Nothing for 24 seconds | Cancels, says nothing was sent | `ask-timeout` |
| Moving the mouse somewhere else | Nothing. The question stays until it’s answered or times out | |

“Allow” counts only when it’s the whole sentence and it was said after the question appeared. Paying and deleting need a click or a key, because a video playing on the computer could say it too. Saying the other button always works.

### Marks on the screen

| Mark | Used for | Screen |
| --- | --- | --- |
| Pointer with a label | One button or place | `mark-label` |
| Box | An area, several rows | `mark-box` |
| Underline | A word or number | `mark-line` |
| Numbers | Choosing by voice: “Click 7” | `mark-numbers` |

Marks disappear when the window under them moves, when the next request starts or on Stop. They never take clicks.

### Menus

| Where | Opens with | Screen |
| --- | --- | --- |
| Mac menu bar | Click | `menu-mac` |
| Mac Dock | Right-click. Drawn by macOS | `menu-dock` |
| Windows tray | Right-click. A click opens the bar | `menu-tray` |
| Windows taskbar | Right-click | `menu-taskbar` |

The menu shows only what works now. While Opensky is busy, **Stop** is first: `menu-working`. If something is off, the fix is first: `menu-mic-off`.

## Settings

```mermaid
flowchart LR
  settings --> settings-ai --> settings-switch
  settings --> settings-voice --> settings-language
  settings --> settings-ask
  settings --> settings-access
  settings --> settings-shortcut --> settings-shortcut-record
  settings --> settings-more --> settings-commands
  settings-more --> settings-instructions
  settings-more --> settings-updates
```

Settings opens inside the bar, one page at a time. The × on every page closes it, and so does a click anywhere else. Changes apply at once, so there’s no Save, except for instructions.

| Page | Contains | Screen |
| --- | --- | --- |
| Settings | Eight rows, each with its current value | `settings`, `win-settings` |
| Your AI | The account, the model, speed on ChatGPT plans, live conversation where it exists | `settings-ai`, `settings-ai-google` |
| Switch AI | Offers the four setup options. If an OpenRouter environment key is available, choosing its row checks the key before switching. The old AI stays connected until the new one works | `settings-switch` |
| Voice | On or off, language, listen when opened. With ChatGPT, whether speech becomes text on this computer. With any other AI, one line says who hears you | `settings-voice`, `settings-voice-chatgpt`, `settings-voice-google` |
| Language | Automatic, recent ones, search | `settings-language` |
| Ask before | Only when it matters, every click and keystroke, never | `settings-ask`, `settings-ask-never` |
| Access | Each permission, and one test for all of them | `settings-access` |
| Shortcut | The keys. Press new ones to change them | `settings-shortcut`, `settings-shortcut-record`, `settings-shortcut-taken` |
| More | Phrases, instructions, slower mouse, updates, setup. Mac and Windows offer a screen choice when multiple displays are connected. Switching screens ends the session. Linux also offers mouse sensitivity | `settings-more` |
| What you can say | Commands that skip the AI | `settings-commands` |
| Instructions | Text sent with every request | `settings-instructions` |
| Updates | Version and last check | `settings-updates` |

## When something is off

Each of these says what happened, what still works and the next step. None of them uses an error code.

| What happened | Way back | Screen |
| --- | --- | --- |
| The microphone was turned off later | **Turn on** opens the page. Typing works | `off-mic-later` |
| No internet | Quick commands work. **Try again** | `off-offline` |
| The service refused the key | **Paste a new key** | `off-key` |
| The plan’s limit was reached | **Use another AI** | `off-limit` |
| ChatGPT signed them out | **Sign in** | `off-signed-out` |
| Their server stopped answering | **Try again** or **Use another AI** | `off-server` |
| Opensky couldn’t confirm a click | Stops to avoid a second click. **Look again** | `off-unsure` |
| Windows protects the window | They do one step, then **Carry on** | `off-protected` |

After any of these, the original request is kept, so nobody has to say it again.

## Updates

| Step | Opensky | Screen |
| --- | --- | --- |
| They open the bar after updating, and the earlier version had saved **Every click and keystroke** | Says once that it now asks only when it matters. **Change** opens Ask before | `update-asks-less` |
| They open the bar after setup, or after updating from an earlier version | Says that it gets new versions from GitHub once a day, before the first check. **Keep on** or **Turn off**. Not answered: it stays on | `update-daily` |
| There’s a new version | Downloads it quietly. Shown only if they asked to check | `update-getting` |
| It’s ready | Says so the next time the bar has nothing else to show. **Restart** or **Later**. Never restarts by itself | `update-ready` |
| They choose Later, or say nothing | Installs it when Opensky quits. The menu says **Restart to update** | |
| This copy can’t replace itself | Says there’s a new version. **View release** or **Later** | `update-manual` |
| The daily check or download fails | Says nothing and tries again the next day, or the next time Opensky starts | |
