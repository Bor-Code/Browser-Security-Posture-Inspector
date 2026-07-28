# Architecture

## Current Flow

1. The user opens the extension popup.
2. The popup requests access to the active tab.
3. The defensive inspection function analyzes observable DOM indicators.
4. The page returns structured findings.
5. The scoring module calculates a posture score.
6. The popup safely renders the report.

## Components

- `public/manifest.json`: Manifest V3 configuration
- `src/popup.ts`: Page inspection and popup rendering
- `src/background.ts`: Main-frame response-header capture
- `src/header-auditor.ts`: Defensive header analysis rules
- `src/scoring.ts`: Reusable score calculation
- `src/scoring.test.ts`: Scoring unit tests
- `fixtures/`: Local defensive test pages

## Privacy

All current analysis is performed locally. Browsing data is not sent to an external server.



