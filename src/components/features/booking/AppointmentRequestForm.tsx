"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2, Download, Info, LoaderCircle, MessageSquareText, Phone, Send, UserRound, X, type LucideIcon } from "lucide-react";
import { Button, getButtonClassName } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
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

/** A field's leading icon, inside the input's left padding (the input carries pl-11). */
function FieldIcon({ Icon, multiline = false }: { Icon: LucideIcon; multiline?: boolean }) {
  return (
    <Icon
      aria-hidden="true"
      size={18}
      strokeWidth={1.8}
      className={`pointer-events-none absolute left-4 text-brand-primary/60 ${multiline ? "top-3.5" : "top-1/2 -translate-y-1/2"}`}
    />
  );
}

// A soft blue-to-green header with the slanted calendar tile, so the request reads as Medivue's own
// form; the fields below stay on plain white.
function DialogHeader({ variant, titleId, descriptionId, onClose }: { variant: "modal" | "page"; titleId: string; descriptionId: string; onClose?: () => void }) {
  return (
    <div className="mv-tint relative border-b border-brand-border px-6 pb-6 pt-6 sm:px-8 sm:pt-7">
      <div className={`flex items-start gap-4 ${variant === "modal" ? "pr-12" : ""}`}>
        <IconTile Icon={CalendarCheck} tone="primary" className="mt-1 max-sm:hidden" />
        <div className="min-w-0">
          <span aria-hidden="true" className="mb-2.5 block h-[3px] w-10 rounded-full bg-brand-secondary" />
          <h2 id={titleId} className="text-[1.45rem] font-bold leading-tight text-brand-primary sm:text-[1.7rem]">
            {bookingCopy.title}
          </h2>
          <p id={descriptionId} className="mt-1.5 text-sm leading-6 text-brand-muted sm:text-[0.95rem]">
            {bookingCopy.description}
          </p>
        </div>
      </div>
      {variant === "modal" && onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment request"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-brand-white/70 text-brand-muted transition-colors hover:bg-brand-white hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:right-5 sm:top-5"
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
        <div className="mv-enter px-6 py-7 sm:px-8 sm:py-8">
          <div className="flex flex-col items-center text-center">
            <span className="grid size-16 place-items-center rounded-full bg-brand-secondary-soft text-brand-primary ring-8 ring-brand-secondary-soft/40">
              <CheckCircle2 aria-hidden="true" size={32} strokeWidth={1.8} />
            </span>
            <div role="status" className="mt-4">
              <h3 ref={successHeadingRef} tabIndex={-1} className="text-2xl font-bold text-brand-primary outline-none">
                {bookingCopy.successTitle}
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-base leading-7 text-brand-text">{bookingCopy.successMessage}</p>
            </div>
          </div>

          {result.status === "preview" ? (
            <div className="mt-6 flex gap-3 rounded-xl border border-brand-secondary/60 bg-brand-secondary-soft/50 p-3.5 text-sm leading-6 text-brand-text">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-white text-brand-primary">
                <Info aria-hidden="true" size={15} />
              </span>
              <p>
                {bookingCopy.previewNotice}{" "}
                <Link href="/contact" onClick={onClose} className="font-semibold text-brand-primary underline-offset-4 hover:underline">
                  Contact Medivue
                </Link>
              </p>
            </div>
          ) : null}

          <div className="mt-6 rounded-2xl border border-brand-border bg-brand-soft px-5 pb-2 pt-4">
            <p className="mv-eyebrow text-[0.62rem] text-brand-primary">Your request</p>
            <SummaryList className="mt-1">
              <SummaryRow label="Patient’s name" value={payload.patientName} />
              <SummaryRow label="Phone number" value={payload.phone} />
              <SummaryRow label="Additional information" value={payload.notes ?? "Not provided"} />
            </SummaryList>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-brand-muted">
            <Info aria-hidden="true" size={14} className="mt-0.5 shrink-0 text-brand-primary" />
            {bookingCopy.notConfirmedNotice}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PdfButton
              label={bookingCopy.downloadSummaryLabel}
              busyLabel="Preparing PDF…"
              className={getButtonClassName("primary", "w-full aria-busy:cursor-wait sm:w-auto")}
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
        <div className="space-y-5 px-6 py-6 sm:px-8">
          <FormField label="Patient’s Name" htmlFor={ids.patientName} error={errors.patientName}>
            <div className="relative">
              <FieldIcon Icon={UserRound} />
              <input
                id={ids.patientName}
                name="patientName"
                type="text"
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                required
                maxLength={requestLimits.patientName}
                value={values.patientName}
                onChange={(event) => update("patientName", event.target.value)}
                onBlur={() => validateOnBlur("patientName")}
                placeholder="Enter patient’s name"
                aria-invalid={Boolean(errors.patientName)}
                aria-describedby={fieldDescribedBy(ids.patientName, { error: errors.patientName })}
                className={`${fieldClassName} pl-11`}
              />
            </div>
          </FormField>

          <FormField label="Phone Number" htmlFor={ids.phone} error={errors.phone} hint={bookingCopy.phoneHint}>
            <div className="relative">
              <FieldIcon Icon={Phone} />
              <input
                id={ids.phone}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="next"
                required
                maxLength={requestLimits.phone}
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                onBlur={() => validateOnBlur("phone")}
                placeholder="+ country code and number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={fieldDescribedBy(ids.phone, { error: errors.phone, hint: "hint" })}
                className={`${fieldClassName} pl-11`}
              />
            </div>
          </FormField>

          <FormField label="Additional Information" optional htmlFor={ids.notes} error={errors.notes}>
            <div className="relative">
              <FieldIcon Icon={MessageSquareText} multiline />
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
                className={`${fieldClassName} min-h-24 resize-y py-3 pl-11 leading-6`}
              />
            </div>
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
          {/* Set apart from the fields so the request-only status is read before sending. */}
          <p id={noticeId} className="flex gap-3 rounded-xl border border-brand-secondary/60 bg-brand-secondary-soft/50 p-3.5 text-sm leading-6 text-brand-text">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-white text-brand-primary">
              <Info aria-hidden="true" size={15} />
            </span>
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
                <>
                  {bookingCopy.submitLabel}
                  <Send aria-hidden="true" size={15} />
                </>
              )}
            </Button>
            <p className="sr-only" role="status">
              {submitting ? "Sending your appointment request." : ""}
            </p>
            {getSubmissionMode() === "preview" ? <p className="mt-2.5 text-center text-xs leading-5 text-brand-muted">{bookingCopy.previewShort}</p> : null}
          </div>

          <div className="flex flex-col gap-3 border-t border-dashed border-brand-border pt-4 sm:flex-row sm:items-center sm:justify-between">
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
