import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";

export interface LegalSection {
  title: string;
  paragraphs: readonly string[];
}

interface LegalDocumentProps {
  idPrefix: string;
  draftNotice: string;
  sections: readonly LegalSection[];
}

function sectionId(idPrefix: string, title: string) {
  return `${idPrefix}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

// Numbered legal text with an "on this page" list, shared by the privacy and terms drafts.
export function LegalDocument({ idPrefix, draftNotice, sections }: LegalDocumentProps) {
  return (
    <Section tone="white">
      <Container className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
          <p className="mv-eyebrow text-[0.68rem] text-brand-primary">On this page</p>
          <ol className="mt-4 space-y-1">
            {sections.map((section, index) => (
              <li key={section.title}>
                <a
                  href={`#${sectionId(idPrefix, section.title)}`}
                  className="flex items-baseline gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <span aria-hidden="true" className="font-heading text-xs font-bold text-brand-primary/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl">
          <Notice tone="urgent" title="Draft — not approved">
            {draftNotice}
          </Notice>
          <div className="mt-10 space-y-10">
            {sections.map((section, index) => {
              const id = sectionId(idPrefix, section.title);
              return (
                <section key={section.title} id={id} aria-labelledby={`${id}-title`} className="grid scroll-mt-32 gap-3 sm:grid-cols-[3.5rem_1fr]">
                  <span aria-hidden="true" className="font-heading text-2xl font-bold text-brand-primary/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 id={`${id}-title`} className="text-2xl font-bold text-brand-primary">{section.title}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-base leading-7 text-brand-muted">{paragraph}</p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
