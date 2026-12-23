import { cn } from "@/lib/utils";

interface TagProps {
  label: string;
  tone?: "neutral" | "accent";
  className?: string;
}

export function Tag({ label, tone = "neutral", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] border px-2.5 py-1 font-mono text-[11px] tracking-[0.04em]",
        tone === "accent"
          ? "border-line-accent bg-accent/10 text-accent-bright"
          : "border-line bg-white/[0.025] text-ink-secondary",
        className
      )}
    >
      {label}
    </span>
  );
}
