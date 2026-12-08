import type { Metadata } from "next";
import { BookingPageForm } from "@/components/features/booking/BookingPageForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { bookingCopy } from "@/data/booking";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Book an Appointment | Medivue",
  description: bookingCopy.description,
};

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
