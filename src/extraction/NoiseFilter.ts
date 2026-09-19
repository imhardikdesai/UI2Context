import { isElementVisible } from "../shared/utils";

const SEMANTIC_TAGS = new Set([
  "form",
  "article",
  "section",
  "nav",
  "main",
  "aside",
  "header",
  "footer",
  "table",
  "ul",
  "ol",
  "dialog",
  "button",
  "a",
  "label",
  "fieldset",
]);

const LANDMARK_ROLES = new Set([
  "dialog",
  "alertdialog",
  "form",
  "navigation",
  "main",
  "complementary",
  "region",
  "article",
  "list",
  "table",
  "tablist",
  "alert",
  "banner",
]);

const CARD_CLASS_HINTS = /\b(card|panel|modal|dialog|popover|dropdown|widget|tile|box)\b/i;
const FRAMEWORK_NOISE_CLASS = /^(css-|sc-|jsx-|_[a-z0-9]{5,}|emotion-)/i;
const IGNORED_TAGS = new Set(["script", "style", "noscript", "template", "link", "meta"]);

export function isIgnoredTag(el: Element): boolean {
  return IGNORED_TAGS.has(el.tagName.toLowerCase());
}

export function isNoiseElement(el: Element): boolean {
  if (isIgnoredTag(el)) return true;
  if (!isElementVisible(el)) return true;
  const tag = el.tagName.toLowerCase();
  if (tag === "body" || tag === "html") return false; // handled separately, not "noise" per se
  return false;
}

export interface ScoreContext {
  viewportArea: number;
}

/**
 * Heuristic relevance score for how well `el` represents a meaningful,
 * self-contained UI component. Higher is better. Used both by the parent
 * selector (bounded ancestor walk) and, lightly, by hover highlighting.
 */
export function scoreElement(el: Element, ctx: ScoreContext): number {
  const tag = el.tagName.toLowerCase();
  if (tag === "body" || tag === "html") return -1000;
  if (isIgnoredTag(el) || !isElementVisible(el)) return -1000;

  let score = 0;
  const rect = el.getBoundingClientRect();
  const area = rect.width * rect.height;

  if (SEMANTIC_TAGS.has(tag)) score += 25;

  const role = el.getAttribute("role");
  if (role && LANDMARK_ROLES.has(role)) score += 20;

  const id = el.id || "";
  const className = typeof el.className === "string" ? el.className : "";
  if (CARD_CLASS_HINTS.test(className) || CARD_CLASS_HINTS.test(id)) score += 15;
  if (FRAMEWORK_NOISE_CLASS.test(className)) score -= 5;

  if (el.querySelector("h1, h2, h3, h4, h5, h6")) score += 12;
  const controls = el.querySelectorAll("input, textarea, select, button, a[href]").length;
  score += Math.min(controls * 4, 24);

  const text = normalizedText(el);
  if (text.length > 0) {
    score += Math.min(Math.floor(text.length / 20), 15);
  } else if (controls === 0) {
    score -= 10; // empty, non-interactive container
  }

  const childCount = el.children.length;
  if (childCount === 0) score -= 8;
  else if (childCount > 40) score -= 15; // likely a large generic wrapper/list container

  if (area > 0 && ctx.viewportArea > 0) {
    const ratio = area / ctx.viewportArea;
    if (ratio > 0.8) score -= 40;
    else if (ratio > 0.5) score -= 15;
    if (ratio < 0.0005) score -= 20; // effectively invisible sliver
  }

  if (isLikelyAppRoot(el)) score -= 60;

  return score;
}

function isLikelyAppRoot(el: Element): boolean {
  const id = (el.id || "").toLowerCase();
  if (id === "root" || id === "app" || id === "__next" || id === "___gatsby") return true;
  return el.parentElement?.tagName.toLowerCase() === "body" && el === el.ownerDocument.body.firstElementChild;
}

function normalizedText(el: Element): string {
  return (el.textContent || "").replace(/\s+/g, " ").trim();
}
