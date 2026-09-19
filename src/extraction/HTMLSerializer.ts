const DROPPED_TAGS = new Set(["script", "style", "noscript", "template", "svg"]);
const KEPT_ATTRIBUTES = new Set([
  "href",
  "type",
  "placeholder",
  "alt",
  "role",
  "for",
  "name",
  "checked",
  "disabled",
  "required",
  "value",
]);
const MAX_HTML_LENGTH = 4000;

/**
 * Produces a compact, framework-noise-free HTML snippet of the selected
 * subtree: strips classes/ids/data attributes/inline styles/framework
 * internals, drops script/style/svg, collapses attribute-less single-child
 * wrapper divs/spans, and masks sensitive input values.
 */
export function serializeCleanHtml(root: Element): string {
  const clone = cleanNode(root);
  if (!clone) return "";
  const html = prettyPrint(clone, 0);
  return html.length > MAX_HTML_LENGTH ? `${html.slice(0, MAX_HTML_LENGTH)}\n<!-- truncated -->` : html;
}

function cleanNode(node: Element): Element | null {
  const tag = node.tagName.toLowerCase();
  if (DROPPED_TAGS.has(tag)) return null;

  const clone = node.ownerDocument.createElement(tag);
  for (const attr of Array.from(node.attributes)) {
    if (KEPT_ATTRIBUTES.has(attr.name) || attr.name.startsWith("aria-")) {
      if (attr.name === "value" && node instanceof HTMLInputElement && node.type === "password") continue;
      clone.setAttribute(attr.name, attr.value);
    }
  }

  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      const text = (child.textContent || "").replace(/\s+/g, " ").trim();
      if (text) clone.appendChild(node.ownerDocument.createTextNode(text));
    } else if (child.nodeType === Node.ELEMENT_NODE) {
      const cleanedChild = cleanNode(child as Element);
      if (cleanedChild) clone.appendChild(cleanedChild);
    }
  }

  return collapseWrapper(clone);
}

function collapseWrapper(el: Element): Element {
  const tag = el.tagName.toLowerCase();
  const isPlainWrapper = (tag === "div" || tag === "span") && el.attributes.length === 0;
  const onlyChildIsElement = el.childNodes.length === 1 && el.firstElementChild === el.firstChild;
  if (isPlainWrapper && onlyChildIsElement) {
    return collapseWrapper(el.firstElementChild as Element);
  }
  return el;
}

function prettyPrint(el: Element, depth: number): string {
  const indent = "  ".repeat(depth);
  const tag = el.tagName.toLowerCase();
  const attrs = Array.from(el.attributes)
    .map((a) => ` ${a.name}="${a.value}"`)
    .join("");

  const children = Array.from(el.childNodes);
  if (children.length === 0) {
    return `${indent}<${tag}${attrs}></${tag}>`;
  }

  const onlyText = children.length === 1 && children[0].nodeType === Node.TEXT_NODE;
  if (onlyText) {
    return `${indent}<${tag}${attrs}>${children[0].textContent}</${tag}>`;
  }

  const inner = children
    .map((child) =>
      child.nodeType === Node.TEXT_NODE
        ? `${"  ".repeat(depth + 1)}${child.textContent}`
        : prettyPrint(child as Element, depth + 1),
    )
    .join("\n");

  return `${indent}<${tag}${attrs}>\n${inner}\n${indent}</${tag}>`;
}
