import { MessageSquareQuote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/homepage";
import { reveal } from "@/lib/motion";

export function TestimonialsSection() {
  return (
    <section className="bg-brand-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Patient Stories"
          title="Stories of Care and Recovery"
        />
        {testimonials.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={`${testimonial.name}-${testimonial.quote}`} className="mv-card mv-card-soft p-6">
                <blockquote className="text-brand-text">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-brand-muted">
                  {testimonial.name}{testimonial.service ? ` · ${testimonial.service}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div {...reveal("up", 1)} className="mv-card mv-card-soft mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 px-6 py-12 text-center">
            <IconTile Icon={MessageSquareQuote} tone="primary" />
            <p className="text-sm font-medium text-brand-muted">Patient stories will be shared here with permission.</p>
          </div>
        )}
      </Container>
    </section>
  );
}
