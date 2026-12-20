# Opensky roadmap

**First, make everyday commands dependable.** You should be able to install Opensky, open an app, scroll a page, type in the intended window and stop the moment you take over. A missed command is frustrating. A command that reaches the wrong window can do harm. We fix that risk first.

Until 31 December 2026, we’re focusing on fixing bugs instead of adding new features. [Here’s why, and how you can help](ANNOUNCEMENT.md).

The [latest release](https://github.com/saadkamal/opensky/releases/latest) tells you what you can download. A change merged into `main` can still be waiting for a release. Follow [#144](https://github.com/saadkamal/opensky/issues/144) for progress and to discuss priorities.

## Now · 0.9.7 and reliability

[Opensky 0.9.7](https://github.com/saadkamal/opensky/releases/tag/v0.9.7) can check which tab is selected before a saved workflow clicks **Next**. A model needs a fresh screen before a second click and can request a close-up of small controls on supported connections. You can also [work in a separate browser window](docs/browser.md). Our [desktop checks](docs/desktop-benchmarks.md) now score what the test app received and where it finished.

[Opensky 0.9.6](https://github.com/saadkamal/opensky/releases/tag/v0.9.6) checks for duplicate control names beyond the first group of buttons. Where an app reports a checkbox or tab’s state, Opensky checks the result of a click before continuing. It also checks which app came forward after a supported Mac or Windows launch.

[Opensky 0.9.5](https://github.com/saadkamal/opensky/releases/tag/v0.9.5) gives you more time to finish speaking and keeps Stop within reach while Opensky turns speech into text. You can skip practice with the keyboard and cancel or resume a local model download.

[Opensky 0.9.4](https://github.com/saadkamal/opensky/releases/tag/v0.9.4) restores the Mac Dock icon and lets you choose a display on Mac and Windows. You can keep typing in one app while Opensky checks a visible button in another. This release also fixes interruptions, setup and update checks.

[Opensky 0.9.3](https://github.com/saadkamal/opensky/releases/tag/v0.9.3) repairs ChatGPT setup, catches refused keys, and fixes missed shortcuts and stuck update checks. It also addresses false pauses on Windows and the sharing check on GNOME.

[Opensky 0.9.2](https://github.com/saadkamal/opensky/releases/tag/v0.9.2) pauses by mistake far less often, mostly on Windows, and keeps typing out of the wrong window.

[Opensky 0.9.1](https://github.com/saadkamal/opensky/releases/tag/v0.9.1) has its own pointer on Mac and Windows, so you can keep using your mouse. It asks less often and keeps itself up to date.

[Opensky 0.9.0](https://github.com/saadkamal/opensky/releases/tag/v0.9.0) has a new look and a new setup on macOS, Windows and Linux. On Mac and Windows you can speak right after installing it, and you can keep the AI on your own computer. Opensky walks you through each permission and asks for approval when a mistake would cost something. See [every screen](design/SCREENS.md), [each step](design/FLOWS.md) and [the rules behind them](DESIGN.md).

We still need a Windows 11 result with Smart App Control enabled. The issues below track what we’re checking next.

| Priority | What a good result looks like |
| --- | --- |
| Windows launch [#110](https://github.com/saadkamal/opensky/issues/110) · [#157](https://github.com/saadkamal/opensky/issues/157) | Both Setup and the ZIP launch on Windows 11 with Smart App Control on. Keep protection enabled. Report the build and which package you tried. |
| Input and interruption [#79](https://github.com/saadkamal/opensky/issues/79) · [#106](https://github.com/saadkamal/opensky/issues/106) · [#175](https://github.com/saadkamal/opensky/issues/175) | Compare approving by mouse with the keyboard shortcut. Each should allow just one action. A change of target or user takeover cancels input. Try a blank document with sample text and tell us your display scale and input method. |
| Capture and Stop [#134](https://github.com/saadkamal/opensky/issues/134) | A failed capture releases its stream. A fresh request can recover, and Stop ends sharing even if a request is still opening. A simulated failure test is particularly useful. |
| Local voice [#161](https://github.com/saadkamal/opensky/issues/161) | On a sample page, compare typed and spoken `scroll down`. Tell us whether Whisper was ready, the last status shown and whether Stop ended listening. |

## Next · Close the gaps

- **App launching.** Confirm that [opening Chrome](https://github.com/saadkamal/opensky/issues/28) works on both system and per-user Windows installs with Chrome off PATH. Check the missing-app message too.
- **Linux.** Verify that sharing ends on Stop on [GNOME Wayland](https://github.com/saadkamal/opensky/issues/55). Check the [four experimental commands](docs/linux.md#niri-and-sway) on one display on [niri or Sway](https://github.com/saadkamal/opensky/issues/85).
- **Regression tests.** In [#149](https://github.com/saadkamal/opensky/issues/149), show that replaying a workflow after a manual page change cannot click Next twice. In [#45](https://github.com/saadkamal/opensky/issues/45), start with a simulated desktop that changes focus during approval.

## In progress · A simpler Opensky

- **Linux.** Include speech in the download, as on Mac and Windows. Today it needs [Whisper set up separately](docs/local.md#add-voice-with-whisper).
- **What’s left of the new design.** [What’s built so far](DESIGN.md#whats-built) lists the parts still to come.

## Later · Larger changes

We’ll revisit new providers, wider platform support and longer automation plans once the affected commands have repeatable tests and someone can maintain them. Proposals that expand access need a clear consent model, a way to stop safely and a failure test. A timer expiring is never consent.

## How to help this week

Native speakers can [review a translated guide](https://github.com/saadkamal/opensky/discussions/176). Even one clearer sentence about permissions or how to stop sharing helps.

Pick one case above. A single result, including a success, helps. Reply on the linked issue with the download version or source commit, OS, steps and outcome. Use sample data. [Report vulnerabilities privately](SECURITY.md). If you want to write a fix, [check for work in progress](CONTRIBUTING.md) first.

The [maintainer](GOVERNANCE.md) updates this page when priorities change. In [#144](https://github.com/saadkamal/opensky/issues/144) we’ll distinguish **released**, **merged on main** and **needs testing**, credit contributors and name the next test. Release dates depend on verification.
