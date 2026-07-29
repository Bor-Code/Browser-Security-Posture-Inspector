# Security Policy

Browser Security Posture Inspector is a defensive browser security review tool.

## Supported Scope

The project reviews observable indicators from:

- the active page DOM
- main-frame response security headers
- locally generated reports
- local manual review notes

## Out of Scope

The project does not provide:

- exploit instructions
- bypass instructions
- stealth guidance
- credential collection
- offensive automation
- website modification
- external data transmission

## Reporting Security Issues

If a project issue affects user privacy, extension permissions, report integrity, or local data handling, document:

- affected file or feature
- expected behavior
- observed behavior
- reproduction steps using local fixtures when possible
- proposed defensive fix

Do not include exploit payloads or abuse instructions in reports.

## Data Handling

The extension processes findings locally. Response header capture is filtered to security-relevant headers and stored in Chrome session storage by tab id.

The project does not include an external backend.
