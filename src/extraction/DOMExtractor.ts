import type { Metadata, SemanticType, UIContext } from "../shared/types";
import { extractText } from "./TextExtractor";
import { extractFormFields, extractButtons } from "./FormExtractor";
import { extractImages } from "./ImageExtractor";
import { extractLinks } from "./LinkExtractor";
import { analyzeLayout } from "./LayoutAnalyzer";
import { analyzeStyle } from "./StyleAnalyzer";
import { serializeCleanHtml } from "./HTMLSerializer";

const CARD_CLASS_HINTS = /\b(card|panel|modal|dialog|popover|tile)\b/i;

export function extractUIContext(root: Element): UIContext {
  const { headings, text } = extractText(root);
  const fields = extractFormFields(root);
  const buttons = extractButtons(root);
  const links = extractLinks(root);
  const images = extractImages(root);
  const layout = analyzeLayout(root);
  const style = analyzeStyle(root);
  const html = serializeCleanHtml(root);
  const semanticType = inferSemanticType(root, fields.length > 0);

  const title = headings[0];
  let description: string | undefined;
  const bodyText = [...text];
  if (bodyText.length > 0 && bodyText[0] !== title) {
    description = bodyText.shift();
  }

  const metadata = buildMetadata(root, title, semanticType);

  return {
    title,
    description,
    semanticType,
    text: bodyText,
    headings,
    fields,
    buttons,
    links,
    images,
    layout,
    style,
    metadata,
    html,
  };
}

function inferSemanticType(root: Element, hasFields: boolean): SemanticType {
  const role = root.getAttribute("role");
  const tag = root.tagName.toLowerCase();
  const classAndId = `${typeof root.className === "string" ? root.className : ""} ${root.id}`;

  if (tag === "dialog" || role === "dialog" || role === "alertdialog") return "dialog";
  if (tag === "form" || (hasFields && root.querySelector("form"))) return "form";
  if (tag === "nav" || role === "navigation") return "nav";
  if (tag === "table" || role === "table") return "table";
  if (tag === "ul" || tag === "ol" || role === "list") return "list";
  if (tag === "article") return "article";
  if (CARD_CLASS_HINTS.test(classAndId) || (root.querySelector("h1, h2, h3, h4, h5, h6") && root.children.length > 0)) {
    return "card";
  }
  if (tag === "section") return "section";
  return "generic";
}

function buildMetadata(root: Element, title: string | undefined, semanticType: SemanticType): Metadata {
  const fallbackLabel = `${root.tagName.toLowerCase()} (${semanticType})`;
  return {
    pageTitle: document.title,
    pageUrl: location.href,
    hostname: location.hostname,
    selectedLabel: title || fallbackLabel,
  };
}
