import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions | Medivue",
  description: "Preliminary website terms for review by Medivue management and legal advisers.",
};

const termsSections = [
  {
    title: "Website information",
    text: "Website content is provided to introduce Medivue and describe its listed services and location information. Contact Medivue to confirm current details for a specific service or location.",
  },
  {
    title: "Demonstration features",
    text: "Appointment, online consultation, and contact forms on this website are frontend demonstrations. They do not transmit an enquiry, create a confirmed appointment or consultation, or indicate professional or time-slot availability.",
  },
  {
    title: "No guarantee of availability",
    text: "A service, home visit, clinic option, professional, or online consultation may not be available for every location or enquiry. Medivue must confirm any actual arrangements directly.",
  },
  {
    title: "Accuracy and use of information",
    text: "The company should review public website information for accuracy and completeness. General website information is not a substitute for an individual discussion with an appropriate healthcare professional.",
  },
  {
    title: "Third-party links",
    text: "Links to third-party websites are provided for convenience where present. Those sites are operated independently, and their content and practices are outside this website’s control.",
  },
  {
    title: "Contacting Medivue",
    text: `For assistance, contact Medivue by phone at ${siteConfig.phone}. The contact form on this site is a preview and does not send a message.`,
  },
  {
    title: "Future updates",
    text: "These preliminary terms should be reviewed by Medivue management and legal advisers. If website functionality or company policies change, the approved terms should be updated before those changes are presented as binding conditions.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="bg-brand-soft py-14 sm:py-20">
        <Container>
          <SectionHeading level="h1" subtitle="Website information" title="Terms and Conditions" description="Preliminary website terms for company review." />
        </Container>
      </section>
      <section className="bg-brand-white py-12 sm:py-16">
        <Container className="max-w-4xl">
          <p className="rounded-2xl border border-brand-secondary bg-brand-soft p-5 text-sm font-semibold leading-6 text-brand-text">DRAFT — NOT APPROVED. This page is not legal advice or a final legal document. It requires review by Medivue management and legal advisers.</p>
          <div className="mt-8 space-y-8">
            {termsSections.map((section) => (
              <section key={section.title} aria-labelledby={`terms-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <h2 id={`terms-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="text-2xl font-semibold text-brand-text">{section.title}</h2>
                <p className="mt-3 text-sm leading-7 text-brand-muted">{section.text}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
