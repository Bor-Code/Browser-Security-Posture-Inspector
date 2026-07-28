chrome.webRequest.onHeadersReceived.addListener(
  (details) => {
    if (details.tabId < 0) {
      return;
    }

    const storageKey = `response-headers:${details.tabId}`;

    const response = {
      url: details.url,
      headers: (details.responseHeaders ?? []).map((header) => ({
        name: header.name,
        value: header.value
      })),
      capturedAt: new Date().toISOString()
    };

    void chrome.storage.session.set({
      [storageKey]: response
    });
  },
  {
    urls: ["http://*/*", "https://*/*"],
    types: ["main_frame"]
  },
  ["responseHeaders"]
);
