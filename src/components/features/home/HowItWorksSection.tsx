import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { careSteps } from "@/data/homepage";
import { reveal } from "@/lib/motion";

export function HowItWorksSection() {
  return (
    <section className="bg-brand-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Getting Started"
          title="Getting Started Is Simple"
          description="Four simple steps from your first call to your first session."
        />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 bg-brand-border xl:block" />
          {careSteps.map(({ title, description, Icon }, index) => (
            <li key={title} {...reveal("up", index)} className="relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-brand-primary text-brand-white ring-8 ring-brand-white">
                <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
                <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-brand-secondary font-heading text-xs font-bold text-brand-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-6 text-lg font-bold text-brand-primary">{title}</h3>
              <p className="mx-auto mt-2 max-w-60 text-sm leading-6 text-brand-muted">{description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex justify-center">
          <Button href="/book-appointment">Book an Appointment</Button>
        </div>
      </Container>
    </section>
  );
}
