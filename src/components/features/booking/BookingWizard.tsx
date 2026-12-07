"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Building2, Check, House } from "lucide-react";
import { BookingConfirmation } from "@/components/features/booking/BookingConfirmation";
import { Button } from "@/components/ui/Button";
import { clinics } from "@/data/clinics";
import { bookingServices as services } from "@/data/services";

type AppointmentType = "clinic" | "home";

export interface BookingDetails {
  appointmentType: AppointmentType;
  serviceSlug: string;
  serviceName: string;
  clinicSlug: string;
  clinicName: string;
  pinCode: string;
  addressBuilding: string;
  addressStreet: string;
  addressCity: string;
  addressDistrict: string;
  addressState: string;
  landmark: string;
  bookingForSomeoneElse: boolean;
  contactName: string;
  contactMobile: string;
  contactEmail: string;
  relationship: string;
  patientName: string;
  patientMobile: string;
  date: string;
  timeRange: string;
}

const initialDetails: BookingDetails = {
  appointmentType: "clinic",
  serviceSlug: "",
  serviceName: "",
  clinicSlug: "",
  clinicName: "",
  pinCode: "",
  addressBuilding: "",
  addressStreet: "",
  addressCity: "",
  addressDistrict: "",
  addressState: "",
  landmark: "",
  bookingForSomeoneElse: false,
  contactName: "",
  contactMobile: "",
  contactEmail: "",
  relationship: "",
  patientName: "",
  patientMobile: "",
  date: "",
  timeRange: "",
};

const steps = ["Appointment Type", "Service & Location", "Patient Details", "Date & Time", "Review"];

