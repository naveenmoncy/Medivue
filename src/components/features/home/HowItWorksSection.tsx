import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { careSteps } from "@/data/homepage";

export function HowItWorksSection() {
  return (
    <section className="bg-brand-soft py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Getting Started"
          title="Getting Started Is Simple"
          description="A few clear steps can help you explore your options and learn what comes next."
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {careSteps.map(({ title, description, Icon }, index) => (
            <li key={title} className="relative rounded-2xl border border-brand-border bg-brand-white p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-full bg-brand-secondary/25 text-brand-primary">
                  <Icon aria-hidden="true" size={23} strokeWidth={1.7} />
                </span>
                <span className="font-mono text-sm font-medium text-brand-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-brand-text">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">{description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex justify-center">
          <Button href="/book-appointment">Book an Appointment</Button>
        </div>
      </Container>
    </section>
  );
}
