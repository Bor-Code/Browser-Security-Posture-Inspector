# Release Checklist

This checklist is used before opening a pull request or preparing a demo.

## Code Checks

- Run `npm test`.
- Run 
pm run build.
- Run 
pm run validate before final PR review.
- Confirm the build creates `dist/background.js`.
- Confirm test files are excluded from the production TypeScript build.
- Confirm manifest permission tests pass.
- Confirm no unexpected files are staged.

## Documentation Checks

- README links should resolve.
- Report format documentation should match sample reports.
- Finding catalog should match implemented rules.
- Manual validation checklist should describe Chrome extension loading.
- Demo script should explain the security scope clearly.

## Security Checks

- No exploit instructions are included.
- No bypass or stealth guidance is included.
- No browsing data is transmitted externally.
- Captured headers are filtered to security-relevant headers.
- Score wording stays clear that it is not a vulnerability verdict.

## Git Checks

- Work is on a feature branch.
- Conventional commit messages are used.
- Main is not pushed directly.
- Push happens only when explicitly requested.
- Pull request is opened only when explicitly requested.



