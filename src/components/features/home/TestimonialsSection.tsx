import { MessageSquareQuote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/homepage";
import { reveal } from "@/lib/motion";

export function TestimonialsSection() {
  return (
    <section className="bg-brand-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Patient Stories"
          title="Stories of Care and Recovery"
        />
        {testimonials.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={`${testimonial.name}-${testimonial.quote}`} className="rounded-2xl border border-brand-border bg-brand-soft p-6">
                <blockquote className="text-brand-text">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-brand-muted">
                  {testimonial.name}{testimonial.service ? ` · ${testimonial.service}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div {...reveal("up", 1)} className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-brand-border bg-brand-soft px-6 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-brand-primary text-brand-white">
              <MessageSquareQuote aria-hidden="true" size={23} />
            </span>
            <p className="text-sm font-medium text-brand-muted">Patient stories will be shared here with permission.</p>
          </div>
        )}
      </Container>
    </section>
  );
}
