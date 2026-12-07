import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging, medivueApproach } from "@/data/brand";

export function BrandApproachSection() {
  return (
    <section className="mv-chevrons relative isolate overflow-hidden py-20 text-brand-white sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            level="h2"
            align="left"
            tone="dark"
            subtitle="The Medivue Approach"
            title={brandMessaging.positioning}
            description="Personalised care and rehabilitation grounded in four principles."
          />
          <ol className="grid gap-px overflow-hidden rounded-3xl bg-brand-white/15 sm:grid-cols-2">
            {medivueApproach.map((item, index) => (
              <li key={item.title} className="bg-brand-primary p-6 sm:p-7">
                <span className="font-heading text-3xl font-bold text-brand-secondary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-bold text-brand-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-white/80">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
