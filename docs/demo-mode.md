# Demo Mode

Demo mode renders a local sample audit report inside the popup.

## Purpose

- Validate the popup UI without relying on a live website.
- Demonstrate score, findings, filters, review actions, recent history, and exports with predictable data.
- Keep the demo local-only and defensive.

## Behavior

- Demo mode does not inspect the active page.
- Demo mode does not send browsing data to an external service.
- Demo mode creates a sample report with high, medium, low, and informational findings.
- The generated report can be exported like a normal scan report.

## Security Scope

Demo mode is only a controlled UI validation path. It is not a vulnerability verdict and does not perform live testing.
