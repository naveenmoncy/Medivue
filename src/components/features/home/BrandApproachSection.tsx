import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging, medivueApproach } from "@/data/brand";
import { reveal } from "@/lib/motion";

export function BrandApproachSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-primary-soft py-20 sm:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="The Medivue Approach"
            title={brandMessaging.positioning}
            description="Personalised care and rehabilitation grounded in four principles."
          />
          <ol className="grid gap-4 sm:grid-cols-2">
            {medivueApproach.map((item, index) => (
              <li key={item.title} {...reveal("up", index)} className="rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border sm:p-7">
                <span className="inline-block border-b-4 border-brand-secondary pb-1 font-heading text-3xl font-bold text-brand-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-bold text-brand-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
