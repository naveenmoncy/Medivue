import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import type { Clinic } from "@/data/clinics";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";

interface ClinicDetailTemplateProps {
  clinic: Clinic;
}

export function ClinicDetailTemplate({ clinic }: ClinicDetailTemplateProps) {
  const serviceNames = new Set(services.map((service) => service.name));
  const availableServices = clinic.availableServices.filter((name) => serviceNames.has(name));

  return (
    <>
      <PageHero
        eyebrow="Medivue Clinic"
        crumb={clinic.name}
        parent={{ label: "Our Clinics", href: "/clinics" }}
        title={clinic.name}
        description={clinic.description}
        image={clinic.image ? { src: clinic.image, alt: clinic.name } : undefined}
      >
        <p className="mb-6 flex items-center gap-2 text-base font-semibold text-brand-primary sm:text-lg">
          <MapPin aria-hidden="true" size={20} className="shrink-0 text-brand-secondary" />
          {[clinic.area, clinic.city].filter(Boolean).join(", ")}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/book-appointment">Book an Appointment</Button>
          <Button href={siteConfig.phoneHref} variant="outline">Contact Medivue</Button>
        </div>
      </PageHero>

      <section className="bg-brand-white py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Clinic Information"
            title="Location and contact"
            description="Contact Medivue to confirm current clinic information and service availability."
          />
          <div className="space-y-4">
            {clinic.address ? (
              <p className="flex items-start gap-3 rounded-2xl border border-brand-border bg-brand-soft p-5 text-sm leading-6 text-brand-text">
                <MapPin aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-brand-primary" />{clinic.address}
              </p>
            ) : null}
            {clinic.phone ? (
              <a href={siteConfig.phoneHref} className="flex items-center gap-3 rounded-2xl border border-brand-border p-5 text-sm text-brand-text hover:border-brand-primary">
                <Phone aria-hidden="true" size={20} className="shrink-0 text-brand-primary" />{clinic.phone}
              </a>
            ) : null}
            {clinic.email ? (
              <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 break-all rounded-2xl border border-brand-border p-5 text-sm text-brand-text hover:border-brand-primary">
                <Mail aria-hidden="true" size={20} className="shrink-0 text-brand-primary" />{clinic.email}
              </a>
            ) : null}
            {clinic.openingHours ? (
              <p className="flex items-start gap-3 rounded-2xl border border-brand-border p-5 text-sm leading-6 text-brand-text">
                <Clock3 aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-brand-primary" />{clinic.openingHours}
              </p>
            ) : null}
            {clinic.mapUrl ? (
              <a href={clinic.mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-primary hover:bg-brand-primary/5">
                Get directions
              </a>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-16">
        <Container>
          <SectionHeading level="h2" subtitle="Clinic Services" title="Services at this clinic" />
          {availableServices.length ? (
            <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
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
            <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-brand-muted">
              Contact Medivue to confirm service availability.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}

