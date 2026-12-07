import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, Globe2, MessageCircle, ShieldCheck } from "lucide-react";
import { ConsultationWizard } from "@/components/features/consultation/ConsultationWizard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicePillars } from "@/data/brand";
import { siteImages } from "@/data/images";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Online Consultation | Medivue",
  description: "Explore Medivue's online healthcare consultation information and submit a consultation request preview.",
};

const journeySteps = [
  { title: "Select your consultation area", description: "Choose the healthcare area you would like to discuss." },
  { title: "Submit your request", description: "Share your preferred date, contact details and a short enquiry." },
  { title: "Receive confirmation", description: "Medivue would need to review and confirm suitability, availability and arrangements." },
  { title: "Attend your consultation", description: "Once arrangements are confirmed, a consultation could take place through an approved platform." },
];

const benefits = [
  { Icon: Globe2, title: "Convenience", description: "Explore whether a remote conversation could fit your circumstances." },
  { Icon: MessageCircle, title: "Professional guidance", description: "Discuss your questions with a healthcare professional if an online consultation is suitable." },
  { Icon: Clock3, title: "Flexible preferences", description: "Share a date and time range that you would prefer Medivue to consider." },
  { Icon: ShieldCheck, title: "A considered first step", description: "Ask about care options without an initial journey, where remote guidance is appropriate." },
];

const faqs = [
  { question: "What is an online consultation?", answer: "It is a remote conversation with a healthcare professional using a communication method agreed in advance. Whether this is suitable depends on your needs and the service." },
  { question: "How do I submit a consultation request?", answer: "Use the form on this page to select an enquiry area, share a preferred time and provide contact details. This website preview does not send the request to Medivue." },
  { question: "Can I select my preferred consultation time?", answer: "You can enter a preferred date and time range. They are requests only and do not represent live availability or a confirmed appointment." },
  { question: "Are all Medivue services available online?", answer: "That has not been confirmed. Medivue would need to advise whether an online consultation is suitable for the service and individual circumstances." },
  { question: "Is my request automatically confirmed?", answer: "No. This preview creates a demonstration reference only. It does not submit, schedule or confirm a consultation." },
  { question: "Do I need to make a payment to submit a request?", answer: "This preview does not take payments. Please contact Medivue for information about any actual consultation arrangements or charges." },
];

