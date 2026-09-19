import { isElementVisible, normalizeWhitespace } from "../shared/utils";

const TEXT_CANDIDATE_TAGS = new Set([
  "p",
  "li",
  "td",
  "th",
  "dt",
  "dd",
  "blockquote",
  "figcaption",
  "span",
  "div",
]);

const EXCLUDED_ANCESTOR_TAGS = new Set(["button", "a", "label", "select", "option", "svg", "script", "style"]);

export interface TextExtractionResult {
  headings: string[];
  text: string[];
}

export function extractText(root: Element): TextExtractionResult {
  const headings = Array.from(root.querySelectorAll("h1, h2, h3, h4, h5, h6"))
    .filter((el) => isElementVisible(el))
    .map((el) => normalizeWhitespace(el.textContent || ""))
    .filter(Boolean);

  const candidates = Array.from(root.querySelectorAll<HTMLElement>(Array.from(TEXT_CANDIDATE_TAGS).join(",")))
    .filter((el) => !isInsideExcludedAncestor(el, root))
    .filter((el) => isElementVisible(el))
    .filter((el) => {
      const tag = el.tagName.toLowerCase();
      if (tag === "div" || tag === "span") return el.childElementCount === 0;
      return true;
    })
    .filter((el) => normalizeWhitespace(el.textContent || "").length > 0);

  // Keep only the innermost matches so nested tags (e.g. <li><p>text</p></li>)
  // don't produce duplicate lines.
  const leafCandidates = candidates.filter(
    (el) => !candidates.some((other) => other !== el && el.contains(other)),
  );

  const seen = new Set(headings);
  const text: string[] = [];
  for (const el of leafCandidates) {
    const value = normalizeWhitespace(el.textContent || "");
    if (!value || seen.has(value)) continue;
    seen.add(value);
    text.push(value);
  }

  return { headings, text };
}

function isInsideExcludedAncestor(el: Element, root: Element): boolean {
  let node: Element | null = el.parentElement;
  while (node && node !== root.parentElement) {
    if (EXCLUDED_ANCESTOR_TAGS.has(node.tagName.toLowerCase())) return true;
    if (/^h[1-6]$/.test(node.tagName.toLowerCase())) return true;
    node = node.parentElement;
  }
  return false;
}
