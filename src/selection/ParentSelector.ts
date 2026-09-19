import { MAX_ANCESTOR_WALK } from "../shared/constants";
import { scoreElement } from "../extraction/NoiseFilter";

const INTERACTIVE_TAGS = new Set(["button", "a", "label", "summary"]);

/**
 * Walks a bounded number of ancestors from the clicked element toward
 * <body>, scores each candidate, and returns the most useful semantic
 * container. Falls back to the nearest interactive ancestor (button/link)
 * when no larger wrapper clearly scores better — e.g. clicking a <span>
 * inside a <button> should select the button, not the whole card, unless
 * the card is a meaningfully stronger candidate.
 */
export function findBestSelectionTarget(clicked: Element): Element {
  const viewportArea = window.innerWidth * window.innerHeight;
  const ctx = { viewportArea };

  const candidates: Element[] = [];
  let node: Element | null = clicked;
  let depth = 0;
  while (node && depth <= MAX_ANCESTOR_WALK) {
    const tag = node.tagName.toLowerCase();
    if (tag === "body" || tag === "html") break;
    candidates.push(node);
    node = node.parentElement;
    depth += 1;
  }

  if (candidates.length === 0) return clicked;

  const nearestInteractive = candidates.find((el) => INTERACTIVE_TAGS.has(el.tagName.toLowerCase()));

  let best = candidates[0];
  let bestScore = scoreElement(best, ctx);
  for (let i = 1; i < candidates.length; i += 1) {
    const score = scoreElement(candidates[i], ctx);
    if (score > bestScore) {
      best = candidates[i];
      bestScore = score;
    }
  }

  if (nearestInteractive && nearestInteractive !== best) {
    const interactiveScore = scoreElement(nearestInteractive, ctx);
    // Require a clear margin before preferring a bigger wrapper over the
    // interactive element the user visibly clicked.
    if (bestScore - interactiveScore < 15) {
      return nearestInteractive;
    }
  }

  return best;
}
