import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { Building2, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile, type IconComponent } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { clinicLocation, clinics, phoneHref } from "@/data/clinics";
import { reveal } from "@/lib/motion";
import { siteImages } from "@/data/images";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";
import { InstagramIcon } from "@/components/features/instagram/InstagramIcon";
import { instagramProfile } from "@/lib/content/instagram-config";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Call Medivue International to book physiotherapy or rehabilitation, or to ask about a home visit or an online consultation. Phone number and clinic details.",
  path: "/contact",
});

interface ContactChannel {
  title: string;
  text: string;
  Icon: LucideIcon | IconComponent;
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
  ...(siteConfig.social.instagram
    ? [{
        title: "Instagram",
        text: "Follow Medivue’s official Instagram profile for news, health tips and updates.",
        Icon: InstagramIcon,
        action: { label: `@${instagramProfile.handle}`, href: instagramProfile.url, external: true },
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
          <ul className={`grid gap-5 sm:grid-cols-2 ${channels.length + clinics.length >= 3 ? "lg:grid-cols-3" : ""}`}>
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
                  {action.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
            {/* One card per verified clinic, from src/data/clinics.ts. With clinics in several countries,
                each card carries its own location and number. */}
            {clinics.map((clinic, index) => (
              <li key={clinic.id} {...reveal("up", channels.length + index)} className="mv-card mv-card-soft mv-card-hover flex flex-col p-6 pt-8">
                <IconTile Icon={Building2} tone="primary" />
                <h2 className="mt-5 text-xl font-bold text-brand-primary">{clinic.name}</h2>
                <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-brand-text">
                  <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-brand-secondary" size={17} />
                  {clinicLocation(clinic)}
                </p>
                {clinic.address ? <p className="mt-1 pl-[1.6rem] text-sm leading-6 text-brand-muted">{clinic.address}</p> : null}
                {/* The clinic's number is listed here unless it is the main Medivue number shown beside it. */}
                {clinic.phone && clinic.phone !== siteConfig.phone ? (
                  <a href={phoneHref(clinic.phone)} className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary underline-offset-4 hover:underline">
                    <Phone aria-hidden="true" className="shrink-0 text-brand-secondary" size={17} />
                    {clinic.phone}
                  </a>
                ) : null}
                <p className="mt-3 flex-1 text-sm leading-6 text-brand-muted">
                  Call ahead to confirm opening hours and the services available at this clinic.
                </p>
                <Button href={`/clinics/${clinic.slug}`} variant="outline" className="mt-5 self-start">
                  Clinic Details
                </Button>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <aside {...reveal("left")} className="mv-panel p-7 pl-9 sm:p-9 sm:pl-11">
              <span aria-hidden="true" className="mv-rule mb-5" />
              <p className="mv-eyebrow text-brand-secondary">Company information</p>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-brand-white">We’re ready to help you find the right next step.</h2>
              <p className="mt-4 text-sm leading-6 text-brand-white/80">
                Contact {siteConfig.name} about service information, appointment requests or clinic visits.
              </p>
              <BookingTrigger variant="secondary" className="mt-6">
                Request an Appointment
              </BookingTrigger>
            </aside>
            <ContactForm />
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Ready to begin?"
        title="Book an appointment"
        description="Request a clinic visit or a home visit, and Medivue will confirm the details with you directly."
      >
        <BookingTrigger variant="secondary">
          Book an Appointment
        </BookingTrigger>
        <Button href="/clinics" variant="light">
          Our Clinics
        </Button>
      </CtaBand>
    </>
  );
}
