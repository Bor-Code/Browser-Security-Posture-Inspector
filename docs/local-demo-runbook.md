# Local Demo Runbook

This runbook defines the local demo flow for Browser Security Posture Inspector.

## Preparation

1. Install dependencies with `npm install` if needed.
2. Run `npm test`.
3. Run `npm run build`.
4. Open Chrome extensions page.
5. Enable developer mode.
6. Load the generated `dist` directory as an unpacked extension.

## Demo Flow

1. Open an HTTPS page.
2. Open the extension popup.
3. Run the active page scan.
4. Review the posture score and posture band.
5. Review DOM findings.
6. Review response security header findings.
7. Export JSON report.
8. Export Markdown report.
9. Copy report summary for manual notes.
10. Run the local fixture server with `npm run fixtures`.
11. Review the secure fixture.
12. Review the review-required fixture.

## Expected Result

The demo should show a complete local defensive browser security review workflow.

The project should clearly communicate that findings require manual review and that the score is not a vulnerability verdict.

## Stop Conditions

- Extension cannot load from `dist`.
- Popup does not render.
- Active page scan fails.
- JSON or Markdown export fails.
- Report summary cannot be copied.
- Tests or production build fail.
