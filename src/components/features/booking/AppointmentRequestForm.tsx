"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Download, Info, LoaderCircle, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fieldClassName, fieldDescribedBy, FormField } from "@/components/ui/Field";
import { SummaryList, SummaryRow } from "@/components/ui/SummaryList";
import { bookingCopy } from "@/data/booking";
import {
  buildRequestPayload,
  emptyRequest,
  getSubmissionMode,
  requestFields,
  requestLimits,
  submitAppointmentRequest,
  validateRequest,
  validateRequestField,
  type AppointmentRequestErrors,
  type AppointmentRequestPayload,
  type AppointmentRequestResult,
  type AppointmentRequestValues,
} from "@/lib/booking/request";

type Status = "idle" | "submitting" | "success" | "error";

interface AppointmentRequestFormProps {
  /** "modal" sits in the booking dialog; "page" is the /book-appointment card. Both share one design. */
  variant: "modal" | "page";
  titleId: string;
  descriptionId: string;
  onClose?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
}

const textLinkClassName =
  "inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-primary underline-offset-4 transition-colors hover:text-brand-primary-deep hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-wait disabled:opacity-70";

/** Generates a PDF in the browser on request; the module loads only when someone asks for a file. */
function PdfButton({ label, busyLabel, create, className = textLinkClassName }: { label: string; busyLabel: string; create: () => Promise<void>; className?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  return (
    <span className="inline-flex flex-col gap-1">
      <button
        type="button"
        className={className}
        aria-busy={state === "busy"}
        onClick={async () => {
          if (state === "busy") return;
          setState("busy");
          try {
            await create();
            setState("idle");
          } catch (error) {
            console.error("PDF generation failed", error);
            setState("error");
          }
        }}
      >
        {state === "busy" ? <LoaderCircle aria-hidden="true" size={16} className="animate-spin motion-reduce:animate-none" /> : <Download aria-hidden="true" size={16} />}
        {state === "busy" ? busyLabel : label}
      </button>
      {state === "error" ? (
        <span role="alert" className="text-xs font-medium text-brand-error">
          The PDF could not be created in this browser. Please try again.
        </span>
      ) : null}
    </span>
  );
}

function DialogHeader({ variant, titleId, descriptionId, onClose }: { variant: "modal" | "page"; titleId: string; descriptionId: string; onClose?: () => void }) {
  return (
    <div className="relative border-b border-brand-border px-6 pb-5 pt-6 sm:px-8">
      <span aria-hidden="true" className="mb-3.5 block h-[3px] w-10 rounded-full bg-brand-secondary" />
      <h2 id={titleId} className="pr-12 text-2xl font-bold leading-tight text-brand-primary sm:text-[1.7rem]">
        {bookingCopy.title}
      </h2>
      <p id={descriptionId} className="mt-1.5 pr-6 text-sm leading-6 text-brand-muted sm:text-[0.95rem]">
        {bookingCopy.description}
      </p>
      {variant === "modal" && onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment request"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full text-brand-muted transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:right-5 sm:top-5"
        >
          <X aria-hidden="true" size={20} />
        </button>
      ) : null}
    </div>
  );
}

/**
 * The one appointment request form used across the site: the patient's name, a phone number and optional
 * additional information. It never asks for a date, time, service or clinic; the team discusses those by phone.
 */
