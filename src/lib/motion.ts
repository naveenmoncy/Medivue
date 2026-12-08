import type { CSSProperties } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale";

/** Spread onto an element so it fades in when scrolled into view; `delay` is a stagger step (0–5). */
export function reveal(variant: RevealVariant = "up", delay = 0) {
  // The observer can mark streamed markup visible before React hydrates it; that diff is expected.
  const base = { "data-reveal": variant, suppressHydrationWarning: true } as const;
  return delay > 0 ? { ...base, "data-reveal-delay": String(Math.min(delay, 5)) } : base;
}

/** Inline style for an element with the `mv-enter` class: delays its entrance animation. */
export function enterDelay(delayMs: number): CSSProperties {
  return { "--enter-delay": `${delayMs}ms` } as CSSProperties;
}
