import type { OutputMode } from "../../shared/types";

const MODES: { key: OutputMode; label: string }[] = [
  { key: "ai", label: "AI Context" },
  { key: "ui", label: "UI" },
  { key: "html", label: "HTML" },
  { key: "layout", label: "Layout" },
];

interface ModeTabsProps {
  active: OutputMode;
  onChange: (mode: OutputMode) => void;
}

export function ModeTabs({ active, onChange }: ModeTabsProps) {
  return (
    <div className="flex gap-1 rounded-lg bg-black/5 p-1">
      {MODES.map((m) => (
        <button
          key={m.key}
          type="button"
          onClick={() => onChange(m.key)}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            active === m.key ? "bg-white text-[#08060d] shadow-sm" : "text-[#6b6375] hover:text-[#08060d]"
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
