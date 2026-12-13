import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, schemaGraph } from "@/lib/seo/schema";
import { Section } from "@/components/ui/Section";
import { faqCategories } from "@/data/faqs";
import { reveal } from "@/lib/motion";
import { siteImages } from "@/data/images";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Medivue International and Medivue Physiotherapy clinics: services, areas served, home visits, appointments and online consultations.",
  path: "/faqs",
});

export default function FAQsPage() {
  return (
    <>
      <JsonLd data={schemaGraph(faqSchema(faqCategories.flatMap((category) => category.questions)), breadcrumbSchema([{ name: "FAQs", path: "/faqs" }]))} />
      <PageHero
        eyebrow="Help and information"
        crumb="FAQs"
        title="Frequently Asked Questions"
        description="Everything you need to know about Medivue services, clinics, appointments and online consultations. Still unsure? Call us."
        image={{ ...siteImages.clinicConsultation, caption: "Illustrative stock photo." }}
      />

      <Section tone="white">
        <Container className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <nav aria-label="FAQ categories" className="lg:sticky lg:top-32 lg:self-start">
            <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Browse by topic</p>
            <ol className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqCategories.map((category, index) => (
                <li key={category.title}>
                  <a
                    href={`#faq-category-${index}`}
                    className="flex items-baseline gap-3 rounded-full bg-brand-soft px-4 py-2 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-bridge-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:rounded-l-none lg:rounded-r-md lg:border-l-2 lg:border-transparent lg:bg-transparent lg:px-3 lg:hover:border-brand-secondary"
                  >
                    <span aria-hidden="true" className="mv-num text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {category.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="min-w-0 space-y-14">
            {faqCategories.map((category, index) => (
              <section key={category.title} id={`faq-category-${index}`} aria-labelledby={`faq-category-${index}-title`} {...reveal("up")} className="scroll-mt-32">
                <span aria-hidden="true" className="mv-rule mb-4" />
                <h2 id={`faq-category-${index}-title`} className="text-2xl font-bold text-brand-primary sm:text-3xl">
                  {category.title}
                </h2>
                <FaqList items={category.questions} className="mt-6" />
              </section>
            ))}
            <Notice>
              Online forms on this website are not yet connected to our booking desk. For the quickest response, call Medivue.
            </Notice>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Still have a question?"
        title="Talk to the Medivue team"
        description="Call Medivue to confirm details for your enquiry, or send an enquiry preview from the contact page."
      />
    </>
  );
}
