// Thin wrapper around chrome.* APIs so the same components can render in the
// dev playground (no chrome global) without special-casing every call site.

import { MAX_RECENT_ITEMS, STORAGE_RECENT_KEY } from "./constants";
import type { RecentSelection } from "./types";

export function isExtensionContext(): boolean {
  return typeof chrome !== "undefined" && !!chrome.runtime?.id;
}

export async function getRecentSelections(): Promise<RecentSelection[]> {
  if (!isExtensionContext() || !chrome.storage) return [];
  const result = await chrome.storage.local.get(STORAGE_RECENT_KEY);
  const list = result[STORAGE_RECENT_KEY];
  return Array.isArray(list) ? (list as RecentSelection[]) : [];
}

export async function addRecentSelection(title: string): Promise<void> {
  if (!isExtensionContext() || !chrome.storage) return;
  const existing = await getRecentSelections();
  const next = [{ title, timestamp: Date.now() }, ...existing.filter((item) => item.title !== title)].slice(
    0,
    MAX_RECENT_ITEMS,
  );
  await chrome.storage.local.set({ [STORAGE_RECENT_KEY]: next });
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for pages where the async Clipboard API is blocked by a
    // permissions policy: temporary offscreen textarea + execCommand.
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}