export function AppointmentRequestForm({ variant, titleId, descriptionId, onClose, onDirtyChange }: AppointmentRequestFormProps) {
  const id = useId();
  const ids = {
    patientName: `${id}-name`,
    phone: `${id}-phone`,
    notes: `${id}-notes`,
  } satisfies Record<keyof AppointmentRequestValues, string>;
  const noticeId = `${id}-request-only`;

  const [values, setValues] = useState<AppointmentRequestValues>(emptyRequest);
  const [errors, setErrors] = useState<AppointmentRequestErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submission, setSubmission] = useState<{ payload: AppointmentRequestPayload; result: AppointmentRequestResult } | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const dirty = requestFields.some((field) => values[field].trim() !== "");
  const errorCount = Object.values(errors).filter(Boolean).length;

  useEffect(() => {
    onDirtyChange?.(dirty && status !== "success");
  }, [dirty, status, onDirtyChange]);

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
  }, [status]);

  /** Focuses a field once React has rendered its error message, so it is announced with the field. */
  const focusField = (field: keyof AppointmentRequestValues) => requestAnimationFrame(() => document.getElementById(ids[field])?.focus());

  function update(field: keyof AppointmentRequestValues, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) setErrors((current) => ({ ...current, [field]: validateRequestField(field, next) }));
    if (status === "error") setStatus("idle");
  }

  function validateOnBlur(field: keyof AppointmentRequestValues) {
    if (!values[field].trim()) return; // Don't flag empty fields while someone is just moving through the form.
    setErrors((current) => ({ ...current, [field]: validateRequestField(field, values) }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const nextErrors = validateRequest(values);
    setErrors(nextErrors);
    const firstInvalid = requestFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }
    setStatus("submitting");
    const payload = buildRequestPayload(values, new Date());
    try {
      const result = await submitAppointmentRequest(payload);
      setSubmission({ payload, result });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function startAgain() {
    setValues(emptyRequest);
    setErrors({});
    setSubmission(null);
    setStatus("idle");
    focusField("patientName");
  }

  const header = <DialogHeader variant={variant} titleId={titleId} descriptionId={descriptionId} onClose={onClose} />;

  if (status === "success" && submission) {
    const { payload, result } = submission;
    return (
      <>
        {header}
        <div className="px-6 py-7 sm:px-8">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-secondary-soft text-brand-primary">
              <CheckCircle2 aria-hidden="true" size={26} />
            </span>
            <div role="status">
              <h3 ref={successHeadingRef} tabIndex={-1} className="text-xl font-bold text-brand-primary outline-none">
                {bookingCopy.successTitle}
              </h3>
              <p className="mt-1.5 text-base leading-7 text-brand-text">{bookingCopy.successMessage}</p>
            </div>
          </div>

          {result.status === "preview" ? (
            <div className="mt-5 flex gap-3 rounded-r-md border-l-4 border-brand-secondary bg-brand-soft p-4 text-sm leading-6 text-brand-muted">
              <Info aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-primary" />
              <p>
                {bookingCopy.previewNotice}{" "}
                <Link href="/contact" onClick={onClose} className="font-semibold text-brand-primary underline-offset-4 hover:underline">
                  Contact Medivue
                </Link>
              </p>
            </div>
          ) : null}

          <SummaryList className="mt-5 border-y border-brand-border">
            <SummaryRow label="Patient’s name" value={payload.patientName} />
            <SummaryRow label="Phone number" value={payload.phone} />
            <SummaryRow label="Additional information" value={payload.notes ?? "Not provided"} />
          </SummaryList>
          <p className="mt-3 text-xs leading-5 text-brand-muted">{bookingCopy.notConfirmedNotice}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PdfButton
              label={bookingCopy.downloadSummaryLabel}
              busyLabel="Preparing PDF…"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-primary bg-brand-primary px-6 py-3 font-heading text-[0.75rem] font-semibold uppercase leading-none tracking-[0.14em] text-brand-white transition-colors hover:border-brand-primary-deep hover:bg-brand-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary aria-busy:cursor-wait"
              create={async () => (await import("@/lib/booking/pdf")).downloadRequestSummary(payload, result)}
            />
            {variant === "modal" ? (
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            ) : (
              <Button variant="outline" onClick={startAgain}>
                New request
              </Button>
            )}
          </div>
        </div>
      </>
    );
  }

  const submitting = status === "submitting";

  return (
    <>
      {header}
      <form noValidate onSubmit={handleSubmit} aria-describedby={`${descriptionId} ${noticeId}`}>
        <div className="space-y-4 px-6 py-6 sm:px-8">
          <FormField label="Patient’s Name" htmlFor={ids.patientName} error={errors.patientName}>
            <input
              id={ids.patientName}
              name="patientName"
              type="text"
              autoComplete="name"
              required
              maxLength={requestLimits.patientName}
              value={values.patientName}
              onChange={(event) => update("patientName", event.target.value)}
              onBlur={() => validateOnBlur("patientName")}
              placeholder="Enter patient’s name"
              aria-invalid={Boolean(errors.patientName)}
              aria-describedby={fieldDescribedBy(ids.patientName, { error: errors.patientName })}
              className={fieldClassName}
            />
          </FormField>

          <FormField label="Phone Number" htmlFor={ids.phone} error={errors.phone} hint={bookingCopy.phoneHint}>
            <input
              id={ids.phone}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              maxLength={requestLimits.phone}
              value={values.phone}
              onChange={(event) => update("phone", event.target.value)}
              onBlur={() => validateOnBlur("phone")}
              placeholder="+ country code and number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={fieldDescribedBy(ids.phone, { error: errors.phone, hint: "hint" })}
              className={fieldClassName}
            />
          </FormField>

          <FormField label="Additional Information" optional htmlFor={ids.notes} error={errors.notes}>
            <textarea
              id={ids.notes}
              name="notes"
              rows={3}
              maxLength={requestLimits.notes}
              value={values.notes}
              onChange={(event) => update("notes", event.target.value)}
              placeholder={bookingCopy.notesPlaceholder}
              aria-invalid={Boolean(errors.notes)}
              aria-describedby={errors.notes ? `${ids.notes}-error` : `${ids.notes}-hint`}
              className={`${fieldClassName} min-h-24 resize-y py-3 leading-6`}
            />
            {errors.notes ? null : (
              <p className="mt-2 flex items-baseline justify-between gap-4 text-sm text-brand-muted">
                <span id={`${ids.notes}-hint`}>{bookingCopy.privacyNote}</span>
                <span className="shrink-0 text-xs tabular-nums">
                  {values.notes.length}/{requestLimits.notes}
                </span>
              </p>
            )}
          </FormField>
        </div>

        <div className="space-y-4 border-t border-brand-border px-6 pb-6 pt-5 sm:px-8">
          <p id={noticeId} className="flex gap-2.5 rounded-r-md border-l-4 border-brand-secondary bg-brand-soft px-4 py-3 text-sm leading-6 text-brand-text">
            <Info aria-hidden="true" size={16} className="mt-1 shrink-0 text-brand-primary" />
            <span>{bookingCopy.requestOnlyNotice}</span>
          </p>

          {errorCount ? (
            <p role="alert" className="text-sm font-medium text-brand-error">
              {errorCount === 1 ? "Please correct the highlighted field." : `Please correct the ${errorCount} highlighted fields.`}
            </p>
          ) : null}
          {status === "error" ? (
            <p role="alert" className="text-sm font-medium text-brand-error">
              Your request could not be sent. Please try again, or contact Medivue.
            </p>
          ) : null}

          <div>
            <Button type="submit" className="w-full">
              {submitting ? (
                <>
                  <LoaderCircle aria-hidden="true" size={17} className="animate-spin motion-reduce:animate-none" />
                  Sending request…
                </>
              ) : (
                bookingCopy.submitLabel
              )}
            </Button>
            <p className="sr-only" role="status">
              {submitting ? "Sending your appointment request." : ""}
            </p>
            {getSubmissionMode() === "preview" ? <p className="mt-2.5 text-center text-xs leading-5 text-brand-muted">{bookingCopy.previewShort}</p> : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <PdfButton
              label={bookingCopy.downloadBlankLabel}
              busyLabel="Preparing the form…"
              create={async () => (await import("@/lib/booking/pdf")).downloadBlankBookingForm()}
            />
            <p className="text-sm text-brand-muted">
              Prefer to talk?{" "}
              <Link href="/contact" onClick={onClose} className="font-semibold text-brand-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary">
                Contact Medivue
              </Link>
            </p>
          </div>
        </div>
      </form>
    </>
  );
}
