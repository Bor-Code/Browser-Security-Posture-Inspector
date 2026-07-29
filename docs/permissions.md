# Extension Permissions

This extension uses a small set of Chrome permissions to inspect observable page security indicators.

## Permissions

| Permission | Purpose |
| --- | --- |
| `activeTab` | Allows the popup to inspect the currently active tab after the user opens the extension. |
| `scripting` | Runs the defensive DOM inspection function on the active page. |
| `webRequest` | Captures main-frame response headers for security header review. |
| `storage` | Stores temporary response header capture data in `chrome.storage.session`. |

## Host Permissions

`http://*/*` and `https://*/*` are required so the extension can review response headers for normal web pages.

## Data Handling

- Analysis runs locally in the browser.
- Captured headers are filtered to security-relevant headers only.
- Header capture keeps at most 20 security-relevant headers per tab.
- Non-security headers such as cookies and server metadata are not retained by the capture filter.
- Header captures are stored in session storage by tab id.
- Tab-specific captures are removed when the tab is closed.
- The extension does not send browsing data to an external server.

## Security Scope

The extension does not exploit websites, bypass controls, or modify page behavior. Findings are indicators for manual review, not vulnerability verdicts.


## Manifest Permission Regression Test

The repository includes a manifest test that checks the expected Manifest V3 permissions, host permissions, background service worker, and popup entrypoint. This helps catch accidental permission expansion during future changes.
