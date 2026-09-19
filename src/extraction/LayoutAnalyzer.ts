import type { LayoutInfo } from "../shared/types";

export function analyzeLayout(root: Element): LayoutInfo {
  const cs = window.getComputedStyle(root);
  const rect = root.getBoundingClientRect();
  const gapPx = parsePx(cs.gap) ?? parsePx(cs.rowGap);

  let containerType: string;
  let direction: LayoutInfo["direction"];
  let columns: number | undefined;
  let alignment: string | undefined;

  if (cs.display.includes("grid")) {
    direction = "grid";
    columns = cs.gridTemplateColumns.split(" ").filter(Boolean).length || undefined;
    containerType = columns ? `${columns}-column grid` : "Grid container";
  } else if (cs.display.includes("flex")) {
    const isColumn = cs.flexDirection.startsWith("column");
    direction = isColumn ? "vertical" : "horizontal";
    containerType = isColumn ? "Vertical layout" : "Horizontal layout";
    alignment = describeAlignment(cs.justifyContent, cs.alignItems, isColumn);
  } else {
    direction = "vertical";
    containerType = looksLikeCard(root, cs) ? "Card container" : "Container";
  }

  return {
    containerType,
    direction,
    columns,
    gapPx,
    alignment,
    approxWidth: Math.round(rect.width),
    approxHeight: Math.round(rect.height),
  };
}

function parsePx(value: string): number | undefined {
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : undefined;
}

function describeAlignment(justify: string, align: string, isColumn: boolean): string | undefined {
  const mainAxisPhrase: Record<string, string> = {
    "flex-end": "Aligned right",
    end: "Aligned right",
    center: "Center aligned",
    "space-between": "Spaced evenly",
  };
  const crossAxisPhrase: Record<string, string> = {
    center: "Center aligned",
    "flex-end": "Aligned right",
  };
  const phrase = isColumn ? crossAxisPhrase[align] : mainAxisPhrase[justify];
  return phrase;
}

function looksLikeCard(root: Element, cs: CSSStyleDeclaration): boolean {
  const hasBorder = parseFloat(cs.borderWidth) > 0;
  const hasShadow = cs.boxShadow !== "none" && cs.boxShadow !== "";
  const hasRadius = parseFloat(cs.borderRadius) > 0;
  const hasPadding = parseFloat(cs.paddingTop) > 4;
  return (hasBorder || hasShadow || hasRadius) && hasPadding && root.children.length > 0;
}
