import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { ArrowRight, CheckCircle2, Clock3, Globe2, MessageCircle, ShieldCheck } from "lucide-react";
import { BookingFormCard } from "@/components/features/booking/BookingPageForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { servicePillars } from "@/data/brand";
import { siteImages } from "@/data/images";
import { services } from "@/data/services";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "Online Physiotherapy Consultation in Kerala",
  description:
    "Online physiotherapy and rehabilitation guidance from Medivue International, where it is suitable: first conversations, exercise reviews and follow-ups, arranged by phone.",
  path: "/online-consultation",
});

const journeySteps = [
  { title: "Select your consultation area", description: "Choose the healthcare area you would like to discuss." },
  { title: "Submit your request", description: "Share the patient’s name, a phone number and anything the team should know." },
  { title: "Receive confirmation", description: "The Medivue team confirms suitability, availability and the consultation time with you." },
  { title: "Attend your consultation", description: "Join your consultation through the platform agreed with the team." },
];

const benefits = [
  { Icon: Globe2, title: "Convenience", description: "Explore whether a remote conversation could fit your circumstances." },
  { Icon: MessageCircle, title: "Professional guidance", description: "Discuss your questions with a healthcare professional if an online consultation is suitable." },
  { Icon: Clock3, title: "Flexible arrangements", description: "No calendar to work through: the team arranges a time with you when they call." },
  { Icon: ShieldCheck, title: "A considered first step", description: "Ask about care options without an initial journey, where remote guidance is appropriate." },
];

const faqs = [
  { question: "What is an online consultation?", answer: "A remote conversation with a Medivue professional over a platform agreed in advance. It suits many first consultations and follow-ups; some assessments need an in-person visit." },
  { question: "How do I request an online consultation?", answer: "Use the form on this page to tell us what you would like to discuss and how to reach you. The team contacts you to arrange a time. Online requests are not yet connected to our scheduling desk, so please call Medivue to confirm." },
  { question: "Can I choose my preferred time?", answer: "Yes. When the team contacts you, they discuss the times that suit you and confirm the consultation." },
  { question: "Are all Medivue services available online?", answer: "Not every service suits a remote consultation. The team advises whether an online consultation is right for your needs or whether a clinic or home visit is better." },
  { question: "Is my request confirmed automatically?", answer: "No. Every consultation is confirmed by the Medivue team by phone." },
  { question: "Do I need to pay to request a consultation?", answer: "No payment is taken on this website. Any consultation charges are explained by the team when your appointment is confirmed." },
];

