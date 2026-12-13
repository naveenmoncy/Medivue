import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { LegalDocument, type LegalSection } from "@/components/features/legal/LegalDocument";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Preliminary website privacy information for review by Medivue management and legal advisers.",
  path: "/privacy-policy",
});

const policySections: LegalSection[] = [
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
    paragraphs: ["For assistance, contact Medivue through the Contact page of this website. An official email address and verified WhatsApp contact have not been provided for this website."],
  },
  {
    title: "External links and resources",
    paragraphs: ["The site may link to third-party websites. Their content and privacy practices are managed by those providers. The website's fonts are served from the website itself, so viewing its pages does not send requests to third-party font services."],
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
      <PageHero eyebrow="Website information" crumb="Privacy Policy" title="Privacy Policy" description="A preliminary website privacy draft for review." />
      <LegalDocument
        idPrefix="privacy"
        draftNotice="This page requires review by Medivue management and legal advisers before it is treated as the company’s final Privacy Policy."
        sections={policySections}
      />
    </>
  );
}
