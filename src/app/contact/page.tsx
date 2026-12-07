import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us | Medivue",
  description: "Contact Medivue about healthcare services, clinic information, or care options.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-primary py-14 text-brand-white sm:py-20">
        <Container className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-secondary">Contact Medivue</p>
            <h1 className="mt-3 text-4xl font-semibold text-brand-white sm:text-5xl">Get in Touch with Medivue</h1>
            <p className="mt-4 text-lg leading-7 text-white/85">Have questions about our healthcare services or need help finding the right care option? Get in touch with Medivue.</p>
          </div>
          <a href={siteConfig.phoneHref} className="inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-brand-white bg-brand-white px-5 py-2.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white"><Phone aria-hidden="true" className="mr-2" size={17} />Call Medivue</a>
        </Container>
      </section>

      <section className="bg-brand-white py-12 sm:py-16">
        <Container>
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            <article className="rounded-2xl border border-brand-border bg-brand-soft p-6">
              <Phone aria-hidden="true" className="text-brand-primary" size={25} />
              <h2 className="mt-4 text-xl font-semibold text-brand-text">Call Medivue</h2>
              <p className="mt-2 text-sm text-brand-muted">Speak with Medivue about services and contact information.</p>
              <a href={siteConfig.phoneHref} className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-primary underline-offset-4 hover:underline">{siteConfig.phone}</a>
            </article>
            {siteConfig.contact.whatsappUrl ? (
              <article className="rounded-2xl border border-brand-border bg-brand-soft p-6">
                <MessageCircle aria-hidden="true" className="text-brand-primary" size={25} />
                <h2 className="mt-4 text-xl font-semibold text-brand-text">WhatsApp</h2>
                <p className="mt-2 text-sm text-brand-muted">Contact Medivue through its verified WhatsApp channel.</p>
                <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-primary underline-offset-4 hover:underline">Open WhatsApp</a>
              </article>
            ) : null}
            {siteConfig.contact.email ? (
              <article className="rounded-2xl border border-brand-border bg-brand-soft p-6">
                <Mail aria-hidden="true" className="text-brand-primary" size={25} />
                <h2 className="mt-4 text-xl font-semibold text-brand-text">Email</h2>
                <p className="mt-2 text-sm text-brand-muted">Send a message to Medivue’s official email address.</p>
                <a href={`mailto:${siteConfig.contact.email}`} className="mt-4 inline-flex min-h-11 items-center break-all font-semibold text-brand-primary underline-offset-4 hover:underline">{siteConfig.contact.email}</a>
              </article>
            ) : null}
            <article className="rounded-2xl border border-brand-border bg-brand-soft p-6">
              <Building2 aria-hidden="true" className="text-brand-primary" size={25} />
              <h2 className="mt-4 text-xl font-semibold text-brand-text">Clinic</h2>
              <p className="mt-2 font-medium text-brand-text">{siteConfig.clinicName}</p>
              <p className="mt-1 flex items-start gap-2 text-sm text-brand-muted"><MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-brand-primary" size={17} />{siteConfig.location}</p>
              <p className="mt-3 text-sm text-brand-muted">An exact street address, opening hours, and map location have not been provided here.</p>
              <Button href="/clinics" variant="outline" className="mt-4">Clinic information</Button>
            </article>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <aside className="rounded-3xl bg-brand-primary p-6 text-brand-white sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-secondary">Company information</p>
              <h2 className="mt-3 text-2xl font-semibold text-brand-white">We’re ready to help you find the right next step.</h2>
              <p className="mt-4 text-sm leading-6 text-white/80">Contact {siteConfig.managedBy} about service information, appointment requests, or the Pallikkal clinic.</p>
              <Link href="/book-appointment" className="mt-6 inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-brand-white bg-brand-white px-5 py-2.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white">Appointment request preview</Link>
            </aside>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
