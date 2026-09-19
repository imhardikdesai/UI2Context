import { useLiveRect } from "./useLiveRect";

interface SelectionOverlayProps {
  target: Element | null;
  variant: "hover" | "selected";
}

export function SelectionOverlay({ target, variant }: SelectionOverlayProps) {
  const rect = useLiveRect(target);
  if (!rect) return null;

  const color = variant === "selected" ? "#aa3bff" : "#3b82f6";

  return (
    <div
      style={{
        position: "fixed",
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        border: `2px solid ${color}`,
        backgroundColor: variant === "hover" ? "rgba(59,130,246,0.08)" : "rgba(170,59,255,0.06)",
        borderRadius: 4,
        pointerEvents: "none",
        zIndex: 2147483000,
        boxSizing: "border-box",
        transition: "top 0.02s linear, left 0.02s linear, width 0.02s linear, height 0.02s linear",
      }}
    />
  );
}
