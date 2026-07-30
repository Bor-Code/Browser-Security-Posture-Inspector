# Manual Validation

## Chrome Extension Validation

| Check | Result |
| --- | --- |
| Load unpacked extension from `dist` | Passed |
| Open popup from Chrome toolbar | Passed |
| Scan `https://example.com` | Passed |
| Scan `https://github.com` | Passed |
| Render posture score donut | Passed |
| Render severity overview cards | Passed |
| Use finding severity filters | Passed |
| Render scan metadata panel | Passed |
| Render recommended review actions | Pending |
| Use priority findings filter | Pending |
| Show empty filter result state | Pending |
| Run local demo scan mode | Pending |
| Save recent scan history locally | Passed |
| Clear recent scan history | Passed |
| Export JSON report | Passed |
| Export Markdown report | Passed |

## Notes

Manual validation was performed with the unpacked Chrome extension build from the generated `dist` directory.

The extension remained defensive and local-only during validation.



