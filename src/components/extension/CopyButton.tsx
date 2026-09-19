import { useState } from "react";
import { copyToClipboard } from "../../clipboard/clipboard";

interface CopyButtonProps {
  text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const handleClick = async () => {
    const ok = await copyToClipboard(text);
    setState(ok ? "copied" : "failed");
    setTimeout(() => setState("idle"), 1500);
  };

  const label = state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded-md px-3 py-1.5 text-xs font-medium text-white transition-colors ${
        state === "failed" ? "bg-red-500" : "bg-[#aa3bff] hover:bg-[#9526e8]"
      }`}
    >
      {label}
    </button>
  );
}
