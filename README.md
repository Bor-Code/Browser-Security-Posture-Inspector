<div align="center">

<img src="public/icons/icon128.png" width="96" alt="Browser Security Posture Inspector">

# Browser Security Posture Inspector

A defensive Chrome extension that reviews observable security indicators on the active web page.

![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tests](https://img.shields.io/badge/tests-55%20passing-22C55E)
![Privacy](https://img.shields.io/badge/processing-local--only-0EA5E9)

</div>

---

## Overview

Browser Security Posture Inspector is a defensive Chrome extension designed to support manual web security reviews.

It inspects observable DOM indicators and captured HTTP response headers, generates severity-based findings, calculates a posture score, and presents the results through a compact popup interface.

The extension performs all processing locally. It does not transmit browsing data to an external backend.

> The posture score is not a vulnerability verdict. It is a prioritization aid for manual security review.

## Preview

<p align="center">
  <img
    src="docs/screenshots/github-profile-live-scan.png"
    alt="Browser Security Posture Inspector scanning a GitHub profile"
    width="100%"
  >
</p>

## Features

### Active Page Inspection

- HTTPS transport review
- Mixed HTTP content detection
- Insecure form submission detection
- Password fields on insecure pages
- Unsandboxed cross-origin iframe detection
- Third-party script inventory

### Response Header Review

- Strict-Transport-Security
- Content-Security-Policy
- Unsafe CSP directive detection
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- Graceful handling when response headers are unavailable

### Review Workflow

- High, medium, low, and informational findings
- Deterministic posture score
- Review-priority labels
- Severity counters
- Severity-based filtering
- Priority-only findings mode
- Recommended manual review actions
- Recent scan history
- JSON report export
- Markdown report export
- Local demo scan mode
- Compact rectangular popup design
- Extension toolbar icon
- Developer GitHub profile link

## Interface

<table>
  <tr>
    <td width="50%" align="center">
      <img
        src="docs/screenshots/google-scan-overview.png"
        alt="Posture score and page scan overview"
      >
      <br>
      <strong>Posture Overview</strong>
    </td>
    <td width="50%" align="center">
      <img
        src="docs/screenshots/recommended-review-actions.png"
        alt="Recommended security review actions"
      >
      <br>
      <strong>Recommended Review Actions</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img
        src="docs/screenshots/security-findings.png"
        alt="Detailed security findings"
      >
      <br>
      <strong>Detailed Findings</strong>
    </td>
    <td width="50%" align="center">
      <img
        src="docs/screenshots/demo-history-and-footer.png"
        alt="Report export and recent scan history"
      >
      <br>
      <strong>Exports and Scan History</strong>
    </td>
  </tr>
</table>

## Posture Scoring

Every finding contains a non-negative penalty value.

```text
posture score = clamp(100 - sum(finding penalties), 0, 100)
```

The score is recalculated after DOM findings and response-header findings are merged.

Informational observations can remain visible without reducing the posture score.

See [docs/scoring.md](docs/scoring.md) for the complete scoring model.

## How It Works

```text
Active browser tab
        |
        +---- DOM inspection
        |
        +---- Response header capture
                    |
                    v
            Findings normalization
                    |
                    v
               Findings merge
                    |
                    v
            Posture score calculation
                    |
                    v
       Popup, filters, review actions,
        exports, and local history
```

## Technology

- TypeScript
- Chrome Extension Manifest V3
- Chrome Scripting API
- Chrome WebRequest API
- Chrome Storage API
- Vite
- Vitest
- HTML
- CSS

## Installation

### Requirements

- Node.js
- npm
- Google Chrome or another Chromium-based browser

### Clone the Repository

```bash
git clone https://github.com/Bor-Code/Browser-Security-Posture-Inspector.git
cd Browser-Security-Posture-Inspector
```

### Install Dependencies

```bash
npm install
```

### Run Tests

```bash
npm test
```

### Build the Extension

```bash
npm run build
```

The production extension is generated in the `dist` directory.

## Load the Extension in Chrome

1. Run `npm run build`.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the generated `dist` directory.
6. Pin the extension to the Chrome toolbar.
7. Open a normal HTTP or HTTPS page.
8. Select **Scan active page**.

After rebuilding the project, use the reload button on the extension card in `chrome://extensions`.

## Demo Mode

The **Demo scan** button creates a deterministic local report without depending on the currently active page.

Demo mode can be used for:

- Popup layout validation
- Posture score validation
- Finding filter validation
- Export testing
- Recent history testing
- Project demonstrations
- Screenshot preparation

See [docs/demo-mode.md](docs/demo-mode.md) for more information.

## Report Export

Reports can be exported in two formats:

### JSON

Designed for structured processing and automation.

### Markdown

Designed for human-readable security review notes.

Exported reports contain:

- Scanned URL
- Page title
- Scan timestamp
- Posture score
- Severity summary
- Finding titles
- Finding details
- Penalty values

Sample reports are available in [samples/reports](samples/reports).

## Privacy and Security Scope

All inspection and report generation happen locally inside the browser extension.

The extension does not:

- Send scan results to an external server
- Collect passwords or credentials
- Exploit detected conditions
- Bypass browser security controls
- Modify the inspected page
- Claim that a page is secure or vulnerable

See [SECURITY.md](SECURITY.md) and [docs/privacy.md](docs/privacy.md).

## Project Structure

```text
Browser-Security-Posture-Inspector/
|-- public/
|   |-- icons/
|   `-- manifest.json
|-- src/
|   |-- popup.ts
|   |-- scoring.ts
|   |-- header-auditor.ts
|   |-- header-capture.ts
|   |-- audit-merge.ts
|   |-- review-actions.ts
|   |-- recent-scans.ts
|   |-- demo-report.ts
|   `-- *.test.ts
|-- docs/
|   |-- screenshots/
|   |-- architecture.md
|   |-- scoring.md
|   |-- finding-catalog.md
|   |-- permissions.md
|   |-- privacy.md
|   `-- manual-validation.md
|-- fixtures/
|-- samples/
|-- templates/
|-- index.html
|-- package.json
`-- README.md
```

## Documentation

- [Architecture](docs/architecture.md)
- [Scoring Model](docs/scoring.md)
- [Finding Catalog](docs/finding-catalog.md)
- [Extension Permissions](docs/permissions.md)
- [Privacy Notes](docs/privacy.md)
- [Report Format](docs/report-format.md)
- [Manual Validation](docs/manual-validation.md)
- [Chrome Manual QA](docs/chrome-manual-qa.md)
- [Demo Mode](docs/demo-mode.md)
- [Release Readiness](docs/final-release-readiness.md)

## Validation

The final project state has been validated with:

- 16 passing Vitest files
- 55 passing unit tests
- Successful TypeScript compilation
- Successful Vite production build
- Manual active-page scan validation
- Manual demo scan validation
- Manual JSON export validation
- Manual Markdown export validation
- Manual recent-history validation
- Manual GitHub profile-link validation

## Author

<div align="center">

Developed by [**Bor-Code**](https://github.com/Bor-Code)

**Bor-Code Developing**

</div>