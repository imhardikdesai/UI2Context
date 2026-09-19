import { useEffect, useState } from "react";

/**
 * Tracks an element's bounding rect on every animation frame while it is
 * set. getBoundingClientRect() is always viewport-relative, so this stays
 * correctly aligned with fixed/sticky elements and during scroll without
 * any special-casing.
 */
export function useLiveRect(el: Element | null): DOMRect | null {
  const [rect, setRect] = useState<DOMRect | null>(() => el?.getBoundingClientRect() ?? null);

  useEffect(() => {
    if (!el) return;
    let frame: number;
    const tick = () => {
      if (!el.isConnected) return;
      setRect(el.getBoundingClientRect());
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [el]);

  return el ? rect : null;
}
