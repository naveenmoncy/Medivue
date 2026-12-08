import type { HTMLAttributes, ReactNode } from "react";

type SectionTone = "white" | "soft" | "tint" | "primary";
type SectionPadding = "default" | "compact" | "none";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  /** Draws the faint diagonal brand strokes behind the content. */
  watermark?: boolean;
  padding?: SectionPadding;
  children: ReactNode;
}

const toneClassName: Record<SectionTone, string> = {
  white: "bg-brand-white",
  soft: "bg-brand-soft",
  tint: "mv-tint",
  primary: "bg-brand-primary text-brand-white",
};

const paddingClassName: Record<SectionPadding, string> = {
  default: "py-16 sm:py-20 lg:py-28",
  compact: "py-10 sm:py-14",
  none: "",
};

export function Section({ tone = "white", watermark = false, padding = "default", className = "", children, ...props }: SectionProps) {
  const dark = tone === "primary";

  return (
    <section
      className={`${watermark ? "relative isolate overflow-hidden" : ""} ${toneClassName[tone]} ${paddingClassName[padding]} ${className}`}
      {...props}
    >
      {watermark ? <div aria-hidden="true" className={`${dark ? "mv-watermark-light" : "mv-watermark"} absolute inset-0 -z-10`} /> : null}
      {children}
    </section>
  );
}
