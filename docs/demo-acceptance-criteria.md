# Demo Acceptance Criteria

Use this checklist to decide whether the project is ready for a short demo or pull request review.

## Build and Test

- `npm test` passes.
- `npm run build` passes.
- `dist/background.js` is generated.
- Production TypeScript build excludes test files.

## Extension Behavior

- The popup can scan the active tab.
- DOM findings are displayed.
- Response header findings are displayed when available.
- DOM and header findings are combined into one score.
- Empty findings are represented with an informational finding.
- JSON report export works.
- Markdown report export works.
- Report filenames include hostname and timestamp.
- Copy summary works for manual review notes.

## Report Quality

- JSON report includes schema version.
- JSON report includes severity summary.
- JSON report includes posture band.
- JSON report includes review summary.
- Markdown report includes finding summary.
- Markdown report includes manual review disclaimer.
- Sample reports are internally consistent.

## Documentation Quality

- README links are available.
- Finding catalog explains current rules.
- Report format explains JSON and Markdown outputs.
- Manual validation checklist explains local Chrome loading.
- Security policy explains defensive scope.
- Privacy notes explain local data handling.

## Security Scope

- No exploit instructions are included.
- No bypass guidance is included.
- No external data transmission is introduced.
- The posture score is described as a review priority indicator only.

