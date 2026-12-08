"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MedivueLogo } from "@/components/layout/MedivueLogo";
import { CheckboxField, fieldClassName, FormField } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { Stepper } from "@/components/ui/Stepper";
import { SummaryList, SummaryRow } from "@/components/ui/SummaryList";
import { siteConfig } from "@/config/site";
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

const previewNotice = "Share only the contact details we need to call you back. Please do not include medical history or sensitive health information here.";

function localDateString() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function StepHeader({ step, title, children }: { step: number; title: string; children?: ReactNode }) {
  return (
    <div>
      <p className="mv-eyebrow text-[0.68rem] text-brand-primary">
        Step {step} of {consultationSteps.length}
      </p>
      <h3 className="mt-2 text-2xl font-bold text-brand-primary">{title}</h3>
      {children}
    </div>
  );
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

  const requestRows = (
    <>
      <SummaryRow label="Consultation area" value={area?.name} />
      <SummaryRow label="Enquiry message" value={details.message} />
      <SummaryRow label="Preferred date" value={details.date} />
      <SummaryRow label="Preferred time" value={details.timeRange} />
    </>
  );

  const contactRows = (
    <>
      <SummaryRow label="Patient name" value={patientName} />
      {details.bookingForSomeoneElse ? <><SummaryRow label="Booking person" value={details.contactName} /><SummaryRow label="Relationship" value={details.relationship} /></> : null}
      <SummaryRow label="Mobile number" value={details.contactMobile} />
      <SummaryRow label="Email address" value={details.contactEmail} />
      {details.bookingForSomeoneElse && details.patientMobile ? <SummaryRow label="Patient contact" value={details.patientMobile} /> : null}
    </>
  );

  if (referenceId) {
    return (
      <section className="booking-page relative isolate overflow-hidden bg-brand-soft py-12 sm:py-16" aria-labelledby="consultation-confirmation-title">
        <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="booking-print-document rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border brand-shadow sm:p-10">
            <header className="flex flex-col gap-6 border-b border-brand-border pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <MedivueLogo className="w-24" />
                <p className="mv-eyebrow mt-5 text-brand-primary">Online consultation request</p>
                <h2 id="consultation-confirmation-title" className="mt-2 text-3xl font-bold text-brand-primary">Your request summary</h2>
              </div>
              <div className="sm:text-right">
                <span className="mv-pill">Not sent yet · Call to confirm</span>
                <p className="mv-eyebrow mt-4 text-[0.62rem] text-brand-muted">Request reference</p>
                <p className="mt-1 break-all font-mono text-lg font-semibold text-brand-text">{referenceId}</p>
              </div>
            </header>
            <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <section aria-labelledby="consultation-summary-heading">
                <h3 id="consultation-summary-heading" className="font-heading text-base font-bold text-brand-primary">Request details</h3>
                <SummaryList className="mt-2">{requestRows}</SummaryList>
              </section>
              <section aria-labelledby="consultation-contact-heading">
                <h3 id="consultation-contact-heading" className="font-heading text-base font-bold text-brand-primary">People and contact</h3>
                <SummaryList className="mt-2">{contactRows}</SummaryList>
              </section>
            </div>
            <Notice className="mt-7">
              This summary has not been sent to Medivue yet. To arrange your consultation, call {siteConfig.phone} and quote the reference above. The team confirms suitability and a time with you.
            </Notice>
            <div className="no-print mt-7 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => window.print()}>
                <Printer aria-hidden="true" size={17} />
                Print / Save as PDF
              </Button>
              <Button variant="outline" onClick={startAgain}>Start a new request</Button>
            </div>
            <p className="mt-7 border-t border-brand-border pt-4 text-xs leading-5 text-brand-muted">
              {siteConfig.name} · {siteConfig.phone} · Managed by {siteConfig.managedBy}
            </p>
          </div>
          <p className="no-print mt-5 text-center text-xs text-brand-muted">Use your browser’s print dialog to print or choose Save as PDF. No PDF file is generated automatically.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="request-form" className="relative isolate scroll-mt-28 overflow-hidden bg-brand-soft py-16 sm:py-20" aria-labelledby="consultation-request-title">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span aria-hidden="true" className="mv-rule mx-auto mb-5" />
          <p className="mv-eyebrow text-brand-primary">Consultation enquiry</p>
          <h2 id="consultation-request-title" className="mt-3 text-3xl font-bold text-brand-primary sm:text-4xl">Request an online consultation</h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-muted">Tell us what you would like to discuss and when suits you. The Medivue team confirms suitability and a time with you by phone.</p>
          <Notice surface="white" className="mx-auto mt-6 max-w-3xl text-left">{previewNotice}</Notice>
        </div>
        <div className="rounded-3xl bg-brand-white p-5 ring-1 ring-brand-border brand-shadow sm:p-8 lg:p-10">
          <Stepper steps={consultationSteps} current={step} label="Consultation request progress" />
          <div className="mt-8 border-t border-brand-border pt-8">
            {step === 1 ? (
              <form onSubmit={submitStep} className="space-y-6">
                <StepHeader step={1} title="What would you like to discuss?">
                  <p className="mt-2 text-sm text-brand-muted">Choose the area you would like to discuss.</p>
                </StepHeader>
                <FormField label="Consultation area" htmlFor="consultation-area">
                  <select id="consultation-area" required value={details.areaId} onChange={(event) => update("areaId", event.target.value)} className={fieldClassName}>
                    <option value="">Select an area to discuss</option>
                    {consultationAreaGroups.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.areas.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                      </optgroup>
                    ))}
                  </select>
                </FormField>
                <FormField label="Short enquiry message" optional htmlFor="consultation-message" hint={`${details.message.length}/400 characters`}>
                  <textarea
                    id="consultation-message"
                    rows={4}
                    maxLength={400}
                    value={details.message}
                    onChange={(event) => update("message", event.target.value)}
                    placeholder="Briefly tell us what you would like to discuss. Do not include medical history or sensitive health information."
                    aria-describedby="consultation-message-hint"
                    className={`${fieldClassName} py-3`}
                  />
                </FormField>
                <div className="flex justify-end"><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 2 ? (
              <form onSubmit={submitStep} className="space-y-6">
                <StepHeader step={2} title="When would you prefer to talk?">
                  <Notice className="mt-4">Your preferred date and time are a request. The team confirms the final slot with you.</Notice>
                </StepHeader>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Preferred consultation date" htmlFor="consultation-date">
                    <input ref={dateRef} id="consultation-date" name="consultation-date" type="date" required value={details.date} onChange={(event) => update("date", event.target.value)} className={fieldClassName} />
                  </FormField>
                  <FormField label="Preferred time range" htmlFor="consultation-time">
                    <select id="consultation-time" required value={details.timeRange} onChange={(event) => update("timeRange", event.target.value)} className={fieldClassName}>
                      <option value="">Select a preferred range</option><option>Morning</option><option>Afternoon</option><option>Evening</option>
                    </select>
                  </FormField>
                </div>
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(1)}>Back</Button><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 3 ? (
              <form onSubmit={submitStep} className="space-y-6">
                <StepHeader step={3} title="Who is this request for?">
                  <p className="mt-2 text-sm text-brand-muted">Share only the contact details we need to reach you.</p>
                </StepHeader>
                <CheckboxField id="consultation-for-someone-else" label="I am requesting this for someone else" checked={details.bookingForSomeoneElse} onChange={(event) => update("bookingForSomeoneElse", event.target.checked)} />
                <fieldset className="space-y-4">
                  <legend className="mb-3 font-heading text-base font-bold text-brand-primary">{details.bookingForSomeoneElse ? "Booking person details" : "Your details (patient and booking person)"}</legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Full name" htmlFor="consultation-contact-name"><input id="consultation-contact-name" autoComplete="name" required value={details.contactName} onChange={(event) => update("contactName", event.target.value)} className={fieldClassName} /></FormField>
                    <FormField label="Mobile number" htmlFor="consultation-contact-mobile"><input id="consultation-contact-mobile" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[6-9][0-9]{9}" title="Enter a valid ten-digit Indian mobile number." maxLength={10} value={details.contactMobile} onChange={(event) => update("contactMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit Indian mobile" className={fieldClassName} /></FormField>
                    <FormField label="Email address" optional htmlFor="consultation-email"><input id="consultation-email" type="email" autoComplete="email" value={details.contactEmail} onChange={(event) => update("contactEmail", event.target.value)} className={fieldClassName} /></FormField>
                    {details.bookingForSomeoneElse ? <FormField label="Relationship to patient" htmlFor="consultation-relationship"><input id="consultation-relationship" required value={details.relationship} onChange={(event) => update("relationship", event.target.value)} className={fieldClassName} /></FormField> : null}
                  </div>
                </fieldset>
                {details.bookingForSomeoneElse ? (
                  <fieldset className="space-y-4">
                    <legend className="mb-3 font-heading text-base font-bold text-brand-primary">Patient details</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField label="Patient full name" htmlFor="consultation-patient-name"><input id="consultation-patient-name" required value={details.patientName} onChange={(event) => update("patientName", event.target.value)} className={fieldClassName} /></FormField>
                      <FormField label="Patient contact number" optional htmlFor="consultation-patient-mobile"><input id="consultation-patient-mobile" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid ten-digit Indian mobile number." maxLength={10} value={details.patientMobile} onChange={(event) => update("patientMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className={fieldClassName} /></FormField>
                    </div>
                  </fieldset>
                ) : null}
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(2)}>Back</Button><Button type="submit">Review Request</Button></div>
              </form>
            ) : null}

            {step === 4 ? (
              <div className="space-y-6">
                <StepHeader step={4} title="Review your consultation request">
                  <Notice className="mt-4">Online requests are not yet connected to our scheduling desk. Create your request summary, then call Medivue to confirm.</Notice>
                </StepHeader>
                <div className="grid gap-8 sm:grid-cols-2">
                  <section>
                    <h4 className="font-heading text-base font-bold text-brand-primary">Consultation preferences</h4>
                    <SummaryList className="mt-2">{requestRows}</SummaryList>
                  </section>
                  <section>
                    <h4 className="font-heading text-base font-bold text-brand-primary">People and contact</h4>
                    <SummaryList className="mt-2">{contactRows}</SummaryList>
                  </section>
                </div>
                <div className="flex flex-col justify-between gap-3 border-t border-brand-border pt-6 sm:flex-row">
                  <Button variant="outline" onClick={() => setStep(3)}>Edit details</Button>
                  <div className="flex flex-col gap-3 sm:flex-row"><Button variant="outline" onClick={() => setStep(1)}>Edit preferences</Button><Button onClick={createDemonstrationRequest}>Create Request Summary</Button></div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
