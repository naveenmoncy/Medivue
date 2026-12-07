import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqCategories } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Medivue",
  description: "Answers to common questions about Medivue services, clinics, appointment previews, and contact options.",
};

export default function FAQsPage() {
  return (
    <>
      <section className="bg-brand-soft py-14 sm:py-20">
        <Container>
          <SectionHeading level="h1" subtitle="Help and information" title="Frequently Asked Questions" description="Find general information about Medivue services and the demonstration features on this website. Contact Medivue to confirm details for your enquiry." />
        </Container>
      </section>
      <div className="bg-brand-white py-12 sm:py-16">
        <Container className="max-w-4xl space-y-10">
          {faqCategories.map((category, index) => (
            <section key={category.title} aria-labelledby={`faq-category-${index}`}>
              <h2 id={`faq-category-${index}`} className="text-2xl font-semibold text-brand-text">{category.title}</h2>
              <div className="mt-4 divide-y divide-brand-border rounded-2xl border border-brand-border bg-brand-white px-5">
                {category.questions.map((item) => (
                  <details key={item.question} className="group py-4">
                    <summary className="cursor-pointer list-none pr-8 font-semibold text-brand-text marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary">{item.question}<span aria-hidden="true" className="float-right -mr-6 text-brand-primary group-open:rotate-45">+</span></summary>
                    <p className="mt-3 text-sm leading-6 text-brand-muted">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <p className="rounded-2xl border border-brand-secondary bg-brand-soft p-5 text-sm leading-6 text-brand-muted">Appointment and online consultation forms on this website are previews only. They do not submit requests or confirm availability.</p>
        </Container>
      </div>
    </>
  );
}
