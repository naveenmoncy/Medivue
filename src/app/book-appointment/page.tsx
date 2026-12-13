import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { BookingPageForm } from "@/components/features/booking/BookingPageForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { siteImages } from "@/data/images";

export const metadata: Metadata = pageMetadata({
  title: "Book a Physiotherapy Appointment",
  description:
    "Request an appointment with Medivue International: a clinic visit, a home visit for selected services or an online consultation, where available. The team confirms by phone.",
  path: "/book-appointment",
});

// The same form as the booking dialog, for visitors who arrive here directly or open a booking link in a new tab.
export default function BookAppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointments"
        crumb="Book an Appointment"
        title="Book an Appointment"
        description="No calendars or time slots to work through: tell us what you need, and the Medivue team will contact you to discuss availability and arrange your appointment."
        image={{ ...siteImages.homepageHero, caption: "Illustrative stock photo." }}
      />
      <div className="relative isolate overflow-hidden bg-brand-soft py-12 sm:py-16">
        <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
        <Container>
          <BookingPageForm />
        </Container>
      </div>
    </>
  );
}
