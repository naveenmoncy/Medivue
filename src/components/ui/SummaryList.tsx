import type { ReactNode } from "react";

export function SummaryList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <dl className={`divide-y divide-brand-border ${className}`}>{children}</dl>;
}

interface SummaryRowProps {
  label: string;
  value?: string;
  fallback?: string;
}

export function SummaryRow({ label, value, fallback = "Not provided" }: SummaryRowProps) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted sm:pt-0.5">{label}</dt>
      <dd className="break-words text-sm font-medium text-brand-text">{value || fallback}</dd>
    </div>
  );
}
