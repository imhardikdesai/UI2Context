import { useLiveRect } from "./useLiveRect";
import { ModeTabs } from "./ModeTabs";
import { ContextEditor } from "./ContextEditor";
import { CopyButton } from "./CopyButton";
import type { OutputMode, UIContext } from "../../shared/types";

interface ContextPanelProps {
  target: Element;
  context: UIContext;
  mode: OutputMode;
  text: string;
  onModeChange: (mode: OutputMode) => void;
  onTextChange: (text: string) => void;
  onReselect: () => void;
  onClose: () => void;
}

const PANEL_WIDTH = 340;
const PANEL_MARGIN = 12;

export function ContextPanel({
  target,
  context,
  mode,
  text,
  onModeChange,
  onTextChange,
  onReselect,
  onClose,
}: ContextPanelProps) {
  const rect = useLiveRect(target);

  const left = rect
    ? Math.min(Math.max(PANEL_MARGIN, rect.right + PANEL_MARGIN), window.innerWidth - PANEL_WIDTH - PANEL_MARGIN)
    : PANEL_MARGIN;
  const preferredTop = rect ? rect.top : PANEL_MARGIN;
  const top = Math.min(Math.max(PANEL_MARGIN, preferredTop), window.innerHeight - PANEL_MARGIN);

  return (
    <div
      style={{
        position: "fixed",
        top,
        left,
        width: PANEL_WIDTH,
        maxHeight: `calc(100vh - ${PANEL_MARGIN * 2}px)`,
        zIndex: 2147483002,
      }}
      className="flex flex-col gap-3 overflow-auto rounded-xl border border-[#e5e4e7] bg-white p-3.5 font-sans text-[#08060d] shadow-2xl"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-sm font-semibold">ContextSnap</div>
          <div className="text-[11px] text-[#6b6375]">
            Selected: <span className="text-[#08060d]">{context.metadata.selectedLabel}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-md px-1.5 py-0.5 text-sm text-[#6b6375] hover:bg-black/5 hover:text-[#08060d]"
        >
          ✕
        </button>
      </div>

      <ModeTabs active={mode} onChange={onModeChange} />
      <ContextEditor value={text} onChange={onTextChange} />

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onReselect}
          className="rounded-md border border-[#e5e4e7] px-3 py-1.5 text-xs font-medium text-[#08060d] hover:bg-black/5"
        >
          Reselect
        </button>
        <CopyButton text={text} />
      </div>
    </div>
  );
}
