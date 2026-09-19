import { useEffect, useMemo, useState } from "react";
import { SelectionManager } from "../selection/SelectionManager";
import { SelectionOverlay } from "../components/extension/SelectionOverlay";
import { SelectionTooltip } from "../components/extension/SelectionTooltip";
import { ContextPanel } from "../components/extension/ContextPanel";
import { extractUIContext } from "../extraction/DOMExtractor";
import { defaultContextProcessor } from "../extraction/ContextProcessor";
import { addRecentSelection, isExtensionContext } from "../shared/chromeApi";
import { isExtensionMessage } from "../shared/messages";
import type { OutputMode, UIContext } from "../shared/types";

interface ContentAppProps {
  shadowHost: Element;
}

type Phase = "idle" | "selecting" | "selected";

export function ContentApp({ shadowHost }: ContentAppProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [hovered, setHovered] = useState<Element | null>(null);
  const [selected, setSelected] = useState<Element | null>(null);
  const [mode, setMode] = useState<OutputMode>("ai");
  const [text, setText] = useState("");

  // Pure derivation from the selected DOM node — reading the DOM during
  // render has no React side effects, so this doesn't need to live in state
  // or an effect. Returns null if the node vanished (e.g. an SPA re-render)
  // before extraction could run.
  const context = useMemo<UIContext | null>(() => {
    if (!selected || !selected.isConnected) return null;
    return extractUIContext(selected);
  }, [selected]);

  const manager = useMemo(
    () =>
      new SelectionManager(
        {
          onHoverChange: setHovered,
          onSelect: (el) => {
            setSelected(el);
            setHovered(null);
            setMode("ai");
            setPhase("selected");
          },
          onCancel: () => {
            setHovered(null);
            setPhase("idle");
          },
        },
        shadowHost,
      ),
    [shadowHost],
  );

  const start = () => {
    setSelected(null);
    manager.start();
    setPhase("selecting");
  };

  const stop = () => {
    manager.reset();
    setHovered(null);
    setSelected(null);
    setPhase("idle");
  };

  // Wire up chrome.runtime messaging from the popup, when running as a real
  // extension. In the dev playground there is no chrome.runtime, so this is
  // a no-op and the trigger button below is used instead.
  useEffect(() => {
    if (!isExtensionContext()) return;
    const listener = (message: unknown) => {
      if (!isExtensionMessage(message)) return;
      if (message.type === "START_SELECTION") start();
      if (message.type === "STOP_SELECTION") stop();
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manager]);

  useEffect(() => {
    if (!context) return;
    defaultContextProcessor.process(context, "ai").then(setText);
    void addRecentSelection(context.metadata.selectedLabel);
  }, [context]);

  const handleModeChange = (nextMode: OutputMode) => {
    setMode(nextMode);
    if (!context) return;
    defaultContextProcessor.process(context, nextMode).then(setText);
  };

  return (
    <>
      {phase === "selecting" && (
        <>
          <SelectionOverlay target={hovered} variant="hover" />
          <SelectionTooltip target={hovered} />
        </>
      )}

      {phase === "selected" && selected && (
        <SelectionOverlay target={selected} variant="selected" />
      )}

      {phase === "selected" && selected && context && (
        <ContextPanel
          target={selected}
          context={context}
          mode={mode}
          text={text}
          onModeChange={handleModeChange}
          onTextChange={setText}
          onReselect={start}
          onClose={stop}
        />
      )}

      {!isExtensionContext() && phase === "idle" && (
        <button
          type="button"
          onClick={start}
          style={{ position: "fixed", bottom: 16, right: 16, zIndex: 2147483002 }}
          className="rounded-full bg-[#aa3bff] px-4 py-2 text-xs font-semibold text-white shadow-lg"
        >
          Select (dev)
        </button>
      )}
    </>
  );
}
