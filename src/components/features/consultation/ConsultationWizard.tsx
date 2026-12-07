"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { consultationAreaGroups, consultationSteps } from "@/data/consultation";

interface ConsultationDetails {
  areaId: string;
  message: string;
  date: string;
  timeRange: string;
  bookingForSomeoneElse: boolean;
  contactName: string;
  contactMobile: string;
  contactEmail: string;
  relationship: string;
  patientName: string;
  patientMobile: string;
}

const initialDetails: ConsultationDetails = {
  areaId: "",
  message: "",
  date: "",
  timeRange: "",
  bookingForSomeoneElse: false,
  contactName: "",
  contactMobile: "",
  contactEmail: "",
  relationship: "",
  patientName: "",
  patientMobile: "",
};

function localDateString() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function FormField({ label, children, htmlFor }: { label: string; children: ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-brand-text">{label}</label>
      {children}
    </div>
  );
}

const inputClassName = "min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20";

function ConsultationProgress({ step }: { step: number }) {
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label="Consultation request progress">
      {consultationSteps.map((label, index) => {
        const number = index + 1;
        const current = step === number;
        const complete = step > number;
        return (
          <li key={label} aria-current={current ? "step" : undefined} className="min-w-0 text-center">
            <span className={`mx-auto grid size-8 place-items-center rounded-full text-xs font-bold ${current || complete ? "bg-brand-primary text-brand-white" : "bg-brand-border text-brand-muted"}`}>
              {complete ? <Check aria-hidden="true" size={16} /> : number}
            </span>
            <span className={`mt-2 hidden text-xs sm:block ${current ? "font-semibold text-brand-primary" : "text-brand-muted"}`}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <div className="grid gap-1 border-b border-brand-border py-3 sm:grid-cols-[10rem_1fr]"><dt className="text-sm text-brand-muted">{label}</dt><dd className="break-words text-sm font-medium text-brand-text">{value || "Not provided"}</dd></div>;
}

export function ConsultationWizard() {
  const [details, setDetails] = useState(initialDetails);
  const [step, setStep] = useState(1);
  const [referenceId, setReferenceId] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dateRef.current) dateRef.current.min = localDateString();
  }, []);

  function update<K extends keyof ConsultationDetails>(key: K, value: ConsultationDetails[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
  }

  function submitStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep((current) => Math.min(current + 1, 4));
  }

  function createDemonstrationRequest() {
    const datePart = localDateString().replaceAll("-", "");
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    setReferenceId(`ONLINE-DEMO-${datePart}-${randomPart}`);
  }

  function startAgain() {
    setDetails(initialDetails);
    setStep(1);
    setReferenceId("");
  }

  const area = consultationAreaGroups.flatMap((group) => group.areas).find((item) => item.id === details.areaId);
  const patientName = details.bookingForSomeoneElse ? details.patientName : details.contactName;

  if (referenceId) {
    return (
      <section className="booking-page bg-brand-soft py-10 sm:py-14" aria-labelledby="consultation-confirmation-title">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="booking-print-document rounded-3xl border border-brand-border bg-brand-white p-6 brand-shadow sm:p-10">
            <header className="border-b border-brand-border pb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-primary">Online Consultation Request Preview</p>
              <h2 id="consultation-confirmation-title" className="mt-2 text-3xl font-semibold text-brand-text">Demonstration request created</h2>
              <p className="mt-5 inline-flex rounded-full bg-brand-secondary/30 px-4 py-2 text-xs font-bold tracking-wide text-brand-text">DEMONSTRATION ONLY — NOT SUBMITTED</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-brand-muted">Demonstration reference ID</p>
              <p className="mt-1 break-all font-mono text-base font-semibold text-brand-text sm:text-lg">{referenceId}</p>
            </header>
            <div className="mt-6 grid gap-x-10 sm:grid-cols-2">
              <section aria-labelledby="consultation-summary-heading">
                <h3 id="consultation-summary-heading" className="text-lg font-semibold text-brand-text">Request details</h3>
                <dl className="mt-2">
                  <SummaryRow label="Consultation area" value={area?.name ?? ""} />
                  <SummaryRow label="Enquiry message" value={details.message} />
                  <SummaryRow label="Preferred date" value={details.date} />
                  <SummaryRow label="Preferred time" value={details.timeRange} />
                </dl>
              </section>
              <section aria-labelledby="consultation-contact-heading" className="mt-6 sm:mt-0">
                <h3 id="consultation-contact-heading" className="text-lg font-semibold text-brand-text">People and contact</h3>
                <dl className="mt-2">
                  <SummaryRow label="Patient name" value={patientName} />
                  {details.bookingForSomeoneElse ? <><SummaryRow label="Booking person" value={details.contactName} /><SummaryRow label="Relationship" value={details.relationship} /></> : null}
                  <SummaryRow label="Mobile number" value={details.contactMobile} />
                  <SummaryRow label="Email address" value={details.contactEmail} />
                  {details.bookingForSomeoneElse && details.patientMobile ? <SummaryRow label="Patient contact" value={details.patientMobile} /> : null}
                </dl>
              </section>
            </div>
            <p className="mt-7 rounded-2xl border border-brand-secondary bg-brand-soft p-5 text-sm leading-6 text-brand-text">
              This is a demonstration request generated by the website preview. Your details have not been submitted to Medivue, and no consultation has been scheduled or confirmed.
            </p>
            <div className="no-print mt-7 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => window.print()}><Printer aria-hidden="true" className="mr-2" size={17} />Print / Save as PDF</Button>
              <Button variant="outline" onClick={startAgain}>Start another preview</Button>
            </div>
          </div>
          <p className="no-print mt-5 text-center text-xs text-brand-muted">Use your browser’s print dialog to print or choose Save as PDF. No PDF file is generated automatically.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="request-form" className="scroll-mt-28 bg-brand-soft py-12 sm:py-16" aria-labelledby="consultation-request-title">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-primary">Consultation enquiry</p>
          <h2 id="consultation-request-title" className="mt-2 text-3xl font-semibold text-brand-text sm:text-4xl">Request an Online Consultation</h2>
          <p className="mx-auto mt-3 max-w-2xl text-brand-muted">Share a few details for a demonstration request. Medivue would need to confirm suitability and arrangements.</p>
          <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-brand-secondary bg-brand-white p-4 text-left text-sm leading-6 text-brand-muted">This is a website preview. Do not enter real personal or medical information. Details entered here are not submitted to Medivue.</p>
        </div>
        <div className="rounded-3xl border border-brand-border bg-brand-white p-5 brand-shadow sm:p-8 lg:p-10">
          <ConsultationProgress step={step} />
          <div className="mt-8 border-t border-brand-border pt-7">
            {step === 1 ? (
              <form onSubmit={submitStep} className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-brand-text">What would you like to discuss?</h3>
                  <p className="mt-2 text-sm text-brand-muted">Choose an enquiry topic. This does not confirm online service availability.</p>
                </div>
                <FormField label="Consultation area" htmlFor="consultation-area">
                  <select id="consultation-area" required value={details.areaId} onChange={(event) => update("areaId", event.target.value)} className={inputClassName}>
                    <option value="">Select an area to discuss</option>
                    {consultationAreaGroups.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.areas.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                      </optgroup>
                    ))}
                  </select>
                </FormField>
                <FormField label="Short enquiry message (optional)" htmlFor="consultation-message">
                  <textarea id="consultation-message" rows={4} maxLength={400} value={details.message} onChange={(event) => update("message", event.target.value)} placeholder="Briefly tell us what you would like to discuss. Do not include medical history or sensitive health information." className={`${inputClassName} py-3`} />
                  <p className="mt-1 text-right text-xs text-brand-muted">{details.message.length}/400</p>
                </FormField>
                <div className="flex justify-end"><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 2 ? (
              <form onSubmit={submitStep} className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-brand-text">When would you prefer to talk?</h3>
                  <p className="mt-2 rounded-xl bg-brand-soft p-4 text-sm leading-6 text-brand-muted">Your preferred date and time are requests and are subject to confirmation by Medivue. These are not available appointment slots.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Preferred consultation date" htmlFor="consultation-date">
                    <input ref={dateRef} id="consultation-date" name="consultation-date" type="date" required value={details.date} onChange={(event) => update("date", event.target.value)} className={inputClassName} />
                  </FormField>
                  <FormField label="Preferred time range" htmlFor="consultation-time">
                    <select id="consultation-time" required value={details.timeRange} onChange={(event) => update("timeRange", event.target.value)} className={inputClassName}>
                      <option value="">Select a preferred range</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
                    </select>
                  </FormField>
                </div>
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(1)}>Back</Button><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 3 ? (
              <form onSubmit={submitStep} className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-brand-text">Who is this request for?</h3>
                  <p className="mt-2 text-sm text-brand-muted">Only share the contact details needed for this website preview.</p>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-brand-border p-4">
                  <input id="consultation-for-someone-else" type="checkbox" checked={details.bookingForSomeoneElse} onChange={(event) => update("bookingForSomeoneElse", event.target.checked)} className="size-4 accent-brand-primary" />
                  <label htmlFor="consultation-for-someone-else" className="text-sm font-medium text-brand-text">I am requesting this for someone else</label>
                </div>
                <fieldset className="space-y-4">
                  <legend className="mb-3 text-base font-semibold text-brand-text">{details.bookingForSomeoneElse ? "Booking person details" : "Your details (patient and booking person)"}</legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Full name" htmlFor="consultation-contact-name"><input id="consultation-contact-name" autoComplete="name" required value={details.contactName} onChange={(event) => update("contactName", event.target.value)} className={inputClassName} /></FormField>
                    <FormField label="Mobile number" htmlFor="consultation-contact-mobile"><input id="consultation-contact-mobile" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[6-9][0-9]{9}" title="Enter a valid ten-digit Indian mobile number." maxLength={10} value={details.contactMobile} onChange={(event) => update("contactMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit Indian mobile" className={inputClassName} /></FormField>
                    <FormField label="Email address (optional)" htmlFor="consultation-email"><input id="consultation-email" type="email" autoComplete="email" value={details.contactEmail} onChange={(event) => update("contactEmail", event.target.value)} className={inputClassName} /></FormField>
                    {details.bookingForSomeoneElse ? <FormField label="Relationship to patient" htmlFor="consultation-relationship"><input id="consultation-relationship" required value={details.relationship} onChange={(event) => update("relationship", event.target.value)} className={inputClassName} /></FormField> : null}
                  </div>
                </fieldset>
                {details.bookingForSomeoneElse ? (
                  <fieldset className="space-y-4">
                    <legend className="mb-3 text-base font-semibold text-brand-text">Patient details</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField label="Patient full name" htmlFor="consultation-patient-name"><input id="consultation-patient-name" required value={details.patientName} onChange={(event) => update("patientName", event.target.value)} className={inputClassName} /></FormField>
                      <FormField label="Patient contact number (optional)" htmlFor="consultation-patient-mobile"><input id="consultation-patient-mobile" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid ten-digit Indian mobile number." maxLength={10} value={details.patientMobile} onChange={(event) => update("patientMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className={inputClassName} /></FormField>
                    </div>
                  </fieldset>
                ) : null}
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(2)}>Back</Button><Button type="submit">Review Request</Button></div>
              </form>
            ) : null}

            {step === 4 ? (
              <div>
                <h3 className="text-xl font-semibold text-brand-text">Review your consultation request</h3>
                <p className="mt-2 rounded-xl bg-brand-soft p-4 text-sm leading-6 text-brand-muted">This is a website preview. No consultation request will be submitted to Medivue.</p>
                <div className="mt-6 grid gap-7 sm:grid-cols-2">
                  <section><h4 className="font-semibold text-brand-text">Consultation preferences</h4><dl className="mt-2">
                    <SummaryRow label="Consultation area" value={area?.name ?? ""} /><SummaryRow label="Enquiry message" value={details.message} /><SummaryRow label="Preferred date" value={details.date} /><SummaryRow label="Preferred time" value={details.timeRange} />
                  </dl></section>
                  <section><h4 className="font-semibold text-brand-text">People and contact</h4><dl className="mt-2">
                    <SummaryRow label="Patient name" value={patientName} />
                    {details.bookingForSomeoneElse ? <><SummaryRow label="Booking person" value={details.contactName} /><SummaryRow label="Relationship" value={details.relationship} /></> : null}
                    <SummaryRow label="Mobile number" value={details.contactMobile} /><SummaryRow label="Email address" value={details.contactEmail} />
                    {details.bookingForSomeoneElse && details.patientMobile ? <SummaryRow label="Patient contact" value={details.patientMobile} /> : null}
                  </dl></section>
                </div>
                <div className="mt-8 flex flex-col justify-between gap-3 border-t border-brand-border pt-6 sm:flex-row">
                  <Button variant="outline" onClick={() => setStep(3)}>Edit details</Button>
                  <div className="flex flex-col gap-3 sm:flex-row"><Button variant="outline" onClick={() => setStep(1)}>Edit consultation preferences</Button><Button onClick={createDemonstrationRequest}>Create Demonstration Request</Button></div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
