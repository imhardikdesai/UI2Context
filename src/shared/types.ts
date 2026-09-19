// Structured intermediate representation produced by the extraction engine.
// Kept as data (not a formatted string) so a future AI processor can consume
// it directly instead of re-parsing text.

export type SemanticType =
  | "form"
  | "card"
  | "dialog"
  | "nav"
  | "table"
  | "list"
  | "article"
  | "section"
  | "generic";

export type ButtonVariant = "primary" | "secondary" | "destructive" | "unknown";

export interface FormFieldInfo {
  label: string;
  fieldType: string; // text, email, password, textarea, select, checkbox, radio, ...
  required: boolean;
  disabled: boolean;
  checked?: boolean;
  options?: string[]; // for select
  isSensitive: boolean; // password / token / card fields - value is never captured
}

export interface ButtonInfo {
  text: string;
  variant: ButtonVariant;
}

export interface LinkInfo {
  text: string;
  href: string; // relative form when available
}

export interface ImageInfo {
  alt: string;
  src: string; // resolved, or "[embedded image]" for data URIs
  width?: number;
  height?: number;
}

export interface LayoutInfo {
  containerType: string; // "Card container", "Flex row", "Grid", ...
  direction?: "vertical" | "horizontal" | "grid";
  columns?: number;
  gapPx?: number;
  alignment?: string; // "Actions aligned right", "Center aligned", ...
  approxWidth: number;
  approxHeight: number;
}

export interface StyleInfo {
  background?: string; // human phrase, e.g. "White background"
  border?: string; // "Light border"
  borderRadius?: string; // "Rounded corners"
  shadow?: string; // "Subtle shadow"
}

export interface Metadata {
  pageTitle: string;
  pageUrl: string;
  hostname: string;
  selectedLabel: string; // short human label for what was selected, e.g. "Create Project Card"
}

export interface UIContext {
  title?: string;
  description?: string;
  semanticType: SemanticType;
  text: string[]; // deduped, meaningful standalone text lines not otherwise represented
  headings: string[];
  fields: FormFieldInfo[];
  buttons: ButtonInfo[];
  links: LinkInfo[];
  images: ImageInfo[];
  layout: LayoutInfo;
  style: StyleInfo;
  metadata: Metadata;
  html: string; // cleaned, simplified HTML snippet of the subtree
}

export type OutputMode = "ai" | "ui" | "html" | "layout";

export interface RecentSelection {
  title: string;
  timestamp: number;
}
