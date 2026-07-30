# Browser Security Posture Inspector

A defensive Chrome extension that reviews observable security indicators on the active web page.

## Current Features

- HTTPS transport review
- Mixed-content detection
- Insecure form submission detection
- Password field transport review
- Unsandboxed cross-origin iframe detection
- Third-party script inventory
- Severity-based findings
- Severity summary in exported reports
- 0-100 posture score
- Posture score band labels
- JSON and Markdown report export
- Local processing with no external backend

The score is not a vulnerability verdict. It only prioritizes observable findings for manual review.

## Technology

- TypeScript
- Chrome Extension Manifest V3
- Vite
- Vitest

## Development

- Install dependencies: `npm install`
- Run tests: `npm test`
- Create build: `npm run build`
- Run fixtures: `npm run fixtures`

## Documentation

- [Architecture](docs/architecture.md)
- [Scoring Model](docs/scoring.md)
- [Extension Permissions](docs/permissions.md)
- [Manual Validation Checklist](docs/manual-validation.md)
- [Chrome Manual QA](docs/chrome-manual-qa.md)
- [Report Format](docs/report-format.md)
- [Finding Catalog](docs/finding-catalog.md)
- [Demo Script](docs/demo-script.md)
- [Demo Acceptance Criteria](docs/demo-acceptance-criteria.md)
- [Release Checklist](docs/release-checklist.md)
- [Pull Request Readiness](docs/pr-readiness.md)
- [Final Demo Validation](docs/final-demo-validation.md)
- [Manual Review Notes](docs/manual-review-notes.md)
- [Privacy Notes](docs/privacy.md)
- [Roadmap](docs/roadmap.md)
- [Report Schema Changelog](docs/report-schema-changelog.md)

## Current Status

The DOM scanner, scoring engine, popup interface, unit tests, and local fixtures are implemented.

Manual Chrome validation and response security-header analysis are planned for the next phase.

## Security Scope

This project is defensive. It does not exploit websites, bypass controls, or transmit collected browsing data.







## Sample Reports

- [Secure JSON report](samples/reports/secure-report.json)
- [Review Required JSON report](samples/reports/review-required-report.json)
- [Review Required Markdown report](samples/reports/review-required-report.md)


## Review Templates

- [Manual review notes template](templates/manual-review-notes.md)

## Security Policy

See [SECURITY.md](SECURITY.md) for defensive scope, reporting guidance, and data handling notes.

## Manual Validation Tracking

- [Manual Chrome Validation Results](docs/manual-chrome-validation-results.md)

## Internship Tracking

- [Internship Task Summary](docs/internship-task-summary.md)

## Final Review

- [Final Pull Request Summary](docs/final-pr-summary.md)

## Demo Runbook

- [Local Demo Runbook](docs/local-demo-runbook.md)

## Final Validation Result

- [Final Validation Result](docs/final-validation-result.md)

## Final Release Readiness

- [Final Release Readiness](docs/final-release-readiness.md)




