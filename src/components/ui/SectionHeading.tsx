interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  level?: "h1" | "h2";
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  title,
  subtitle,
  description,
  level = "h1",
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const Heading = level;
  const onDark = tone === "dark";

  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <span aria-hidden="true" className={`mv-rule mb-5 ${align === "center" ? "mx-auto" : ""}`} />
      {subtitle ? (
        <p className={`mv-eyebrow mb-3 ${onDark ? "text-brand-secondary" : "text-brand-primary"}`}>
          {subtitle}
        </p>
      ) : null}
      <Heading
        className={`text-3xl font-bold sm:text-4xl lg:text-[2.75rem] ${onDark ? "text-brand-white" : "text-brand-primary"}`}
      >
        {title}
      </Heading>
      {description ? (
        <p className={`mt-5 text-base sm:text-lg ${onDark ? "text-brand-white/80" : "text-brand-muted"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
