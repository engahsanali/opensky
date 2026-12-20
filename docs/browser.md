[← Opensky](../README.md) · [Local commands](commands.md)

# Use a website in a separate window

Type `open browser https://example.org/` in the bar to open a fresh Chromium window. Check the address in its title before continuing. The window has its own temporary storage and starts signed out of your usual browser accounts. The shorter command `open browser` still launches your default browser.

Use the final HTTPS address of a site you trust. Only one Opensky browser window can be open. Type `close browser` or close the window before opening another site.

## Work with a control by name

For example, on a page with a search field labeled **Search** and a button named **Find**, type one command at a time.

```text
browser type Search = ferry tickets
browser click Find
```

1. Bring the control fully into view. The window can be behind another app. Keep it open and unminimized.
2. Check the site, control name and proposed action in the review. A click includes a small picture around the target. Typing shows the words you entered. It replaces the entire field without pressing Enter. A site can use or send the words immediately.
3. Approve only if the action looks right. Check the result on the page before continuing. A site can ignore a scripted action or run its own code in response.

The name must match a single available control. Capitalization and extra spaces don't matter. Try the accessible name, field label or placeholder. Buttons, same-site links, radio buttons and checkboxes can be clicked. Typing works in ordinary text and search fields and text areas. Opensky skips password fields and other sensitive controls it recognizes. **Keep passwords, access codes, payment details and private links out of these commands.**

If the page changes, the target becomes covered, or you interact with the page during review, the action can stop. Check the page before making a new request. Opensky never retries a click or text entry on its own. Stop cancels a pending action. It cannot undo an action the page has received.

## Privacy and limits

These typed commands run locally. They don't send the review picture or command to a model. Screen sharing can still show the browser to anyone viewing your screen. Stop sharing first if the page is private.

The website receives the address you open and can see any information you enter. Closing the window discards its temporary session. It cannot remove information the website already received.

Opensky limits requests and navigation to the original HTTPS host and port. Cross-site redirects, resources from other hosts, embedded frames, workers, downloads, pop-ups and site permission requests are blocked. Pages that depend on them, require a sign-in or expect physical keyboard or mouse events may not work. Use your regular browser for those sites.

## Test without visiting a website

Run `node --test test/browser.test.js` for the boundary tests. Run `npm run smoke:browser` for a Chromium test with a synthetic page served in memory. On headless Linux, use `xvfb-run -a npm run smoke:browser`. The smoke test exercises approval, cancellation, target changes, typing, navigation and session cleanup without driving the desktop or contacting a model.
