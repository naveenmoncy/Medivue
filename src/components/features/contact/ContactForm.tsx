"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EnquiryDetails {
  name: string;
  mobile: string;
  email: string;
  category: string;
  message: string;
}

const initialDetails: EnquiryDetails = {
  name: "",
  mobile: "",
  email: "",
  category: "",
  message: "",
};

const fieldClassName = "min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20";

export function ContactForm() {
  const [details, setDetails] = useState(initialDetails);
  const [previewShown, setPreviewShown] = useState(false);

  function update<K extends keyof EnquiryDetails>(key: K, value: EnquiryDetails[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
  }

  function showPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewShown(true);
  }

  function startAgain() {
    setDetails(initialDetails);
    setPreviewShown(false);
  }

  return (
    <section id="enquiry-form" aria-labelledby="enquiry-form-title" className="scroll-mt-24 rounded-3xl border border-brand-border bg-brand-white p-5 brand-shadow sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-primary">Customer enquiry</p>
      <h2 id="enquiry-form-title" className="mt-2 text-3xl font-semibold text-brand-text">Send an enquiry preview</h2>
      <p className="mt-3 text-sm leading-6 text-brand-muted">This is a website preview. Do not enter real personal or medical information. Your enquiry is not submitted to Medivue.</p>

      {previewShown ? (
        <div className="mt-6 rounded-2xl border border-brand-secondary bg-brand-soft p-5" role="status" aria-live="polite">
          <CheckCircle2 aria-hidden="true" className="mb-3 text-brand-primary" size={24} />
          <h3 className="font-semibold text-brand-text">Enquiry preview complete</h3>
          <p className="mt-2 text-sm leading-6 text-brand-muted">Thank you for your interest in Medivue. This is a website preview, and your enquiry has not been submitted. Please call Medivue directly for assistance.</p>
          <Button type="button" variant="outline" className="mt-5" onClick={startAgain}>Start another preview</Button>
        </div>
      ) : (
        <form onSubmit={showPreview} className="mt-6 space-y-5">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-brand-text">Full name</label>
            <input id="contact-name" name="name" autoComplete="name" required value={details.name} onChange={(event) => update("name", event.target.value)} className={fieldClassName} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-mobile" className="mb-2 block text-sm font-semibold text-brand-text">Mobile number</label>
              <input id="contact-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[6-9][0-9]{9}" title="Enter a valid ten-digit Indian mobile number." maxLength={10} placeholder="10-digit Indian mobile" value={details.mobile} onChange={(event) => update("mobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className={fieldClassName} />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-brand-text">Email address (optional)</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" value={details.email} onChange={(event) => update("email", event.target.value)} className={fieldClassName} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-category" className="mb-2 block text-sm font-semibold text-brand-text">Enquiry category</label>
            <select id="contact-category" name="category" required value={details.category} onChange={(event) => update("category", event.target.value)} className={fieldClassName}>
              <option value="">Select a category</option>
              <option>General enquiry</option>
              <option>Healthcare services</option>
              <option>Appointment enquiry</option>
              <option>Homecare enquiry</option>
              <option>Online consultation enquiry</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-brand-text">Message</label>
            <textarea id="contact-message" name="message" required maxLength={1000} rows={5} value={details.message} onChange={(event) => update("message", event.target.value)} placeholder="Briefly describe your enquiry. Do not include medical history or sensitive health information." className={`${fieldClassName} py-3`} />
            <p className="mt-1 text-right text-xs text-brand-muted">{details.message.length}/1000</p>
          </div>
          <Button type="submit">Preview enquiry</Button>
        </form>
      )}
    </section>
  );
}
