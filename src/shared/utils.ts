export function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function estimateTokens(text: string): number {
  // Rough local approximation: ~4 characters per token. Not exact, just a
  // useful ballpark for the editor's counter.
  return Math.max(1, Math.round(text.length / 4));
}

export function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  waitMs: number,
): (...args: Args) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: Args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), waitMs);
  };
}

export function rafThrottle<Args extends unknown[]>(
  fn: (...args: Args) => void,
): (...args: Args) => void {
  let scheduled = false;
  let lastArgs: Args;
  return (...args: Args) => {
    lastArgs = args;
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      fn(...lastArgs);
    });
  };
}

export function isElementVisible(el: Element): boolean {
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse") {
    return false;
  }
  if (el.getAttribute("aria-hidden") === "true") return false;
  if (Number(style.opacity) === 0) return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

export function resolveHref(href: string, base: string): string {
  try {
    const absolute = new URL(href, base);
    // Keep it compact: relative path when same-origin, absolute otherwise.
    if (absolute.origin === new URL(base).origin) {
      return absolute.pathname + absolute.search + absolute.hash;
    }
    return absolute.href;
  } catch {
    return href;
  }
}
