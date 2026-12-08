import { ArrowRight, House } from "lucide-react";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";

/**
 * Home visits go through the same appointment request as everything else: the team confirms coverage for
 * the visitor's area when they call, so no postcode format is assumed.
 */
export function HomecareAvailabilityChecker() {
  return (
    <section id="homecare-availability" className="relative isolate scroll-mt-28 overflow-hidden bg-brand-soft py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <div className="mx-auto max-w-3xl mv-card p-6 brand-shadow sm:p-8 lg:p-10">
          <div className="flex items-start gap-4">
            <IconTile Icon={House} tone="primary" size="lg" />
            <div>
              <p className="mv-eyebrow text-brand-primary">Home visits</p>
              <h2 className="mt-2 text-2xl font-bold text-brand-primary sm:text-3xl">Request a home visit</h2>
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-brand-muted sm:text-base">
            Selected services may be available at home. Send a request with the service you need and your area, and the Medivue
            team will contact you to confirm whether a home visit is possible and arrange a time.
          </p>
          <BookingTrigger className="mt-7 w-full sm:w-auto">
            Request a Home Visit <ArrowRight aria-hidden="true" size={16} />
          </BookingTrigger>
        </div>
      </Container>
    </section>
  );
}
