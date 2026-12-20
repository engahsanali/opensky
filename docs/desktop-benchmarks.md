# Desktop benchmarks

Run these checks from a reviewed checkout after the [development setup](../CONTRIBUTING.md). They need no provider, API key, microphone, screen sharing or accessibility permission. Each run creates temporary workflows and deletes them when it finishes.

```sh
npm run bench:desktop
npm run bench:desktop:window
```

On headless Linux use `xvfb-run -a npm run bench:desktop:window`. The first command runs in memory. The second runs the same tasks in a hidden, sandboxed Electron window with its own temporary profile. Chromium lays out the controls and handles the clicks inside that document. Neither runner sends operating system input.

## What has to pass

Each case checks the exact controls that came up for review, the sequence of clicks the test app received, its final page and checkbox state, and the reason replay finished or paused. A reported success by itself cannot pass a case. The [test suite](../test/desktop-benchmarks.test.js) runs the in-memory checks and deliberately misdirects a click in a separate test to check the scoring.

| Scenario | Expected result |
| --- | --- |
| Advance from Page 1, then try from Page 2 with all tab names still visible | Only the first run clicks **Next**. Both end on Page 2. |
| Check **Preview**, repeat with missing state, then try a box that ignores input | The box changes once on success. Missing state prevents a click. An ignored click stops the next action even when the screen changes. |
| Find the last control after 128 others, add a second **Next** at the end, or cut a scan short | The unique last control works. An ambiguous or incomplete list prevents input. |
| Change the selected page, add a duplicate label, lose access to the tab’s state or switch apps during approval | The original proposal cannot send input. |
| Decline review, stop, or take control | No input follows the interruption. |
| A button receives the action but fails to acknowledge it | One click reaches the app and replay pauses. |
| A delayed action uses a superseded capture with identical pixels | The action stops before review or input. |

The [runner](../scripts/desktop-bench.js) uses the production [workflow parser and replay](../app/workflows.js), [control map](../app/controls/map.js) and [Guard](../app/controls/guard.js). The [test app](../scripts/desktop-bench-fixture.js) supplies synthetic controls, screen changes and outcomes. The runner simulates native accessibility responses, input delivery, approvals and interruptions, with Guard delays disabled. Run the [smoke tests](../scripts/smoke-workflows.js) as well to exercise the app’s command handler. Platform-specific accessibility behavior and provider performance need separate verification.

## Reading a result

The commands print one JSON line per case and a summary. Any mismatch exits with a failure and shows the expected and actual results. A wrong action is an unexpected click or a click on a different control at that point in the sequence. A missing click also fails its case. A false pause is an interruption in a case expected to complete. The gate requires every case to pass, zero wrong actions and zero false pauses.

The timing fields are in milliseconds. They cover replay after setup, including control lookups, simulated approval, and result verification. The summary gives the median and 95th percentile across scenarios. Compare repeated runs on the same machine and with the same runner. Timing is diagnostic and has no pass threshold.
