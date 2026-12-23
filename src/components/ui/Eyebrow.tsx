import { cn } from "@/lib/utils";

interface EyebrowProps {
  index?: string;
  label: string;
  className?: string;
}

export function Eyebrow({ index, label, className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary",
        className
      )}
    >
      <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
      {index ? <span className="text-accent-bright">{index}</span> : null}
      <span>{label}</span>
    </div>
  );
}
