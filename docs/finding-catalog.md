# Finding Catalog

This catalog describes the current observable findings reported by Browser Security Posture Inspector.

The findings are defensive review indicators. They are not vulnerability verdicts.

## Transport Findings

| Finding | Severity | Why it matters |
| --- | --- | --- |
| Page does not use HTTPS | High | Page traffic may be exposed or modified in transit. |
| Mixed HTTP content on an HTTPS page | High | HTTPS pages can lose protection when loading insecure HTTP resources. |
| Form submits over HTTP | High | Form data may be transmitted without transport protection. |
| Password field on an insecure page | High | Credential entry on insecure transport requires immediate manual review. |

## Frame Findings

| Finding | Severity | Why it matters |
| --- | --- | --- |
| Unsandboxed cross-origin iframe | Medium | Cross-origin embedded content without sandboxing can increase review risk. |

## Script Findings

| Finding | Severity | Why it matters |
| --- | --- | --- |
| Third-party scripts | Info | Third-party script inventory helps reviewers understand external code dependencies. |

## Response Header Findings

| Finding | Severity | Why it matters |
| --- | --- | --- |
| Strict-Transport-Security missing | High | HTTPS sites may not enforce future HTTPS-only access. |
| Content Security Policy missing | Medium | Missing CSP can reduce protection against content injection risks. |
| Content Security Policy allows unsafe execution | Medium | Unsafe CSP directives require manual review. |
| X-Frame-Options missing | Medium | Missing frame protection can increase clickjacking review risk. |
| X-Content-Type-Options missing | Medium | Missing content type protection can increase MIME sniffing risk. |
| Referrer-Policy missing | Low | Missing referrer policy can leak unnecessary navigation context. |

## Review Notes

Findings should be interpreted together. A single informational finding may be acceptable, while multiple high and medium findings should be prioritized for manual review.
