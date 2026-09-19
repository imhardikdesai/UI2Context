import type { UIContext } from "../shared/types";

function section(lines: string[], heading: string, body: string[]): void {
  if (body.length === 0) return;
  if (lines.length > 0) lines.push("");
  lines.push(`${heading}:`);
  lines.push(...body);
}

export function formatAIContext(ctx: UIContext): string {
  const lines: string[] = [];
  lines.push("UI CONTEXT");
  lines.push(`Component: ${ctx.metadata.selectedLabel}`);

  if (ctx.title) section(lines, "Heading", [ctx.title]);
  if (ctx.description) section(lines, "Description", [ctx.description]);
  section(lines, "Content", ctx.text.map((t) => `- ${t}`));

  section(
    lines,
    "Form",
    ctx.fields.map((f) => {
      const flags = [f.required && "required", f.disabled && "disabled"].filter(Boolean).join(", ");
      const base = `- ${f.label}: ${f.isSensitive ? "password input" : f.fieldType}${flags ? ` (${flags})` : ""}`;
      if (f.options?.length) return `${base}\n  Options: ${f.options.join(", ")}`;
      return base;
    }),
  );

  section(
    lines,
    "Actions",
    ctx.buttons.map((b) => `- [${b.text}]${b.variant !== "unknown" ? ` (${b.variant})` : ""}`),
  );

  const layoutLines: string[] = [ctx.layout.containerType];
  if (ctx.layout.alignment) layoutLines.push(ctx.layout.alignment);
  if (ctx.layout.gapPx) layoutLines.push(`${ctx.layout.gapPx}px spacing`);
  section(
    lines,
    "Layout",
    layoutLines.map((l) => `- ${l}`),
  );

  const visualLines = [ctx.style.borderRadius, ctx.style.border, ctx.style.shadow, ctx.style.background].filter(
    Boolean,
  ) as string[];
  section(
    lines,
    "Visual",
    visualLines.map((l) => `- ${l}`),
  );

  section(
    lines,
    "Links",
    ctx.links.map((l) => (l.href ? `- ${l.text} → ${l.href}` : `- ${l.text}`)),
  );

  section(
    lines,
    "Images",
    ctx.images.map((img) => `- ${img.alt || "Image"}: ${img.src}`),
  );

  return lines.join("\n");
}

export function formatLayout(ctx: UIContext): string {
  const lines: string[] = ["Container:"];
  lines.push(`- width: ${ctx.layout.approxWidth}px`);
  lines.push(`- height: ${ctx.layout.approxHeight}px`);
  lines.push(`- layout: ${ctx.layout.containerType}`);
  if (ctx.layout.direction) lines.push(`- direction: ${ctx.layout.direction}`);
  if (ctx.layout.columns) lines.push(`- columns: ${ctx.layout.columns}`);
  if (ctx.layout.gapPx) lines.push(`- gap: ${ctx.layout.gapPx}px`);
  if (ctx.layout.alignment) lines.push(`- alignment: ${ctx.layout.alignment}`);
  if (ctx.style.borderRadius) lines.push(`- border-radius: ${ctx.style.borderRadius}`);
  if (ctx.style.border) lines.push(`- border: ${ctx.style.border}`);
  if (ctx.style.shadow) lines.push(`- shadow: ${ctx.style.shadow}`);
  if (ctx.style.background) lines.push(`- background: ${ctx.style.background}`);
  return lines.join("\n");
}

export function formatHTML(ctx: UIContext): string {
  return ctx.html ? `\`\`\`html\n${ctx.html}\n\`\`\`` : "(no meaningful HTML found)";
}

const BOX_WIDTH = 40;

export function formatUIAscii(ctx: UIContext): string {
  const inner = BOX_WIDTH - 2;
  const lines: string[] = [];
  const pushLine = (text = "") => lines.push(`| ${text.padEnd(inner - 2)} |`);

  if (ctx.title) pushLine(ctx.title);
  if (ctx.description) {
    pushLine();
    pushLine(ctx.description);
  }
  for (const line of ctx.text.slice(0, 3)) {
    pushLine();
    pushLine(line);
  }
  for (const field of ctx.fields) {
    pushLine();
    pushLine(field.label);
    if (field.fieldType === "select" && field.options?.length) {
      pushLine(`[${field.options[0]} ▼]`);
    } else if (field.fieldType === "checkbox" || field.fieldType === "radio") {
      pushLine(`(${field.checked ? "x" : " "}) ${field.label}`);
    } else {
      pushLine(`[ ${field.isSensitive ? "•".repeat(8) : ""} ]`);
    }
  }
  if (ctx.buttons.length > 0) {
    pushLine();
    pushLine(ctx.buttons.map((b) => `[${b.text}]`).join("  "));
  }

  const border = `+${"-".repeat(BOX_WIDTH - 2)}+`;
  return [border, ...lines, border].join("\n");
}

export function formatContext(ctx: UIContext, mode: "ai" | "ui" | "html" | "layout"): string {
  switch (mode) {
    case "ai":
      return formatAIContext(ctx);
    case "ui":
      return formatUIAscii(ctx);
    case "html":
      return formatHTML(ctx);
    case "layout":
      return formatLayout(ctx);
    default:
      return formatAIContext(ctx);
  }
}
