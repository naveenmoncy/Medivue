"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fieldClassName, FormField } from "@/components/ui/Field";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";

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

const categories = [
  "General enquiry",
  "Healthcare services",
  "Appointment enquiry",
  "Homecare enquiry",
  "Online consultation enquiry",
  "Other",
];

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
    <section id="enquiry-form" aria-labelledby="enquiry-form-title" className="scroll-mt-28 rounded-3xl bg-brand-white p-5 ring-1 ring-brand-border brand-shadow sm:p-8">
      <span aria-hidden="true" className="mv-rule mb-4" />
      <p className="mv-eyebrow text-brand-primary">Enquiries</p>
      <h2 id="enquiry-form-title" className="mt-2 text-3xl font-bold text-brand-primary">Send us an enquiry</h2>
      <Notice className="mt-5">
        The enquiry form is not yet connected to our inbox. For an immediate response, please call Medivue. Do not include medical history here.
      </Notice>

      {previewShown ? (
        <div className="mt-6 rounded-2xl bg-brand-soft p-6 ring-1 ring-brand-border" role="status" aria-live="polite">
          <IconTile Icon={CheckCircle2} tone="primary" />
          <h3 className="mt-4 text-xl font-bold text-brand-primary">Thank you for your enquiry</h3>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            Your enquiry has not been sent yet, as the form is not connected to our inbox. Call Medivue to speak with the team right away.
          </p>
          <Button type="button" variant="outline" className="mt-5" onClick={startAgain}>
            Start again
          </Button>
        </div>
      ) : (
        <form onSubmit={showPreview} className="mt-6 space-y-5">
          <FormField label="Full name" htmlFor="contact-name">
            <input id="contact-name" name="name" autoComplete="name" required value={details.name} onChange={(event) => update("name", event.target.value)} className={fieldClassName} />
          </FormField>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Mobile number" htmlFor="contact-mobile">
              <input
                id="contact-mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                pattern="[6-9][0-9]{9}"
                title="Enter a valid ten-digit Indian mobile number."
                maxLength={10}
                placeholder="10-digit Indian mobile"
                value={details.mobile}
                onChange={(event) => update("mobile", event.target.value.replace(/\D/g, "").slice(0, 10))}
                className={fieldClassName}
              />
            </FormField>
            <FormField label="Email address" htmlFor="contact-email" optional>
              <input id="contact-email" name="email" type="email" autoComplete="email" value={details.email} onChange={(event) => update("email", event.target.value)} className={fieldClassName} />
            </FormField>
          </div>
          <FormField label="Enquiry category" htmlFor="contact-category">
            <select id="contact-category" name="category" required value={details.category} onChange={(event) => update("category", event.target.value)} className={fieldClassName}>
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Message" htmlFor="contact-message" hint={`${details.message.length}/1000 characters`}>
            <textarea
              id="contact-message"
              name="message"
              required
              maxLength={1000}
              rows={5}
              value={details.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder="Briefly describe your enquiry. Do not include medical history or sensitive health information."
              aria-describedby="contact-message-hint"
              className={`${fieldClassName} py-3`}
            />
          </FormField>
          <Button type="submit">Review enquiry</Button>
        </form>
      )}
    </section>
  );
}
