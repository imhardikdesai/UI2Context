import { SENSITIVE_FIELD_PATTERN } from "../shared/constants";
import { isElementVisible, normalizeWhitespace } from "../shared/utils";
import type { ButtonInfo, ButtonVariant, FormFieldInfo } from "../shared/types";

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export function extractFormFields(root: Element): FormFieldInfo[] {
  const elements = Array.from(root.querySelectorAll<FieldElement>("input, textarea, select")).filter((el) =>
    isElementVisible(el),
  );

  return elements
    .filter((el) => !(el instanceof HTMLInputElement) || !["hidden", "submit", "button", "reset"].includes(el.type))
    .map((el) => toFieldInfo(el));
}

function toFieldInfo(el: FieldElement): FormFieldInfo {
  const label = resolveLabel(el);
  const fieldType = resolveFieldType(el);
  const name = el.getAttribute("name") || "";
  const id = el.id || "";
  const placeholder = el.getAttribute("placeholder") || "";
  const isSensitive =
    fieldType === "password" ||
    SENSITIVE_FIELD_PATTERN.test(`${name} ${id} ${placeholder} ${label}`);

  const info: FormFieldInfo = {
    label: label || placeholder || humanize(name) || "Field",
    fieldType,
    required: "required" in el ? el.required : false,
    disabled: el.disabled,
    isSensitive,
  };

  if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
    info.checked = el.checked;
  }

  if (el instanceof HTMLSelectElement) {
    info.options = Array.from(el.options).map((opt) => normalizeWhitespace(opt.textContent || opt.value));
  }

  return info;
}

function resolveFieldType(el: FieldElement): string {
  if (el instanceof HTMLTextAreaElement) return "textarea";
  if (el instanceof HTMLSelectElement) return "select";
  return el.type || "text";
}

function resolveLabel(el: FieldElement): string {
  const id = el.id;
  if (id) {
    const doc = el.ownerDocument;
    const labelFor = doc.querySelector(`label[for="${CSS.escape(id)}"]`);
    if (labelFor) return normalizeWhitespace(labelFor.textContent || "");
  }

  const wrappingLabel = el.closest("label");
  if (wrappingLabel) {
    const clone = wrappingLabel.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("input, textarea, select").forEach((child) => child.remove());
    const text = normalizeWhitespace(clone.textContent || "");
    if (text) return text;
  }

  const ariaLabel = el.getAttribute("aria-label");
  if (ariaLabel) return normalizeWhitespace(ariaLabel);

  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    const doc = el.ownerDocument;
    const text = labelledBy
      .split(/\s+/)
      .map((refId) => doc.getElementById(refId)?.textContent || "")
      .join(" ");
    if (normalizeWhitespace(text)) return normalizeWhitespace(text);
  }

  return "";
}

function humanize(name: string): string {
  if (!name) return "";
  return name
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

const PRIMARY_HINT = /\b(primary|submit|confirm|save|create|continue|next)\b/i;
const DESTRUCTIVE_HINT = /\b(danger|destructive|delete|remove|discard)\b/i;
const SECONDARY_HINT = /\b(secondary|cancel|outline|ghost|dismiss)\b/i;

export function extractButtons(root: Element): ButtonInfo[] {
  const nodes = Array.from(
    root.querySelectorAll<HTMLElement>('button, [role="button"], input[type="submit"], input[type="button"], input[type="reset"]'),
  ).filter((el) => isElementVisible(el));

  return nodes
    .map((el) => {
      const text =
        el instanceof HTMLInputElement
          ? el.value
          : normalizeWhitespace(el.textContent || el.getAttribute("aria-label") || "");
      return { text: normalizeWhitespace(text), variant: inferVariant(el) };
    })
    .filter((btn) => btn.text.length > 0);
}

function inferVariant(el: HTMLElement): ButtonVariant {
  const signal = `${el.className} ${el.getAttribute("aria-label") || ""} ${el.getAttribute("type") || ""}`;
  if (DESTRUCTIVE_HINT.test(signal)) return "destructive";
  if (PRIMARY_HINT.test(signal) || el.getAttribute("type") === "submit") return "primary";
  if (SECONDARY_HINT.test(signal)) return "secondary";
  return "unknown";
}
