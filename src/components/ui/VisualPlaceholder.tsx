import type { LucideIcon } from "lucide-react";

interface VisualPlaceholderProps {
  Icon: LucideIcon;
  label: string;
  tone?: "green" | "blue";
  className?: string;
}

export function VisualPlaceholder({
  Icon,
  label,
  tone = "green",
  className = "",
}: VisualPlaceholderProps) {
  const toneStyles =
    tone === "blue"
      ? "bg-brand-primary/10 text-brand-primary"
      : "bg-brand-secondary/25 text-brand-primary";

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative isolate grid min-h-60 place-items-center overflow-hidden rounded-3xl border border-brand-border ${toneStyles} ${className}`}
    >
      <div aria-hidden="true" className="home-visual-pattern absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-primary/15 sm:size-64"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-primary/20 sm:size-44"
      />
      <div className="relative flex flex-col items-center gap-3 text-center">
        <span className="grid size-20 place-items-center rounded-full border border-brand-white/80 bg-brand-white/80 brand-shadow sm:size-24">
          <Icon aria-hidden="true" size={38} strokeWidth={1.5} />
        </span>
        <span className="max-w-48 text-sm font-medium text-brand-text">{label}</span>
      </div>
    </div>
  );
}
