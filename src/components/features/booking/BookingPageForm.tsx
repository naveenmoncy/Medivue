"use client";

import { useId } from "react";
import { AppointmentRequestForm } from "@/components/features/booking/AppointmentRequestForm";

/** The booking form as a card on a page, with the same design as the dialog. */
export function BookingFormCard() {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] bg-brand-white ring-1 ring-brand-border brand-shadow">
      <AppointmentRequestForm variant="page" titleId={titleId} descriptionId={descriptionId} />
    </section>
  );
}

/** The /book-appointment page's form. Older links that carried ?service= or ?location= land on the same form. */
export const BookingPageForm = BookingFormCard;
