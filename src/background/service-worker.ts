// Kept intentionally minimal per MV3 best practice: lifecycle only, no DOM
// work (that belongs in the content script). This is also the future hook
// point for a remote AIContextProcessor, if one is ever added — it would
// relay UIContext payloads to an API from here without the popup or content
// script needing to know the difference.

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    console.log("ContextSnap installed.");
  }
});
