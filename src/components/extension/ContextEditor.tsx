import { estimateTokens } from "../../shared/utils";

interface ContextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function ContextEditor({ value, onChange }: ContextEditorProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        className="h-56 w-full resize-none rounded-lg border border-[#e5e4e7] bg-white p-2.5 font-mono text-[11px] leading-relaxed text-[#08060d] outline-none focus:border-[#aa3bff]"
      />
      <div className="text-[10px] text-[#6b6375]">
        Characters: {value.length} · Approx tokens: {estimateTokens(value)}
      </div>
    </div>
  );
}
