interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  level?: "h1" | "h2";
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  description,
  level = "h1",
  align = "center",
}: SectionHeadingProps) {
  const Heading = level;

  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      {subtitle ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
          {subtitle}
        </p>
      ) : null}
      <Heading className="text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base text-brand-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
