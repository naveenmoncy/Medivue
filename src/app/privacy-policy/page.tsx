import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Medivue",
  description: "Preliminary website privacy information for review by Medivue management and legal advisers.",
};

const policySections = [
  {
    title: "Introduction",
    paragraphs: ["This preliminary draft describes the customer-facing website as currently implemented. It has not been approved by Medivue management or legal advisers and is not the company’s final Privacy Policy."],
  },
  {
    title: "Information displayed or requested by website forms",
    paragraphs: ["The appointment and online consultation previews may ask for names, contact details, service interests, and preferences. The contact enquiry preview asks for a name, mobile number, optional email address, enquiry category, and message. The site advises visitors not to enter real personal or medical information."],
  },
  {
    title: "Current demonstration-only forms",
    paragraphs: ["These frontend previews do not submit the entered details to Medivue or an external form service. The current form implementation holds entered details in temporary browser-side component state and does not save them in browser storage or cookies. The forms do not connect to Medivue’s ERP or a backend. This description is limited to the website form code and does not assess hosting infrastructure logs or services outside that code."],
  },
  {
    title: "How to contact Medivue",
    paragraphs: [`For assistance, call ${siteConfig.phone}. An official email address and verified WhatsApp contact have not been provided for this website.`],
  },
  {
    title: "External links and resources",
    paragraphs: ["The site may link to third-party websites. Their content and privacy practices are managed by those providers. The current site also references Google Fonts stylesheets; the implications of external font requests should be reviewed by Medivue before publication of a final policy."],
  },
  {
    title: "Future website integrations",
    paragraphs: ["If real enquiry submission, scheduling, analytics, payment, or other integrations are added, Medivue should review this draft and describe the relevant data handling before those features are made available."],
  },
  {
    title: "Policy updates",
    paragraphs: ["The company should review and update this information when its website functionality or approved data practices change. No effective date or retention period is stated in this preliminary draft."],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-brand-soft py-14 sm:py-20">
        <Container>
          <SectionHeading level="h1" subtitle="Website information" title="Privacy Policy" description="A preliminary website privacy draft for review." />
        </Container>
      </section>
      <section className="bg-brand-white py-12 sm:py-16">
        <Container className="max-w-4xl">
          <p className="rounded-2xl border border-brand-secondary bg-brand-soft p-5 text-sm font-semibold leading-6 text-brand-text">DRAFT — NOT APPROVED. This page requires review by Medivue management and legal advisers before it is treated as the company’s final Privacy Policy.</p>
          <div className="mt-8 space-y-8">
            {policySections.map((section) => (
              <section key={section.title} aria-labelledby={`privacy-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <h2 id={`privacy-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="text-2xl font-semibold text-brand-text">{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 text-sm leading-7 text-brand-muted">{paragraph}</p>)}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
