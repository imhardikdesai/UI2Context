import { useLiveRect } from "./useLiveRect";

interface SelectionTooltipProps {
  target: Element | null;
}

const TOOLTIP_HEIGHT = 58;

export function SelectionTooltip({ target }: SelectionTooltipProps) {
  const rect = useLiveRect(target);
  if (!rect || !target) return null;

  const role = target.getAttribute("role") || inferImplicitRole(target);
  const tag = target.tagName.toLowerCase();
  const width = Math.round(rect.width);
  const height = Math.round(rect.height);

  const spaceAbove = rect.top;
  const placeAbove = spaceAbove > TOOLTIP_HEIGHT + 8;
  const top = placeAbove ? rect.top - TOOLTIP_HEIGHT - 6 : Math.min(rect.bottom + 6, window.innerHeight - TOOLTIP_HEIGHT);
  const left = Math.max(4, Math.min(rect.left, window.innerWidth - 200));

  return (
    <div
      style={{
        position: "fixed",
        top,
        left,
        zIndex: 2147483001,
        pointerEvents: "none",
        background: "#08060d",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        fontSize: 11,
        lineHeight: 1.4,
        padding: "6px 8px",
        borderRadius: 6,
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        minWidth: 120,
      }}
    >
      <div style={{ fontWeight: 600 }}>
        Element: <span style={{ fontWeight: 400 }}>{tag.toUpperCase()}</span>
      </div>
      {role && (
        <div>
          Role: <span style={{ opacity: 0.85 }}>{role}</span>
        </div>
      )}
      <div>
        Size: <span style={{ opacity: 0.85 }}>{width} × {height}</span>
      </div>
    </div>
  );
}

const IMPLICIT_ROLES: Record<string, string> = {
  button: "button",
  a: "link",
  nav: "navigation",
  form: "form",
  table: "table",
  ul: "list",
  ol: "list",
  li: "listitem",
  header: "banner",
  footer: "contentinfo",
  main: "main",
  aside: "complementary",
  article: "article",
  dialog: "dialog",
};

function inferImplicitRole(el: Element): string {
  return IMPLICIT_ROLES[el.tagName.toLowerCase()] || "";
}
