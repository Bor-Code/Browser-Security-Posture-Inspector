# Privacy Notes

Browser Security Posture Inspector is designed for local defensive review.

## Local Processing

Current analysis runs inside the browser extension. The extension does not send browsing data to an external server.

## Session Storage

Response header captures are stored in `chrome.storage.session` by tab id. They are used to combine response security header findings with active page DOM findings.

## Header Minimization

Header capture keeps only security-relevant headers used for review, such as Content Security Policy, Strict Transport Security, Referrer Policy, and related browser security headers.

Non-security headers such as cookies are not retained by the capture filter.

## Exports

JSON and Markdown exports are created locally by the browser. Users control whether they save or share exported reports.

## Limitations

Local processing does not prove that a page is secure. Reports are manual review artifacts, not vulnerability verdicts.
