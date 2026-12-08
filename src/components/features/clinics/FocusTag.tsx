interface FocusTagProps {
  name: string;
  label?: string;
  className?: string;
}

// A clinic's primary focus: a White Smoke panel with a Citrus Green edge, used on the
// directory card and in the clinic page banner.
export function FocusTag({ name, label = "Primary focus", className = "" }: FocusTagProps) {
  return (
    <p className={`inline-flex flex-col gap-0.5 border-l-[3px] border-brand-secondary bg-brand-white-smoke py-2 pl-3 pr-4 ${className}`}>
      <span className="mv-eyebrow text-[0.6rem] leading-4 text-brand-muted">{label}</span>
      <span className="font-heading text-sm font-bold leading-5 text-brand-primary">{name}</span>
    </p>
  );
}
