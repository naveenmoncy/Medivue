import type { Metadata } from "next";
import Link from "next/link";
import { BookingWizard } from "@/components/features/booking/BookingWizard";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Book an Appointment | Medivue",
  description: "Request a clinic visit or a home visit with Medivue. The team confirms your appointment by phone.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointments"
        crumb="Book an Appointment"
        title="Book an Appointment"
        description="Choose a clinic visit or a home visit, tell us what you need, and the Medivue team will confirm your appointment by phone."
        image={{ ...siteImages.homepageHero, caption: "Illustrative stock photo." }}
      >
        <Notice surface="white" className="max-w-2xl">
          Online requests are not yet connected to our booking desk: this form prepares a request summary for you. To book right away, contact Medivue.
        </Notice>
        <p className="mt-4 text-sm text-brand-muted">
          Prefer to talk?{" "}
          <Link href="/contact" className="font-semibold text-brand-primary underline-offset-4 hover:underline">
            Contact Medivue
          </Link>
          .
        </p>
      </PageHero>
      <BookingWizard />
    </>
  );
}
