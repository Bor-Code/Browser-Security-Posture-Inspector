# Demo Script

This script describes a short local demonstration flow for Browser Security Posture Inspector.

## Goal

Show that the extension can review observable browser security indicators, combine DOM and response header findings, calculate a posture score, and export reports.

## Preparation

1. Run `npm install`.
2. Run `npm test`.
3. Run `npm run build`.
4. Confirm `dist/background.js` exists.
5. Open `chrome://extensions`.
6. Enable Developer mode.
7. Load the generated `dist` directory as an unpacked extension.

## Demo Flow

1. Open a normal HTTPS page.
2. Open the extension popup.
3. Run the active tab scan.
4. Point out the posture score, score band, review summary, and finding list.
5. Export the JSON report.
6. Export the Markdown report.
7. Copy the summary for manual review notes.
7. Open the local fixture server with `npm run fixtures`.
8. Review the secure fixture.
9. Review the review-required fixture.
10. Compare the visible findings with the sample reports under `samples/reports`.

## Talking Points

- The extension is defensive and local-only.
- It does not exploit websites or bypass controls.
- It does not send browsing data to an external server.
- The score is not a vulnerability verdict.
- The score is a manual review priority signal.
- Response header capture stores only security-relevant headers in session storage.
- Header captures are rejected if they are stale, future-dated, or from another page.

## Expected Result

The demo should show a complete local review workflow:

- observable DOM indicators
- response security header indicators
- combined posture score
- severity summary
- JSON report export
- Markdown report export
- documented report schema


