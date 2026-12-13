import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoogleReviewsPanel } from "@/components/features/testimonials/GoogleReviewsPanel";
import { TestimonialCard } from "@/components/features/testimonials/TestimonialCard";
import { TestimonialsEmptyState } from "@/components/features/testimonials/TestimonialsEmptyState";
import { getTestimonials } from "@/lib/content/api";
import { reveal } from "@/lib/motion";

const HOMEPAGE_LIMIT = 4;

// Patient testimonials from the content provider (src/lib/content), beside the Google Reviews panel.
// With no approved testimonials, the "Patient experiences coming soon" panel takes their place.
export async function TestimonialsSection() {
  const { items } = await getTestimonials();
  const testimonials = items.slice(0, HOMEPAGE_LIMIT);

  return (
    <section aria-labelledby="testimonials-title" className="bg-brand-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          level="h2"
          id="testimonials-title"
          subtitle="Patient Testimonials"
          title="Stories of Care and Recovery"
          description="Experiences shared by the people Medivue cares for, published only with their permission or through Google Reviews."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-stretch">
          <div {...reveal("up")}>
            {testimonials.length ? (
              <ul className="grid gap-5 sm:grid-cols-2">
                {testimonials.map((testimonial) => (
                  <li key={testimonial.id} className="flex">
                    <TestimonialCard testimonial={testimonial} />
                  </li>
                ))}
              </ul>
            ) : (
              <TestimonialsEmptyState />
            )}
          </div>
          <div {...reveal("up", 1)} className="flex">
            <GoogleReviewsPanel className="w-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}
