/**
 * Copy for the appointment request form, its confirmation and its PDFs. The form asks only for the patient's
 * name, a phone number and optional additional information; the Medivue team discusses the service, clinic and
 * timing when they call. Clinic and service data stay in src/data/clinics.ts and src/data/services.ts.
 */
export const bookingCopy = {
  title: "Request an Appointment",
  description: "Share your details and our team will contact you to discuss your appointment.",
  submitLabel: "Request Appointment",
  successTitle: "Thank you!",
  successMessage: "Your appointment request has been received. Our team will contact you to discuss the next steps.",
  requestOnlyNotice: "This is an appointment request, not a confirmed appointment. Our team will contact you to discuss the next steps.",
  phoneHint: "Include your country code, such as +91, +971 or +44.",
  notesPlaceholder: "Tell us briefly how we can assist you.",
  privacyNote: "Please don’t include detailed medical history.",
  previewNotice:
    "Website preview: online requests are not yet connected to Medivue’s appointment system, so this request has not been sent. To arrange your appointment, please contact Medivue.",
  previewShort: "Website preview: requests made here are not yet sent to Medivue.",
  downloadBlankLabel: "Download Blank Booking Form (PDF)",
  downloadSummaryLabel: "Download summary (PDF)",
  notConfirmedNotice: "Appointment request only – this is not an appointment confirmation.",
  blankFormNotice: "Submitting this form does not confirm an appointment. Our team will contact you to discuss the next steps.",
} as const;