export default function OnlineConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Online consultation"
        title="Healthcare Guidance, Wherever You Are."
        description="Explore Medivue’s healthcare services and enquire about online consultation options from the convenience of your location."
        image={{ ...siteImages.onlineVideoConsultation, caption: "Illustrative healthcare image" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#request-form">
            Request an Online Consultation <ArrowRight aria-hidden="true" size={16} />
          </Button>
          <Button href="#how-it-works" variant="outline">
            How it works
          </Button>
        </div>
        <Notice surface="white" className="mt-5 max-w-xl">
          Online consultations are arranged by phone. Use the form below to prepare your request, then call to confirm a time.
        </Notice>
      </PageHero>

      {/* Clips the photo's slide-in from the right so phones never get a sideways scroll. */}
      <Section tone="white" className="overflow-x-clip">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="About online consultation"
              title="Professional guidance, from the comfort of your home"
              description="Online consultation is intended to make healthcare guidance accessible without requiring an initial physical visit. Whether it is appropriate depends on an individual's needs and the selected service."
            />
            <p className="mt-6 border-l-4 border-brand-secondary pl-5 text-sm leading-6 text-brand-muted sm:text-base">
              It does not replace a necessary physical examination or in-person care. The Medivue team advises the right next step after reviewing your enquiry. This page does not provide clinical advice.
            </p>
          </div>
          <div {...reveal("right")}>
            <SlantedMedia
              image={siteImages.telehealthCall}
              caption="Illustrative stock photo; pictured people are not identified as Medivue staff or patients."
            />
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark aria-label="Consultation areas">
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Consultation areas"
            title="What would you like to discuss?"
            description="Choose the area you would like to discuss. The team confirms whether an online consultation suits your needs."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicePillars.map((pillar, index) => (
              <article key={pillar.slug} {...reveal("up", index % 3)} className="mv-card mv-card-hover p-6 pt-8">
                <IconTile Icon={CheckCircle2} tone="primary" />
                <h3 className="mt-4 text-lg font-bold text-brand-primary">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">
                  {pillar.description || "Tell us what you would like to discuss and the team will advise whether an online consultation suits."}
                </p>
              </article>
            ))}
            {services.map((service, index) => (
              <article key={service.slug} {...reveal("up", index % 3)} className="mv-card mv-card-hover p-6 pt-8">
                <IconTile Icon={service.Icon} />
                <h3 className="mt-4 text-lg font-bold text-brand-primary">{service.name}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{service.description}</p>
              </article>
            ))}
          </div>
          <Notice surface="white" className="mt-8">
            Suitability for an online consultation depends on the service and your needs. The Medivue team will advise the right next step.
          </Notice>
        </Container>
      </Section>

      <Section tone="white" id="how-it-works" className="scroll-mt-28">
        <Container>
          <SectionHeading
            level="h2"
            subtitle="The intended journey"
            title="How online consultation could work"
            description="A simple four-step journey, confirmed with you by phone."
          />
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            <span aria-hidden="true" className="mv-line absolute left-[12%] right-[12%] top-8 hidden xl:block" />
            {journeySteps.map((item, index) => (
              <li key={item.title} {...reveal("up", index)} className="relative text-center">
                <span className={`mv-icon mx-auto h-16 w-[4.5rem] font-heading text-xl font-bold ring-8 ring-brand-white ${index % 2 === 0 ? "mv-icon-primary" : "bg-brand-secondary text-brand-primary"}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-6 text-lg font-bold text-brand-primary">{item.title}</h3>
                <p className="mx-auto mt-2 max-w-64 text-sm leading-6 text-brand-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Why explore a remote conversation?"
            title="Guidance that fits around you"
            description="A remote option may be convenient for some people and some enquiries, subject to professional review."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ Icon, title, description }, index) => (
              <li key={title} {...reveal("up", index)} className="mv-card mv-card-hover p-6 pt-8">
                <IconTile Icon={Icon} />
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-primary">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{description}</p>
              </li>
            ))}
          </ul>
          <Notice tone="urgent" surface="white" className="mt-8" title="Urgent concerns">
            This service is not for emergencies. Seek appropriate immediate medical attention for urgent medical concerns.
          </Notice>
        </Container>
      </Section>

      <div id="request-form" className="relative isolate scroll-mt-28 overflow-hidden bg-brand-soft py-16 sm:py-20">
        <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
        <Container>
          <BookingFormCard />
        </Container>
      </div>

      <Section tone="white">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div {...reveal("left")}>
            <SlantedMedia image={{ ...siteImages.about, objectPosition: "center 35%" }} secondary={siteImages.brandScrubsRehab} aspect="aspect-[5/4]" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Healthcare professionals"
              title="Professional guidance begins with listening."
              description="Learn about Medivue’s healthcare professionals and services. Verified professional profiles will be shared when available."
            />
            <Button href="/professionals" variant="outline" className="mt-8">
              Meet our professionals <ArrowRight aria-hidden="true" size={16} />
            </Button>
            <p className="mt-6 text-xs text-brand-muted">Illustrative stock photos.</p>
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark aria-label="Frequently asked questions about online consultation">
        <Container className="max-w-4xl">
          <SectionHeading level="h2" subtitle="Frequently asked questions" title="Online consultation FAQs" />
          <FaqList items={faqs} className="mt-10" />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Take the next step"
        title="Start your consultation enquiry"
        description="Tell Medivue what kind of healthcare guidance you are looking for."
      >
        <Button href="#request-form" variant="secondary">
          Request an Online Consultation
        </Button>
        <Button href="/contact" variant="light">
          Contact Us
        </Button>
      </CtaBand>
    </>
  );
}
