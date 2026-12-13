import { MarkedText } from "@/components/ui/MarkedText";

interface SectionHeadingProps {
  title: string;
  /** Spaced-caps line above the title, e.g. "YOU ARE WARMLY INVITED TO THE". */
  subtitle?: string;
  /** Spaced-caps Citrus Green line under the title, e.g. "EVERY WOMAN. EVERY STAGE. EVERY STEP." */
  strapline?: string;
  description?: string;
  level?: "h1" | "h2";
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Set the title in wide capitals, as the section titles on the services sheet. */
  uppercase?: boolean;
  /** Draw the slanted green marker under the title's last word, as in the homepage banner. */
  marked?: boolean;
  /** Id for the heading element, for a section's aria-labelledby. */
  id?: string;
}

export function SectionHeading({
  title,
  subtitle,
  strapline,
  description,
  level = "h1",
  align = "center",
  tone = "light",
  uppercase = false,
  marked = true,
  id,
}: SectionHeadingProps) {
  const Heading = level;
  const onDark = tone === "dark";
  const centered = align === "center";

  return (
    <div data-reveal="up" suppressHydrationWarning className={`max-w-3xl ${centered ? "mx-auto text-center" : "text-left"}`}>
      <span aria-hidden="true" className={`mv-rule mb-5 ${centered ? "mx-auto" : ""}`} />
      {subtitle ? (
        <p className={`mv-eyebrow mb-4 ${onDark ? "text-brand-secondary" : "text-brand-primary"}`}>
          {subtitle}
        </p>
      ) : null}
      <Heading
        id={id}
        className={`font-bold leading-[1.12] ${uppercase ? "text-[1.75rem] uppercase tracking-[0.04em] sm:text-4xl lg:text-[2.5rem]" : "text-[1.9rem] sm:text-4xl lg:text-[2.75rem]"} ${onDark ? "text-brand-white" : "text-brand-primary"}`}
      >
        {marked ? <MarkedText text={title} light={onDark} /> : title}
      </Heading>
      {strapline ? (
        <p className="mv-eyebrow mt-4 text-brand-secondary">
          {strapline}
        </p>
      ) : null}
      {description ? (
        <p className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${centered ? "mx-auto max-w-2xl" : "max-w-xl"} ${onDark ? "text-brand-white/85" : "text-brand-muted"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
