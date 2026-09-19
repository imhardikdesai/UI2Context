import { MAX_LINKS_SHOWN } from "../shared/constants";
import { isElementVisible, normalizeWhitespace, resolveHref } from "../shared/utils";
import type { LinkInfo } from "../shared/types";

export function extractLinks(root: Element): LinkInfo[] {
  const anchors = Array.from(root.querySelectorAll<HTMLAnchorElement>("a[href]")).filter(
    (a) => isElementVisible(a) && !a.closest('button, [role="button"]'),
  );

  const seen = new Set<string>();
  const links: LinkInfo[] = [];
  for (const a of anchors) {
    const text = normalizeWhitespace(a.textContent || a.getAttribute("aria-label") || "");
    const href = resolveHref(a.getAttribute("href") || "", location.href);
    if (!text || !href) continue;
    const key = `${text}|${href}`;
    if (seen.has(key)) continue;
    seen.add(key);
    links.push({ text, href });
  }

  if (links.length > MAX_LINKS_SHOWN) {
    const shown = links.slice(0, MAX_LINKS_SHOWN);
    shown.push({ text: `+${links.length - MAX_LINKS_SHOWN} more`, href: "" });
    return shown;
  }
  return links;
}
