import { selectSecurityHeaders } from "./header-capture";

function buildStorageKey(tabId: number): string {
  return `response-headers:${tabId}`;
}

chrome.webRequest.onHeadersReceived.addListener(
  (details) => {
    if (details.tabId < 0) {
      return;
    }

    const response = {
      url: details.url,
      headers: selectSecurityHeaders(
        details.responseHeaders ?? []
      ),
      capturedAt: new Date().toISOString()
    };

    void chrome.storage.session.set({
      [buildStorageKey(details.tabId)]: response
    });
  },
  {
    urls: ["http://*/*", "https://*/*"],
    types: ["main_frame"]
  },
  ["responseHeaders"]
);

chrome.tabs.onRemoved.addListener((tabId) => {
  void chrome.storage.session.remove(buildStorageKey(tabId));
});
