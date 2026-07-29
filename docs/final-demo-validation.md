# Final Demo Validation Notes

These notes track the final demo readiness state for Browser Security Posture Inspector.

## Automated Validation

- `npm test`: required before pull request review.
- `npm run build`: required before pull request review.
- `npm run validate`: final local validation command.

## Current Demo Scope

- Active tab DOM security inspection
- Response security header review
- Combined posture score
- Posture band and review summary
- JSON report export
- Markdown report export
- Stable report filenames
- Sample report schema and fixtures
- Manual review notes template

## Manual Chrome Validation

Manual Chrome extension validation is pending. Use `docs/chrome-manual-qa.md` before final demo.

## Security Scope

The project is defensive and local-only. It does not exploit websites, bypass controls, modify page behavior, or transmit browsing data.

The posture score, posture band, and review summary are manual review priority indicators only.
