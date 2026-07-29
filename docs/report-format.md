# Report Format

The extension can export audit results as JSON and Markdown.

## JSON Report

JSON reports use schema version `1` and are intended for repeatable review, future automation, and evidence capture during manual security analysis.

Key fields:

- `schemaVersion`: Report schema version.
- `url`: Reviewed page URL.
- `title`: Reviewed page title.
- `score`: 0-100 posture score.
- `findingSummary`: Count of findings by severity.
- postureBand: Manual review priority band derived from the score.
- eviewSummary: Short human-readable summary derived from finding severity.
- `findings`: Detailed observable findings.
- `scannedAt`: ISO timestamp for the review.

## Markdown Report

Markdown reports are intended for human-readable notes, PR attachments, and manual review records.

## Security Scope

Reports are defensive review artifacts. They are not vulnerability verdicts and do not prove that a page is secure or insecure.

## Report File Names

Downloaded reports use a stable filename format:

`browser-security-posture-{hostname}-{timestamp}.json`

or

`browser-security-posture-{hostname}-{timestamp}.md`

The hostname is sanitized before it is used in the file name.



