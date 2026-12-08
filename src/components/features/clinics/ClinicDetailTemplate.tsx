import Link from "next/link";
import { ArrowRight, Building2, Clock3, House, Mail, MapPin, MonitorSmartphone, Phone, type LucideIcon } from "lucide-react";
import { clinicLocation, phoneHref, type Clinic } from "@/data/clinics";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

interface ClinicDetailTemplateProps {
  clinic: Clinic;
}

const linkClassName =
  "inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

export function ClinicDetailTemplate({ clinic }: ClinicDetailTemplateProps) {
  const serviceNames = new Set(services.map((service) => service.name));
  const availableServices = clinic.availableServices.filter((name) => serviceNames.has(name));

  const contactRows: { label: string; value: string; href?: string; external?: boolean; Icon: LucideIcon }[] = [
    { label: "Location", value: clinicLocation(clinic), Icon: MapPin },
    { label: "Address", value: clinic.address ?? "Street address to be confirmed. Call the clinic for directions.", Icon: MapPin },
    ...(clinic.phone ? [{ label: "Phone", value: clinic.phone, href: phoneHref(clinic.phone), Icon: Phone }] : []),
    ...(clinic.email ? [{ label: "Email", value: clinic.email, href: `mailto:${clinic.email}`, Icon: Mail }] : []),
    { label: "Opening hours", value: clinic.openingHours ?? "Opening hours to be confirmed. Call ahead before you visit.", Icon: Clock3 },
  ];

  const careSettings: { title: string; text: string; href: string; linkLabel: string; Icon: LucideIcon }[] = [
    { title: "Clinic visits", text: "Request an appointment at this clinic.", href: "/book-appointment", linkLabel: "Book an appointment", Icon: Building2 },
    { title: "Home visits", text: "Selected services may be available at home nearby.", href: "/clinics#homecare-availability", linkLabel: "Check availability", Icon: House },
    { title: "Online consultation", text: "Start with a remote conversation, where suitable.", href: "/online-consultation", linkLabel: "Learn more", Icon: MonitorSmartphone },
  ];

  return (
    <>
      <PageHero
        eyebrow="Medivue Clinic"
        crumb={clinic.name}
        parent={{ label: "Our Clinics", href: "/clinics" }}
        title={clinic.name}
        description={clinic.description}
        image={clinic.image ? { src: clinic.image, alt: clinic.name } : { ...siteImages.clinic, caption: "Illustrative stock photo; not a photograph of this clinic." }}
      >
        <p className="mb-6 flex items-center gap-2 text-base font-semibold text-brand-primary sm:text-lg">
          <MapPin aria-hidden="true" size={20} className="shrink-0 text-brand-secondary" />
          {clinicLocation(clinic)}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/book-appointment">Book an Appointment</Button>
          {clinic.phone ? (
            <Button href={phoneHref(clinic.phone)} variant="outline">
              Call the Clinic
            </Button>
          ) : null}
        </div>
      </PageHero>

      <Section tone="white">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Clinic Information"
            title="Location and contact"
            description="Contact Medivue to confirm current clinic information and service availability."
          />
          <div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {contactRows.map(({ label, value, href, Icon }) => (
                <li key={label} className="mv-card flex items-start gap-4 p-5 pt-7">
                  <IconTile Icon={Icon} size="sm" />
                  <div className="min-w-0">
                    <p className="mv-eyebrow text-[0.62rem] text-brand-muted">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block break-all font-heading text-base font-bold text-brand-primary hover:text-brand-primary-deep">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm leading-6 text-brand-text">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {clinic.mapUrl ? (
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-primary px-6 py-3 font-heading text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] text-brand-primary transition-colors hover:bg-brand-primary hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                Get directions
              </a>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container>
          <SectionHeading level="h2" subtitle="Clinic Services" title="Services at this clinic" />
          {availableServices.length ? (
            <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
              {availableServices.map((name) => {
                const service = services.find((item) => item.name === name);
                return (
                  <li key={name}>
                    <Button href={service?.href ?? "/services"} variant="secondary">{name}</Button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <Notice surface="white" className="mx-auto mt-10 max-w-2xl" title="Service list to be confirmed">
              Contact Medivue to confirm which services are available at this clinic. Explore all Medivue services on the{" "}
              <Link href="/services" className="font-semibold text-brand-primary underline-offset-4 hover:underline">
                services page
              </Link>
              .
            </Notice>
          )}
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {careSettings.map(({ title, text, href, linkLabel, Icon }) => (
              <li key={title} className="mv-card mv-card-hover flex flex-col p-6 pt-8">
                <IconTile Icon={Icon} tone="primary" />
                <h3 className="mt-4 text-lg font-bold text-brand-primary">{title}</h3>
                <p className="mt-1 flex-1 text-sm leading-6 text-brand-muted">{text}</p>
                <Link href={href} className={`${linkClassName} mt-4`}>
                  {linkLabel} <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Plan your visit"
        title={`Visit ${clinic.name}`}
        description="Call ahead to confirm opening hours and service availability before you visit, or request an appointment online."
      />
    </>
  );
}
