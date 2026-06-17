# Plus5

A Chrome extension that shifts new Google Calendar event start-times by +5 minutes.

Back-to-back meetings with no buffer? Plus5 automatically nudges every new event's start time forward by 5 minutes when the create-event modal opens. Duration shrinks by 5 minutes; end time stays put.

## Privacy

Plus5 runs entirely in your browser. It requests **zero permissions** — no storage, no network, no access to anything outside `calendar.google.com`. There is no background service worker, no popup, no telemetry, no analytics, and no data collection of any kind.

The full source is published here so you can audit it yourself. The extension is two files of code: `manifest.json` and `contentScript.js`.

See [PRIVACY.md](PRIVACY.md) for the full privacy statement.

## Install

**Chrome Web Store (recommended):**
Install from the unlisted Web Store link (shared directly — not publicly listed).

**Load unpacked (for development):**
1. Clone this repo
2. Open `chrome://extensions`
3. Enable Developer mode
4. Click "Load unpacked" → select the `src/` folder

## How it works

1. A `MutationObserver` watches for the create-event modal to appear
2. When it opens, the extension reads the start time from the `data-ical` attribute
3. It adds 5 minutes and writes the new value back
4. It triggers Google Calendar's reactive layer to repaint the UI

The end time is never modified. All-day events and event edits are unaffected (they use different UI flows that don't trigger the observer).

## What it doesn't do

- No configurable offset — it's always +5
- No settings UI or popup
- No background service worker
- No network requests
- No data collection or telemetry
- No modification of existing events

## Tests

```bash
node test/run_tests.mjs
```

Tests cover the time arithmetic, including the minute-to-hour rollover edge case (e.g., 10:55 + 5 = 11:00, not 10:60).

## License

[MIT](LICENSE)
