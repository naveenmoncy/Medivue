import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { careSteps } from "@/data/homepage";
import { reveal } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

export function HowItWorksSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10 opacity-60" />
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Getting Started"
          title="Getting Started Is Simple"
          description="Four simple steps from your first call to your first session."
        />
        <ol className="relative mt-16 grid gap-12 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
          <span aria-hidden="true" className="mv-line absolute left-[12%] right-[12%] top-8 hidden xl:block" />
          {careSteps.map(({ title, description, Icon }, index) => (
            <li key={title} {...reveal("up", index)} className="relative text-center">
              <span className="relative mx-auto block w-fit">
                <span className={`mv-icon mx-auto h-16 w-[4.5rem] ring-8 ring-brand-white ${index % 2 === 0 ? "mv-icon-primary" : "bg-brand-secondary text-brand-primary"}`}>
                  <Icon aria-hidden="true" size={26} strokeWidth={1.7} />
                </span>
                <span className="absolute -right-4 -top-3 grid size-8 place-items-center rounded-full bg-brand-white font-heading text-xs font-bold text-brand-primary shadow-[0_6px_16px_-6px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] ring-1 ring-brand-border">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-7 text-lg font-bold text-brand-primary">{title}</h3>
              <p className="mx-auto mt-2 max-w-60 text-sm leading-6 text-brand-muted">{description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex justify-center">
          <BookingTrigger>Book an Appointment</BookingTrigger>
        </div>
      </Container>
    </section>
  );
}
