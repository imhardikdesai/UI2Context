import type { StyleInfo } from "../shared/types";

export function analyzeStyle(root: Element): StyleInfo {
  const cs = window.getComputedStyle(root);
  const style: StyleInfo = {};

  const bg = parseColor(cs.backgroundColor);
  if (bg && bg.a > 0) {
    style.background = describeLuminance(bg);
  }

  if (parseFloat(cs.borderWidth) > 0 && cs.borderStyle !== "none") {
    style.border = "Light border";
  }

  const radius = parseFloat(cs.borderRadius);
  if (radius > 0) {
    const rect = root.getBoundingClientRect();
    style.borderRadius = radius >= Math.min(rect.width, rect.height) / 2 ? "Fully rounded" : "Rounded corners";
  }

  if (cs.boxShadow && cs.boxShadow !== "none") {
    style.shadow = "Subtle shadow";
  }

  return style;
}

function parseColor(value: string): { r: number; g: number; b: number; a: number } | null {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(",").map((p) => parseFloat(p.trim()));
  const [r, g, b, a = 1] = parts;
  return { r, g, b, a };
}

function describeLuminance(color: { r: number; g: number; b: number }): string {
  const luminance = (0.299 * color.r + 0.587 * color.g + 0.114 * color.b) / 255;
  if (luminance > 0.9) return "White background";
  if (luminance < 0.2) return "Dark background";
  return "Colored background";
}
