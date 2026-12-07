import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { BookingWizard } from "@/components/features/booking/BookingWizard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Book an Appointment | Medivue",
  description: "Choose your preferred care option and provide details to begin an appointment request preview.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <section className="bg-brand-soft py-12 sm:py-16">
        <Container>
          <SectionHeading
            level="h1"
            subtitle="Appointment Request Preview"
            title="Book an Appointment"
            description="Choose your preferred care option and provide your details to begin your appointment request. This website preview does not submit or confirm appointments."
          />
          <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-brand-secondary bg-brand-white p-4 text-center text-sm leading-6 text-brand-muted">
            This is a website preview. Do not enter real personal or medical information. Details entered here are not submitted to Medivue.
          </p>
          <p className="mt-4 text-center text-sm text-brand-muted">Need assistance? <a href={siteConfig.phoneHref} className="font-semibold text-brand-primary underline-offset-4 hover:underline">Call Medivue at {siteConfig.phone}</a>.</p>
        </Container>
      </section>
      <BookingWizard />
    </>
  );
}
