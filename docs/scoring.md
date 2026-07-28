# Scoring Model

The extension produces a posture score between 0 and 100.

A higher score means fewer observable findings were detected. The score is not a vulnerability verdict.

## Current Rules

| Finding | Severity | Penalty |
| --- | --- | ---: |
| Page does not use HTTPS | High | 35 |
| Mixed HTTP content on an HTTPS page | High | 25 |
| Form submits over HTTP | High | 25 |
| Password field on an insecure page | High | 20 |
| Unsandboxed cross-origin iframe | Medium | 15 |
| Third-party scripts | Informational | 0 |
| Content Security Policy missing | Medium | 15 |
| HSTS missing on HTTPS | Medium | 10 |
| MIME sniffing protection missing | Low | 5 |
| Referrer Policy missing | Low | 5 |
| Permissions Policy missing | Informational | 0 |
| Frame embedding protection missing | Medium | 10 |

## Calculation

1. Negative penalties are treated as zero.
2. Finding penalties are added together.
3. The total penalty is subtracted from 100.
4. The result is clamped between 0 and 100.

## Limitations

The current score only uses indicators observable from the active page DOM. Response security headers will be analyzed in a later phase.


## Report Summary

Exported reports include severity counts so reviewers can quickly see how many high, medium, low, and informational findings were observed.

## Posture Bands

| Score Range | Band | Meaning |
| --- | --- | --- |
| 85-100 | Good | Few observable findings were detected. |
| 70-84 | Review | Some observable findings should be reviewed. |
| 50-69 | Attention | Multiple observable findings should be prioritized. |
| 0-49 | Critical Review | High-priority manual review is recommended. |

Bands are review labels only. They are not vulnerability verdicts.
