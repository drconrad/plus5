# Privacy Policy — Plus5

**Plus5 does not collect, store, transmit, or share any data.**

## What Plus5 does

Plus5 modifies the start time displayed in Google Calendar's create-event modal by adding 5 minutes. This modification happens entirely within your browser tab using a content script.

## What Plus5 does not do

- **No network requests.** Plus5 makes zero HTTP requests, zero WebSocket connections, zero fetch calls. It has no server, no API, no endpoints.
- **No data collection.** Plus5 does not read, record, or extract any calendar data — event titles, attendees, descriptions, or anything else.
- **No storage.** Plus5 does not use `chrome.storage`, `localStorage`, `IndexedDB`, cookies, or any other persistence mechanism.
- **No permissions.** The manifest requests zero Chrome permissions. No `storage`, no `activeTab`, no `tabs`, no host permissions beyond the content script match pattern.
- **No background processing.** There is no background service worker. Plus5 only runs when you have a Google Calendar tab open.
- **No third-party code.** Plus5 has zero dependencies — no libraries, no CDNs, no external scripts.
- **No analytics or telemetry.** No Google Analytics, no Sentry, no Mixpanel, no tracking pixels, nothing.

## Permissions explained

Plus5's `manifest.json` contains **no `permissions` block at all**. The only access it has is via the content script match pattern `https://calendar.google.com/calendar/*`, which allows the content script to run on Google Calendar pages. This is the minimum possible access for a Calendar extension.

## Source code

The full source code is published alongside this privacy policy. The extension consists of two files of code (`manifest.json` and `contentScript.js`) totaling under 60 lines.

## Contact

If you have questions about this privacy policy, open an issue on the source repository.
