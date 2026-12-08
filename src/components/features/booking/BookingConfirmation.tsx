"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MedivueLogo } from "@/components/layout/MedivueLogo";
import { Notice } from "@/components/ui/Notice";
import { SummaryList, SummaryRow } from "@/components/ui/SummaryList";
import { siteConfig } from "@/config/site";
import type { BookingDetails } from "@/components/features/booking/BookingWizard";

interface BookingConfirmationProps {
  details: BookingDetails;
  referenceId: string;
  onStartAgain: () => void;
}

export function BookingConfirmation({ details, referenceId, onStartAgain }: BookingConfirmationProps) {
  const appointmentLocation = details.appointmentType === "clinic"
    ? details.clinicSlug
      ? details.clinicName
      : "Clinic to be confirmed with Medivue (not selected or confirmed)"
    : `${details.addressBuilding}, ${details.addressStreet}, ${details.addressCity}, ${details.addressDistrict}, ${details.addressState} – ${details.pinCode}${details.landmark ? ` (Landmark: ${details.landmark})` : ""}`;

  return (
    <section className="booking-page relative isolate overflow-hidden bg-brand-soft py-12 sm:py-16">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="booking-print-document rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border brand-shadow sm:p-10">
          <header className="flex flex-col gap-6 border-b border-brand-border pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <MedivueLogo className="w-24" />
              <p className="mv-eyebrow mt-5 text-brand-primary">Appointment request</p>
              <h2 className="mt-2 text-3xl font-bold text-brand-primary">Your request summary</h2>
            </div>
            <div className="sm:text-right">
              <span className="mv-pill">Not sent yet · Call to confirm</span>
              <p className="mv-eyebrow mt-4 text-[0.62rem] text-brand-muted">Request reference</p>
              <p className="mt-1 break-all font-mono text-lg font-semibold text-brand-text">{referenceId}</p>
            </div>
          </header>

          <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            <section aria-labelledby="confirmation-appointment-heading">
              <h3 id="confirmation-appointment-heading" className="font-heading text-base font-bold text-brand-primary">Appointment details</h3>
              <SummaryList className="mt-2">
                <SummaryRow label="Appointment type" value={details.appointmentType === "clinic" ? "Clinic appointment request" : "Home visit request"} />
                <SummaryRow label="Healthcare service" value={details.serviceName} />
                <SummaryRow label={details.appointmentType === "clinic" ? "Clinic location" : "Home visit address"} value={appointmentLocation} />
                <SummaryRow label="Preferred date" value={details.date} />
                <SummaryRow label="Preferred time" value={details.timeRange} />
              </SummaryList>
            </section>
            <section aria-labelledby="confirmation-people-heading">
              <h3 id="confirmation-people-heading" className="font-heading text-base font-bold text-brand-primary">Contact details</h3>
              <SummaryList className="mt-2">
                <SummaryRow label="Patient name" value={details.patientName} />
                {details.bookingForSomeoneElse ? <SummaryRow label="Booking person" value={`${details.contactName} (${details.relationship})`} /> : null}
                <SummaryRow label="Booking contact mobile" value={details.contactMobile} />
                {details.contactEmail ? <SummaryRow label="Email" value={details.contactEmail} /> : null}
                {details.bookingForSomeoneElse && details.patientMobile ? <SummaryRow label="Patient contact number" value={details.patientMobile} /> : null}
              </SummaryList>
            </section>
          </div>

          <Notice className="mt-7">
            This summary has not been sent to Medivue yet. To confirm your appointment, call {siteConfig.phone} and quote the reference above. The team confirms the clinic, the professional and the time with you.
          </Notice>
          <div className="no-print mt-7 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => window.print()}>
              <Printer aria-hidden="true" size={17} />
              Print / Save as PDF
            </Button>
            <Button variant="outline" onClick={onStartAgain}>Start a new request</Button>
          </div>
          <p className="mt-7 border-t border-brand-border pt-4 text-xs leading-5 text-brand-muted">
            {siteConfig.company} · {siteConfig.phone} · Managed by {siteConfig.managedBy}
          </p>
        </div>
        <p className="no-print mt-5 text-center text-xs text-brand-muted">Use your browser’s print dialog to print or choose Save as PDF. No PDF file is generated automatically.</p>
      </div>
    </section>
  );
}