function getLocalDateString() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function FormField({ label, children, error, htmlFor }: { label: string; children: ReactNode; error?: string; htmlFor?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-brand-text">{label}</label>
      {children}
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}

function TextInput({ label, value, onChange, required = false, type = "text", placeholder, inputMode, maxLength, error }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  inputMode?: "numeric" | "text";
  maxLength?: number;
  error?: string;
}) {
  const id = `booking-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <FormField label={label} error={error} htmlFor={id}>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
      />
    </FormField>
  );
}

function BookingProgress({ currentStep }: { currentStep: number }) {
  return (
    <ol className="grid grid-cols-5 gap-2" aria-label="Booking progress">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCurrent = stepNumber === currentStep;
        const isComplete = stepNumber < currentStep;
        return (
          <li key={label} aria-current={isCurrent ? "step" : undefined} className="min-w-0 text-center">
            <span className={`mx-auto grid size-8 place-items-center rounded-full text-xs font-bold ${isComplete || isCurrent ? "bg-brand-primary text-brand-white" : "bg-brand-border text-brand-muted"}`}>
              {isComplete ? <Check aria-hidden="true" size={16} /> : stepNumber}
            </span>
            <span className={`mt-2 hidden text-xs sm:block ${isCurrent ? "font-semibold text-brand-primary" : "text-brand-muted"}`}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

function AppointmentTypeSelector({ value, onChange }: { value: AppointmentType; onChange: (value: AppointmentType) => void }) {
  const options: { value: AppointmentType; title: string; description: string; Icon: typeof Building2 }[] = [
    { value: "clinic", title: "Clinic Appointment", description: "Request a visit at a Medivue clinic location.", Icon: Building2 },
    { value: "home", title: "Home Visit", description: "Request a healthcare visit at your home address.", Icon: House },
  ];
  return (
    <fieldset>
      <legend className="mb-4 text-sm font-semibold text-brand-text">Choose an appointment type</legend>
      <div className="grid gap-4 sm:grid-cols-2">
        {options.map(({ value: option, title, description, Icon }) => (
          <label key={option} className={`relative flex cursor-pointer gap-4 rounded-2xl border p-5 transition-colors ${value === option ? "border-brand-primary bg-brand-primary/5 ring-2 ring-brand-primary/20" : "border-brand-border bg-brand-white hover:border-brand-primary/50"}`}>
            <input type="radio" name="appointment-type" value={option} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-primary"><Icon aria-hidden="true" size={24} /></span>
            <span>
              <span className="block font-semibold text-brand-text">{title}</span>
              <span className="mt-1 block text-sm leading-5 text-brand-muted">{description}</span>
            </span>
            {value === option ? <Check aria-hidden="true" className="absolute right-4 top-4 text-brand-primary" size={18} /> : null}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <div className="grid gap-1 border-b border-brand-border py-3 sm:grid-cols-[11rem_1fr]"><dt className="text-sm text-brand-muted">{label}</dt><dd className="break-words text-sm font-medium text-brand-text">{value}</dd></div>;
}

export function BookingWizard() {
  const [details, setDetails] = useState<BookingDetails>(initialDetails);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [referenceId, setReferenceId] = useState("");
  const preferredDateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 4 && preferredDateRef.current) preferredDateRef.current.min = getLocalDateString();
  }, [step]);

  function update<K extends keyof BookingDetails>(key: K, value: BookingDetails[K]) {
    setDetails((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validateStep(): boolean {
    const nextErrors: Record<string, string> = {};
    if (step === 1 && !details.appointmentType) nextErrors.appointmentType = "Please select an appointment type.";
    if (step === 2) {
      if (!services.some((service) => service.slug === details.serviceSlug)) nextErrors.serviceSlug = "Please select a healthcare service.";
      if (details.appointmentType === "home" && !/^\d{6}$/.test(details.pinCode)) nextErrors.pinCode = "Please enter a valid six-digit PIN code.";
      if (details.appointmentType === "clinic" && details.clinicSlug && !clinics.some((clinic) => clinic.slug === details.clinicSlug)) nextErrors.clinicSlug = "Please select a listed clinic or leave it to be confirmed.";
    }
    if (step === 3) {
      if (details.appointmentType === "home") {
        if (!details.addressBuilding.trim()) nextErrors.addressBuilding = "Please enter a house or building name or number.";
        if (!details.addressStreet.trim()) nextErrors.addressStreet = "Please enter a street or locality.";
        if (!details.addressCity.trim()) nextErrors.addressCity = "Please enter a city or town.";
        if (!details.addressDistrict.trim()) nextErrors.addressDistrict = "Please enter a district.";
        if (!details.addressState.trim()) nextErrors.addressState = "Please enter a state.";
      }
      if (!details.contactName.trim()) nextErrors.contactName = "Please enter your full name.";
      if (!/^[6-9]\d{9}$/.test(details.contactMobile)) nextErrors.contactMobile = "Please enter a valid ten-digit Indian mobile number.";
      if (details.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.contactEmail)) nextErrors.contactEmail = "Please enter a valid email address.";
      if (details.bookingForSomeoneElse) {
        if (!details.relationship.trim()) nextErrors.relationship = "Please enter your relationship to the patient.";
        if (!details.patientName.trim()) nextErrors.patientName = "Please enter the patient’s full name.";
        if (details.patientMobile && !/^[6-9]\d{9}$/.test(details.patientMobile)) nextErrors.patientMobile = "Please enter a valid ten-digit Indian mobile number.";
      }
    }
    if (step === 4) {
      if (!details.date) nextErrors.date = "Please select a preferred appointment date.";
      else if (details.date < getLocalDateString()) nextErrors.date = "Please choose today or a future date.";
      if (!details.timeRange) nextErrors.timeRange = "Please select a preferred time range.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function continueStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (validateStep()) setStep((current) => Math.min(5, current + 1));
  }

  function createConfirmation() {
    const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    setReferenceId(`DEMO-${datePart}-${randomPart}`);
  }

  function startAgain() {
    setDetails(initialDetails);
    setErrors({});
    setReferenceId("");
    setStep(1);
  }

  const selectedService = services.find((service) => service.slug === details.serviceSlug);
  const selectedClinic = clinics.find((clinic) => clinic.slug === details.clinicSlug);
  const patientName = details.bookingForSomeoneElse ? details.patientName : details.contactName;
  const addressSummary = [details.addressBuilding, details.addressStreet, details.addressCity, details.addressDistrict, details.addressState, details.pinCode]
    .filter(Boolean).join(", ");
  const appointmentLocation = details.appointmentType === "clinic"
    ? selectedClinic?.name ?? "Clinic to be confirmed with Medivue — not selected or confirmed"
    : `${addressSummary}${details.landmark ? ` (Landmark: ${details.landmark})` : ""}`;

  if (referenceId) {
    return <BookingConfirmation details={{ ...details, serviceName: selectedService?.name ?? "", clinicName: selectedClinic?.name ?? "", patientName }} referenceId={referenceId} onStartAgain={startAgain} />;
  }

  return (
    <section className="booking-page bg-brand-soft py-10 sm:py-14">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-border bg-brand-white p-5 brand-shadow sm:p-8 lg:p-10">
          <BookingProgress currentStep={step} />
          <div className="mt-8 border-t border-brand-border pt-7">
            {step === 1 ? (
              <form onSubmit={continueStep}>
                <h2 className="mb-5 text-xl font-semibold text-brand-text">How would you like to receive care?</h2>
                <AppointmentTypeSelector value={details.appointmentType} onChange={(value) => update("appointmentType", value)} />
                {errors.appointmentType ? <p className="mt-3 text-sm text-red-700">{errors.appointmentType}</p> : null}
                <div className="mt-8 flex justify-end"><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 2 ? (
              <form onSubmit={continueStep} className="space-y-6">
                <h2 className="text-xl font-semibold text-brand-text">Choose a service and location</h2>
                <FormField label="Healthcare service" error={errors.serviceSlug} htmlFor="booking-service">
                  <select id="booking-service" value={details.serviceSlug} onChange={(event) => {
                    const service = services.find((item) => item.slug === event.target.value);
                    update("serviceSlug", event.target.value);
                    update("serviceName", service?.name ?? "");
                  }} aria-invalid={Boolean(errors.serviceSlug)} className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                    <option value="">Select a healthcare service</option>
                    {services.map((service) => <option key={service.slug} value={service.slug}>{service.name}</option>)}
                  </select>
                </FormField>
                {details.appointmentType === "clinic" ? (
                  <div className="space-y-4">
                    <FormField label="Clinic location" error={errors.clinicSlug} htmlFor="booking-clinic">
                      <select id="booking-clinic" value={details.clinicSlug} onChange={(event) => update("clinicSlug", event.target.value)} className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                        <option value="">Clinic to be confirmed with Medivue</option>
                        {clinics.map((clinic) => <option key={clinic.id} value={clinic.slug}>{clinic.name} — {clinic.city}</option>)}
                      </select>
                    </FormField>
                    {selectedClinic ? (
                      <div className="rounded-2xl border border-brand-border bg-brand-soft p-4 text-sm leading-6 text-brand-muted">
                        <p className="font-semibold text-brand-text">{selectedClinic.name}</p>
                        <p>{[selectedClinic.area, selectedClinic.city].filter(Boolean).join(", ")}</p>
                        {selectedClinic.address ? <p>{selectedClinic.address}</p> : null}
                        {selectedClinic.phone ? <p>Phone: {selectedClinic.phone}</p> : null}
                        {selectedClinic.openingHours ? <p>Hours: {selectedClinic.openingHours}</p> : null}
                      </div>
                    ) : null}
                    {clinics.length ? <p className="text-sm text-brand-muted">Clinic information is shown from the currently available directory records. Location selection and appointment time still require confirmation.</p> : <p className="rounded-2xl border border-brand-secondary bg-brand-soft p-4 text-sm leading-6 text-brand-muted">Clinic locations will be available once verified information is provided by Medivue. You may continue with “Clinic to be confirmed with Medivue”; the clinic is not selected or confirmed.</p>}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <TextInput label="Six-digit Indian PIN code" value={details.pinCode} onChange={(value) => update("pinCode", value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" maxLength={6} placeholder="e.g. 560001" error={errors.pinCode} />
                    <p className="rounded-2xl border border-brand-secondary bg-brand-soft p-4 text-sm leading-6 text-brand-muted">Homecare availability is a preview only. Live coverage is not connected; Medivue must confirm whether the selected service can be provided in your area.</p>
                  </div>
                )}
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(1)}>Back</Button><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 3 ? (
              <form onSubmit={continueStep} className="space-y-7">
                <div>
                  <h2 className="text-xl font-semibold text-brand-text">Patient and contact details</h2>
                  <p className="mt-2 rounded-xl bg-brand-soft p-4 text-sm leading-6 text-brand-muted">This is a website preview. Do not enter real personal or medical information. Details entered here are not submitted to Medivue.</p>
                </div>
                {details.appointmentType === "home" ? (
                  <fieldset className="space-y-4">
                    <legend className="mb-3 text-base font-semibold text-brand-text">Home visit address</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextInput label="House/building name or number" value={details.addressBuilding} onChange={(value) => update("addressBuilding", value)} required error={errors.addressBuilding} />
                      <TextInput label="Street or locality" value={details.addressStreet} onChange={(value) => update("addressStreet", value)} required error={errors.addressStreet} />
                      <TextInput label="City or town" value={details.addressCity} onChange={(value) => update("addressCity", value)} required error={errors.addressCity} />
                      <TextInput label="District" value={details.addressDistrict} onChange={(value) => update("addressDistrict", value)} required error={errors.addressDistrict} />
                      <TextInput label="State" value={details.addressState} onChange={(value) => update("addressState", value)} required error={errors.addressState} />
                      <TextInput label="Landmark (optional)" value={details.landmark} onChange={(value) => update("landmark", value)} />
                    </div>
                    <p className="text-sm text-brand-muted">PIN code: <span className="font-semibold text-brand-text">{details.pinCode}</span> (entered in the previous step)</p>
                  </fieldset>
                ) : null}
                <div className="flex items-center gap-3 rounded-xl border border-brand-border p-4">
                  <input id="booking-for-someone-else" type="checkbox" checked={details.bookingForSomeoneElse} onChange={(event) => update("bookingForSomeoneElse", event.target.checked)} className="size-4 accent-brand-primary" />
                  <label htmlFor="booking-for-someone-else" className="text-sm font-medium text-brand-text">Are you booking for someone else?</label>
                </div>
                <fieldset className="space-y-4">
                  <legend className="mb-3 text-base font-semibold text-brand-text">{details.bookingForSomeoneElse ? "Your contact details (booking person)" : "Your details (patient and booking contact)"}</legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextInput label="Full name" value={details.contactName} onChange={(value) => update("contactName", value)} required error={errors.contactName} />
                    <TextInput label="Mobile number" value={details.contactMobile} onChange={(value) => update("contactMobile", value.replace(/\D/g, "").slice(0, 10))} required inputMode="numeric" maxLength={10} placeholder="10-digit Indian mobile" error={errors.contactMobile} />
                    <TextInput label="Email address (optional)" value={details.contactEmail} onChange={(value) => update("contactEmail", value)} type="email" error={errors.contactEmail} />
                    {details.bookingForSomeoneElse ? <TextInput label="Relationship to patient" value={details.relationship} onChange={(value) => update("relationship", value)} required error={errors.relationship} /> : null}
                  </div>
                </fieldset>
                {details.bookingForSomeoneElse ? (
                  <fieldset className="space-y-4">
                    <legend className="mb-3 text-base font-semibold text-brand-text">Patient details</legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextInput label="Patient full name" value={details.patientName} onChange={(value) => update("patientName", value)} required error={errors.patientName} />
                      <TextInput label="Patient contact number (optional)" value={details.patientMobile} onChange={(value) => update("patientMobile", value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" maxLength={10} error={errors.patientMobile} />
                    </div>
                  </fieldset>
                ) : null}
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(2)}>Back</Button><Button type="submit">Continue</Button></div>
              </form>
            ) : null}

            {step === 4 ? (
              <form onSubmit={continueStep} className="space-y-6">
                <h2 className="text-xl font-semibold text-brand-text">Choose your preferred date and time</h2>
                <p className="rounded-xl bg-brand-soft p-4 text-sm leading-6 text-brand-muted">Your preferred time is a request and is subject to confirmation by Medivue. These are preferences, not available appointment slots.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Preferred appointment date" error={errors.date} htmlFor="booking-preferred-appointment-date">
                    <input ref={preferredDateRef} id="booking-preferred-appointment-date" name="preferred-date" type="date" required value={details.date} onInput={(event) => update("date", event.currentTarget.value)} aria-invalid={Boolean(errors.date)} className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" />
                  </FormField>
                  <FormField label="Preferred time range" error={errors.timeRange} htmlFor="booking-time-range">
                    <select id="booking-time-range" value={details.timeRange} onChange={(event) => update("timeRange", event.target.value)} className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20">
                      <option value="">Select a preferred range</option>
                      <option value="Morning">Morning</option><option value="Afternoon">Afternoon</option><option value="Evening">Evening</option>
                    </select>
                  </FormField>
                </div>
                <div className="flex justify-between gap-3"><Button variant="outline" onClick={() => setStep(3)}>Back</Button><Button type="submit">Review Request</Button></div>
              </form>
            ) : null}

            {step === 5 ? (
              <div>
                <h2 className="text-xl font-semibold text-brand-text">Review your appointment request</h2>
                <p className="mt-2 rounded-xl bg-brand-soft p-4 text-sm leading-6 text-brand-muted">This is a frontend demonstration. No appointment will be submitted or confirmed.</p>
                <div className="mt-6 grid gap-7 sm:grid-cols-2">
                  <section><h3 className="font-semibold text-brand-text">Appointment information</h3><dl className="mt-2">
                    <SummaryRow label="Appointment type" value={details.appointmentType === "clinic" ? "Clinic appointment" : "Home visit"} />
                    <SummaryRow label="Healthcare service" value={selectedService?.name ?? "Not selected"} />
                    <SummaryRow label={details.appointmentType === "clinic" ? "Clinic location" : "Home visit address"} value={appointmentLocation} />
                    <SummaryRow label="Preferred date" value={details.date} /><SummaryRow label="Preferred time" value={details.timeRange} />
                  </dl></section>
                  <section><h3 className="font-semibold text-brand-text">People and contact</h3><dl className="mt-2">
                    <SummaryRow label="Patient name" value={patientName} />
                    {details.bookingForSomeoneElse ? <><SummaryRow label="Booking person" value={details.contactName} /><SummaryRow label="Relationship" value={details.relationship} /></> : null}
                    <SummaryRow label="Mobile number" value={details.contactMobile} />
                    {details.contactEmail ? <SummaryRow label="Email address" value={details.contactEmail} /> : null}
                    {details.bookingForSomeoneElse && details.patientMobile ? <SummaryRow label="Patient contact" value={details.patientMobile} /> : null}
                  </dl></section>
                </div>
                <div className="mt-8 flex flex-col justify-between gap-3 border-t border-brand-border pt-6 sm:flex-row">
                  <Button variant="outline" onClick={() => setStep(4)}>Back</Button>
                  <Button onClick={createConfirmation}>Create Demonstration Confirmation</Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
