import { FlaskConical } from "lucide-react";

interface DemoBadgeProps {
  label?: string;
  /** "light" for white or soft backgrounds, "dark" for blue ones. */
  tone?: "light" | "dark";
  className?: string;
}

// Marks demonstration content (example events, articles and placeholders) wherever it appears.
export function DemoBadge({ label = "Demo content", tone = "light", className = "" }: DemoBadgeProps) {
  const colours = tone === "dark" ? "border-white/40 bg-white/10 text-brand-white" : "border-brand-secondary bg-brand-secondary-soft text-brand-primary";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-heading text-[0.62rem] font-bold uppercase leading-none tracking-[0.14em] ${colours} ${className}`}>
      <FlaskConical aria-hidden="true" size={12} className="shrink-0" />
      {label}
    </span>
  );
}
