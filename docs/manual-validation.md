# Manual Validation Checklist

This checklist is for defensive local validation of the Chrome extension.

## Pre-checks

- Run `npm test`.
- Run `npm run build`.
- Confirm `dist/background.js` exists.
- Confirm `dist/manifest.json` includes the background service worker.

## Load Extension

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Select Load unpacked.
4. Choose the generated `dist` directory.

## Fixture Review

1. Run `npm run fixtures`.
2. Open `http://127.0.0.1:5173/secure.html`.
3. Open the extension popup and review the score and findings.
4. Open `http://127.0.0.1:5173/review-required.html`.
5. Open the extension popup and confirm the insecure form, password transport, iframe, and third-party script indicators are visible.

## Header Capture Review

- Open a normal HTTPS page.
- Open the extension popup after the page finishes loading.
- Confirm response header findings are included when security headers are missing or weak.
- Refresh the tab and open the popup again to confirm the header capture updates.
- Close the tab to clear tab-specific session header data.

## Export Review

- Generate the JSON report.
- Generate the Markdown report.
- Confirm exported report content matches the visible findings.
- Confirm page-controlled text is escaped in Markdown output.

## Expected Limitations

- The extension only reviews observable page indicators and captured response headers.
- The posture score is not a vulnerability verdict.
- Manual review is required before making security claims.
- Extension behavior can vary on Chrome internal pages and pages that restrict extension script execution.
