import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";
import { reveal } from "@/lib/motion";

// Direct answers to the questions people (and search assistants) ask first: where, which areas,
// what is treated, how to book. The same questions are published as FAQPage structured data.
export function HomeFaqSection() {
  return (
    <section aria-labelledby="home-faq-title" className="bg-brand-white py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div id="home-faq-title">
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Questions people ask"
              title="Before you call"
              description="Short answers about where we are, who we see and how care begins. For anything else, the team is a phone call away."
            />
          </div>
          <Link
            href="/faqs"
            className="group mt-8 inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-bridge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            All frequently asked questions
            <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
          </Link>
        </div>
        <div {...reveal("up")}>
          <FaqList items={homeFaqs} />
        </div>
      </Container>
    </section>
  );
}