export default function OnlineConsultationPage() {
  return (
    <>
      <section className="overflow-hidden bg-brand-primary text-brand-white">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-secondary">Online consultation</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-brand-white sm:text-5xl lg:text-6xl">Healthcare Guidance, Wherever You Are.</h1>
            <p className="mt-5 max-w-xl text-lg leading-7 text-white/85">Explore Medivue’s healthcare services and enquire about online consultation options from the convenience of your location.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#request-form" className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-white bg-brand-white px-5 py-2.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white">Request an Online Consultation <ArrowRight aria-hidden="true" className="ml-2 shrink-0" size={17} /></Link>
              <Button href="#how-it-works" variant="outline" className="border-white text-brand-white hover:bg-white/10">How it works</Button>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/75">This page describes a consultation enquiry preview. Live scheduling and online consultations are not connected.</p>
          </div>
          <figure className="relative min-h-72 overflow-hidden rounded-3xl border border-white/20 sm:min-h-96 lg:min-h-[28rem]">
            <Image src={siteImages.onlineConsultation.src} alt={siteImages.onlineConsultation.alt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-brand-primary/80 px-4 py-3 text-xs text-white/90">Illustrative healthcare image</figcaption>
          </figure>
        </Container>
      </section>

      <section className="bg-brand-white py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading level="h2" align="left" subtitle="About online consultation" title="Professional Guidance, From the Comfort of Your Home" description="Online consultation is intended to make healthcare guidance accessible without requiring an initial physical visit. Whether it is appropriate depends on an individual's needs and the selected service." />
            <p className="mt-5 max-w-2xl text-sm leading-6 text-brand-muted">It does not replace a necessary physical examination or in-person care. Medivue would advise on the right next step after reviewing an enquiry. This preview does not provide clinical advice.</p>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-brand-soft">
            <Image src={siteImages.about.src} alt={siteImages.about.alt} width={1600} height={1067} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full object-cover" />
            <p className="px-4 py-3 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue staff or patients.</p>
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-20" aria-label="Consultation areas">
        <Container>
          <SectionHeading level="h2" subtitle="Consultation areas" title="What Would You Like to Discuss?" description="Select an area you would like to discuss. Medivue will need to confirm whether an online consultation is suitable for your selected service." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicePillars.map((pillar) => (
              <article key={pillar.slug} className="rounded-2xl border border-brand-border bg-brand-white p-5 sm:p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-primary-soft text-brand-primary"><CheckCircle2 aria-hidden="true" size={22} /></span>
                <h3 className="mt-4 text-lg font-semibold text-brand-text">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{pillar.description || "Enquire about this area and ask Medivue whether an online discussion may be suitable."}</p>
              </article>
            ))}
            {services.map((service) => (
              <article key={service.slug} className="rounded-2xl border border-brand-border bg-brand-white p-5 sm:p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-secondary-soft text-brand-primary"><service.Icon aria-hidden="true" size={22} /></span>
                <h3 className="mt-4 text-lg font-semibold text-brand-text">{service.name}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{service.description} Online suitability and availability must be confirmed by Medivue.</p>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border border-brand-secondary bg-brand-white p-4 text-center text-sm leading-6 text-brand-muted">Listing an area here is not a statement that the service is available online. No consultation eligibility or availability has been confirmed.</p>
        </Container>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-brand-white py-14 sm:py-20">
        <Container>
          <SectionHeading level="h2" subtitle="The intended journey" title="How Online Consultation Could Work" description="These are the intended steps. This website preview does not perform live scheduling or video consultations." />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-brand-border bg-brand-white p-5">
                <span className="grid size-10 place-items-center rounded-full bg-brand-primary text-base font-bold text-brand-white">{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-brand-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-20">
        <Container>
          <SectionHeading level="h2" subtitle="Why explore a remote conversation?" title="Guidance That Fits Around You" description="A remote option may be convenient for some people and some enquiries, subject to professional review." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ Icon, title, description }) => (
              <li key={title} className="rounded-2xl border border-brand-border bg-brand-white p-5">
                <Icon aria-hidden="true" className="text-brand-primary" size={24} />
                <h3 className="mt-4 font-semibold text-brand-text">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl border border-brand-secondary bg-brand-white p-4 text-sm leading-6 text-brand-muted"><strong className="text-brand-text">Urgent concerns:</strong> This service is not for emergencies. Seek appropriate immediate medical attention for urgent medical concerns.</p>
        </Container>
      </section>

      <ConsultationWizard />

      <section className="bg-brand-white py-14 sm:py-20">
        <Container className="grid items-center gap-8 rounded-3xl border border-brand-border bg-brand-soft p-6 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl">
            <Image src={siteImages.womensHealth.src} alt={siteImages.womensHealth.alt} width={1600} height={1067} sizes="(max-width: 1024px) 100vw, 40vw" className="aspect-[4/3] w-full object-cover" />
            <p className="bg-brand-white px-3 py-2 text-xs text-brand-muted">Illustrative stock photo.</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-primary">Healthcare professionals</p>
            <h2 className="mt-2 text-3xl font-semibold text-brand-text">Professional guidance begins with listening.</h2>
            <p className="mt-4 text-brand-muted">Learn about Medivue’s healthcare professionals and services. Verified professional profiles will be shared when available.</p>
            <Button href="/professionals" variant="outline" className="mt-6">Meet our professionals <ArrowRight aria-hidden="true" className="ml-2" size={17} /></Button>
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-20" aria-label="Frequently asked questions about online consultation">
        <Container>
          <SectionHeading level="h2" subtitle="Frequently asked questions" title="Online Consultation FAQs" />
          <div className="mx-auto mt-8 max-w-3xl divide-y divide-brand-border rounded-2xl border border-brand-border bg-brand-white px-5">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="cursor-pointer list-none pr-6 font-semibold text-brand-text marker:hidden focus-visible:outline-2 focus-visible:outline-brand-primary">{faq.question}<span aria-hidden="true" className="float-right text-brand-primary group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-primary py-12 text-brand-white sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-secondary">Take the next step</p>
            <h2 className="mt-2 text-3xl font-semibold text-brand-white">Start Your Consultation Enquiry</h2>
            <p className="mt-3 max-w-2xl text-white/80">Tell Medivue what kind of healthcare guidance you are looking for.</p>
          </div>
          <Link href="#request-form" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-brand-secondary bg-brand-secondary/25 px-5 py-2.5 text-sm font-semibold text-brand-white transition-colors hover:bg-brand-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white">Request an Online Consultation <ArrowRight aria-hidden="true" className="ml-2" size={17} /></Link>
        </Container>
      </section>
    </>
  );
}
