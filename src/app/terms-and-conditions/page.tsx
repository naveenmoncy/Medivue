import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { LegalDocument, type LegalSection } from "@/components/features/legal/LegalDocument";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Preliminary website terms for review by Medivue management and legal advisers.",
  path: "/terms-and-conditions",
});

const termsSections: LegalSection[] = [
  {
    title: "Website information",
    paragraphs: ["Website content is provided to introduce Medivue and describe its listed services and location information. Contact Medivue to confirm current details for a specific service or location."],
  },
  {
    title: "Demonstration features",
    paragraphs: ["Appointment, online consultation, and contact forms on this website are frontend demonstrations. They do not transmit an enquiry, create a confirmed appointment or consultation, or indicate professional or time-slot availability."],
  },
  {
    title: "No guarantee of availability",
    paragraphs: ["A service, home visit, clinic option, professional, or online consultation may not be available for every location or enquiry. Medivue must confirm any actual arrangements directly."],
  },
  {
    title: "Accuracy and use of information",
    paragraphs: ["The company should review public website information for accuracy and completeness. General website information is not a substitute for an individual discussion with an appropriate healthcare professional."],
  },
  {
    title: "Third-party links",
    paragraphs: ["Links to third-party websites are provided for convenience where present. Those sites are operated independently, and their content and practices are outside this website’s control."],
  },
  {
    title: "Contacting Medivue",
    paragraphs: ["For assistance, contact Medivue through the Contact page of this website. The contact form on this site is a preview and does not send a message."],
  },
  {
    title: "Future updates",
    paragraphs: ["These preliminary terms should be reviewed by Medivue management and legal advisers. If website functionality or company policies change, the approved terms should be updated before those changes are presented as binding conditions."],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero eyebrow="Website information" crumb="Terms and Conditions" title="Terms and Conditions" description="Preliminary website terms for company review." />
      <LegalDocument
        idPrefix="terms"
        draftNotice="This page is not legal advice or a final legal document. It requires review by Medivue management and legal advisers."
        sections={termsSections}
      />
    </>
  );
}
