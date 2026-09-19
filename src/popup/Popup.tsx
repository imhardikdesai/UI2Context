import { useEffect, useState } from "react";
import { RESTRICTED_URL_PREFIXES } from "../shared/constants";
import { getRecentSelections } from "../shared/chromeApi";
import type { RecentSelection } from "../shared/types";

function isRestrictedUrl(url: string | undefined): boolean {
  if (!url) return true;
  if (url.toLowerCase().endsWith(".pdf")) return true;
  return RESTRICTED_URL_PREFIXES.some((prefix) => url.startsWith(prefix));
}

function friendlyErrorFor(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (/cannot access|cannot be scripted|chrome:\/\/|extension gallery/i.test(message)) {
    return "This page does not allow extensions to inspect its content.";
  }
  return "Couldn't start selection on this page. Try reloading the tab and trying again.";
}

export function Popup() {
  const [recent, setRecent] = useState<RecentSelection[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    getRecentSelections().then(setRecent);
  }, []);

  const handleSelect = async () => {
    setError(null);
    setStarting(true);
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id || isRestrictedUrl(tab.url)) {
        setError("This page does not allow extensions to inspect its content.");
        return;
      }
      await chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        files: ["content.js"],
      });
      await chrome.tabs.sendMessage(tab.id, { type: "START_SELECTION" });
      window.close();
    } catch (err) {
      setError(friendlyErrorFor(err));
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="flex w-[300px] flex-col gap-3 bg-white p-4 font-sans text-[#08060d]">
      <div>
        <div className="text-base font-semibold">ContextSnap</div>
        <p className="mt-0.5 text-xs text-[#6b6375]">
          Convert webpage sections into AI-friendly context.
        </p>
      </div>

      <button
        type="button"
        onClick={handleSelect}
        disabled={starting}
        className="rounded-lg bg-[#aa3bff] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#9526e8] disabled:opacity-60"
      >
        {starting ? "Starting…" : "Select Section"}
      </button>

      {error && <p className="text-xs text-red-500">{error}</p>}

      {recent.length > 0 && (
        <div>
          <div className="text-[11px] font-medium text-[#6b6375]">Recent</div>
          <ul className="mt-1 flex flex-col gap-1">
            {recent.map((item) => (
              <li key={`${item.title}-${item.timestamp}`} className="truncate text-xs text-[#08060d]">
                {item.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
