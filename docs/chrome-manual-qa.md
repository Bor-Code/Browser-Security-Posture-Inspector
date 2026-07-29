# Chrome Manual QA Checklist

Use this checklist after `npm run build` and before demo or pull request review.

## Load Extension

- Open `chrome://extensions`.
- Enable Developer mode.
- Click Load unpacked.
- Select the `dist` directory.
- Confirm the extension appears without load errors.
- Confirm the extension popup opens.

## Active Page Scan

- Open an HTTPS page.
- Open the extension popup.
- Run the active tab scan.
- Confirm the page title and URL are displayed.
- Confirm posture score is displayed.
- Confirm posture band is displayed.
- Confirm review summary is displayed.

## Export Review

- Export JSON report.
- Export Markdown report.
- Confirm filenames include hostname and timestamp.
- Confirm JSON report includes schema version, severity summary, posture band, and review summary.
- Confirm Markdown report includes finding summary and disclaimer.

## Security Scope Review

- Confirm no external backend is used.
- Confirm no exploit behavior is present.
- Confirm no website modification is performed.
- Confirm reports are described as manual review artifacts.
