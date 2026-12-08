import type { Metadata } from "next";
import { Building2, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { clinicLocationLine, clinicReference, hasMultipleClinics } from "@/data/clinics";
import { reveal } from "@/lib/motion";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact Us | Medivue",
  description: "Contact Medivue about healthcare services, clinic information, or care options.",
};

interface ContactChannel {
  title: string;
  text: string;
  Icon: LucideIcon;
  action: { label: string; href: string; external?: boolean };
}

const channels: ContactChannel[] = [
  {
    title: "Call Medivue",
    text: "Speak with Medivue about services, appointments and clinic information.",
    Icon: Phone,
    action: { label: siteConfig.phone, href: siteConfig.phoneHref },
  },
  ...(siteConfig.contact.whatsappUrl
    ? [{
        title: "WhatsApp",
        text: "Contact Medivue through its verified WhatsApp channel.",
        Icon: MessageCircle,
        action: { label: "Open WhatsApp", href: siteConfig.contact.whatsappUrl, external: true },
      }]
    : []),
  ...(siteConfig.contact.email
    ? [{
        title: "Email",
        text: "Send a message to Medivue’s official email address.",
        Icon: Mail,
        action: { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
      }]
    : []),
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Medivue"
        crumb="Contact Us"
        title="Get in Touch with Medivue"
        description="Have questions about our healthcare services or need help finding the right care option? Get in touch with Medivue."
        image={{ ...siteImages.about, objectPosition: "center 35%", caption: "Illustrative stock photos." }}
        secondaryImage={siteImages.onlineConsultation}
      >
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-3 font-heading text-2xl font-bold tracking-[0.06em] text-brand-primary hover:text-brand-primary-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          <IconTile Icon={Phone} tone="secondary" size="sm" />
          {siteConfig.phone}
        </a>
      </PageHero>

      <Section tone="white">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map(({ title, text, Icon, action }, index) => (
              <li key={title} {...reveal("up", index)} className="mv-card mv-card-soft mv-card-hover flex flex-col p-6 pt-8">
                <IconTile Icon={Icon} tone="primary" />
                <h2 className="mt-5 text-xl font-bold text-brand-primary">{title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{text}</p>
                <a
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noreferrer" : undefined}
                  className="mt-5 inline-flex min-h-10 items-center break-all font-heading text-base font-bold text-brand-primary underline-offset-4 hover:underline"
                >
                  {action.label}
                </a>
              </li>
            ))}
            <li {...reveal("up", channels.length)} className="mv-card mv-card-soft mv-card-hover flex flex-col p-6 pt-8">
              <IconTile Icon={Building2} tone="primary" />
              <h2 className="mt-5 text-xl font-bold text-brand-primary">{hasMultipleClinics ? "Visit a clinic" : "Visit the clinic"}</h2>
              <p className="mt-2 font-semibold text-brand-text">{siteConfig.company}</p>
              <p className="mt-1 flex items-start gap-2 text-sm text-brand-muted">
                <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-brand-secondary" size={17} />
                {clinicLocationLine}
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-brand-muted">
                Call ahead to confirm opening hours and the services available at {clinicReference}.
              </p>
              <Button href="/clinics" variant="outline" className="mt-5 self-start">
                Clinic Information
              </Button>
            </li>
          </ul>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <aside {...reveal("left")} className="mv-panel p-7 pl-9 sm:p-9 sm:pl-11">
              <span aria-hidden="true" className="mv-rule mb-5" />
              <p className="mv-eyebrow text-brand-secondary">Company information</p>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-brand-white">We’re ready to help you find the right next step.</h2>
              <p className="mt-4 text-sm leading-6 text-brand-white/80">
                Contact {siteConfig.managedBy} about service information, appointment requests or clinic visits.
              </p>
              <Button href="/book-appointment" variant="secondary" className="mt-6">
                Request an Appointment
              </Button>
            </aside>
            <ContactForm />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Ready to begin?"
        title="Book an appointment"
        description="Request a clinic visit or a home visit, and Medivue will confirm the details with you directly."
        showPhone={false}
      >
        <Button href="/book-appointment" variant="secondary">
          Book an Appointment
        </Button>
        <Button href="/clinics" variant="light">
          Our Clinics
        </Button>
      </CtaBand>
    </>
  );
}
