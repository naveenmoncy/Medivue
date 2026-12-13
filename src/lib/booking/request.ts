/** What a visitor enters. Kept in memory only: nothing is stored in the browser or sent anywhere in preview mode. */
export interface AppointmentRequestValues {
  patientName: string;
  phone: string;
  notes: string;
}

export type AppointmentRequestErrors = Partial<Record<keyof AppointmentRequestValues, string>>;

export const requestLimits = { patientName: 100, phone: 25, notes: 500 } as const;

export const emptyRequest: AppointmentRequestValues = { patientName: "", phone: "", notes: "" };

/**
 * Accepts international numbers in common written forms: "+971 50 123 4567", "0044 20 7946 0000",
 * "+1 (415) 555-0100" or a local number without a country code. E.164 allows at most 15 digits.
 */
export function isValidPhone(raw: string) {
  const value = raw.trim();
  if (!/^\+?[0-9\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  const significant = !value.startsWith("+") && digits.startsWith("00") ? digits.slice(2) : digits;
  return significant.length >= 7 && significant.length <= 15;
}

export function validateRequestField(field: keyof AppointmentRequestValues, values: AppointmentRequestValues): string | undefined {
  switch (field) {
    case "patientName":
      return values.patientName.trim() ? undefined : "Please enter the patient’s name.";
    case "phone":
      if (!values.phone.trim()) return "Please enter a phone number we can call.";
      return isValidPhone(values.phone) ? undefined : "Please enter a valid phone number of 7 to 15 digits, including your country code.";
    case "notes":
      return values.notes.length > requestLimits.notes ? `Please keep this to ${requestLimits.notes} characters or fewer.` : undefined;
  }
}

export const requestFields: (keyof AppointmentRequestValues)[] = ["patientName", "phone", "notes"];

export function validateRequest(values: AppointmentRequestValues): AppointmentRequestErrors {
  const errors: AppointmentRequestErrors = {};
  for (const field of requestFields) {
    const message = validateRequestField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

/** The shape a future ERP integration would receive. */
export interface AppointmentRequestPayload {
  patientName: string;
  phone: string;
  notes?: string;
  submittedAt: string;
}

export function buildRequestPayload(values: AppointmentRequestValues, submittedAt: Date): AppointmentRequestPayload {
  return {
    patientName: values.patientName.trim().replace(/\s+/g, " "),
    phone: values.phone.trim().replace(/\s+/g, " "),
    notes: values.notes.trim() || undefined,
    submittedAt: submittedAt.toISOString(),
  };
}

export interface AppointmentRequestResult {
  /** "preview": nothing was sent. "received": Medivue's system acknowledged the request. */
  status: "preview" | "received";
  submittedAt: Date;
}

/**
 * Requests stay in preview mode until Medivue confirms the Servio booking endpoint, required fields,
 * authentication, a test environment and the privacy and consent wording (docs/SERVIO_BOOKING_INTEGRATION.md).
 * Switch this to "live" only together with a real, server-side implementation in submitAppointmentRequest.
 */
export function getSubmissionMode(): "preview" | "live" {
  return "preview";
}

export async function submitAppointmentRequest(payload: AppointmentRequestPayload): Promise<AppointmentRequestResult> {
  if (getSubmissionMode() === "preview") {
    // Preview: the request never leaves the browser. A short pause keeps the sending state visible.
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { status: "preview", submittedAt: new Date(payload.submittedAt) };
  }
  // Connect Medivue's confirmed Servio endpoint here, through the website's own server (see the doc above).
  // Never call a company system from the browser, and never send test bookings to production.
  throw new Error("Online appointment requests are not connected yet.");
}
