import Link from "next/link";
import { ArrowRight, Building2, Check, Clock3, House, Mail, MapPin, MonitorSmartphone, Phone, type LucideIcon } from "lucide-react";
import { getFocusArea } from "@/data/brand";
import { clinicLocation, isConfirmed, phoneHref, type Clinic } from "@/data/clinics";
import { services } from "@/data/services";
import { consultationModeLabels, type ConsultationMode } from "@/lib/professionals/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { MarkedText } from "@/components/ui/MarkedText";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";
import { FocusTag } from "@/components/features/clinics/FocusTag";
import { ClinicMediaSections } from "@/components/features/clinic-media/ClinicMediaSections";
import type { ClinicMedia } from "@/lib/content/types";

interface ClinicDetailTemplateProps {
  clinic: Clinic;
  /** Video and gallery from the content provider; the sections are left out when a clinic has none. */
  media?: ClinicMedia | null;
}

const linkClassName =
  "inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

// How each confirmed care option is presented. Entries without an href open the booking dialog.
const careOptionContent: Record<ConsultationMode, { text: string; linkLabel: string; href?: string; Icon: LucideIcon }> = {
  clinic: { text: "Request an appointment at this clinic.", linkLabel: "Request an appointment", Icon: Building2 },
  home: { text: "Care at home from this clinic’s team.", linkLabel: "Request a home visit", Icon: House },
  online: { text: "Start with a remote conversation, where suitable.", linkLabel: "Learn more", href: "/online-consultation", Icon: MonitorSmartphone },
};

/** The line shown in place of contact details the company has not confirmed yet. */
function missingContactLine(clinic: Clinic) {
  if (!clinic.address && !clinic.openingHours) return "Call the clinic for directions and opening hours.";
  if (!clinic.address) return "Call the clinic for directions.";
  if (!clinic.openingHours) return "Call the clinic to confirm opening hours before you visit.";
  return undefined;
}

// A clinic's own page. Sections appear only when the clinic has confirmed content for them, so a
// new clinic needs nothing but its data entry in src/data/clinics.ts:
// banner → primary specialisation → services, care options and features → video and gallery →
// location and contact.
export function ClinicDetailTemplate({ clinic, media }: ClinicDetailTemplateProps) {
  const serviceNames = new Set(services.map((service) => service.name));
  const availableServices = clinic.availableServices.filter((name) => serviceNames.has(name));
  const focus = clinic.primaryFocus ? getFocusArea(clinic.primaryFocus) : undefined;
  const programmes = (clinic.programmes ?? []).filter(isConfirmed);
  const careOptions = (clinic.careOptions ?? []).filter(isConfirmed);
  const features = clinic.features ?? [];
  const focusImage = focus ? (focus.clinic.image ?? focus.image) : undefined;
  const contactNote = missingContactLine(clinic);

  const contactRows: { label: string; value: string; href?: string; Icon: LucideIcon }[] = [
    { label: "Location", value: clinicLocation(clinic), Icon: MapPin },
    ...(clinic.address ? [{ label: "Address", value: clinic.address, Icon: MapPin }] : []),
    ...(clinic.phone ? [{ label: "Phone", value: clinic.phone, href: phoneHref(clinic.phone), Icon: Phone }] : []),
    ...(clinic.email ? [{ label: "Email", value: clinic.email, href: `mailto:${clinic.email}`, Icon: Mail }] : []),
    ...(clinic.openingHours ? [{ label: "Opening hours", value: clinic.openingHours, Icon: Clock3 }] : []),
  ];

  return (
    <>
      {/* A. Banner */}
      <PageHero
        eyebrow="Medivue Clinic"
        crumb={clinic.name}
        parent={{ label: "Our Clinics", href: "/clinics" }}
        title={clinic.name}
        description={clinic.description}
        image={clinic.image ? { src: clinic.image, alt: clinic.name } : { ...siteImages.clinic, caption: "Illustrative stock photo; not a photograph of this clinic." }}
      >
        {focus ? <FocusTag name={focus.name} className="mb-5" /> : null}
        <p className="mb-6 flex items-center gap-2 text-base font-semibold text-brand-primary sm:text-lg">
          <MapPin aria-hidden="true" size={20} className="shrink-0 text-brand-secondary" />
          {clinicLocation(clinic)}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookingTrigger>Request an Appointment</BookingTrigger>
          <Button href="#clinic-contact" variant="outline">
            Contact This Clinic
          </Button>
        </div>
      </PageHero>

      {/* B. Primary specialisation. overflow-x-clip keeps the photo's slide-in from adding a sideways scroll at 1024px. */}
      {focus ? (
        <Section tone="white" aria-labelledby="clinic-focus-title" className="overflow-x-clip">
          <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div {...reveal("up")}>
              <span aria-hidden="true" className="mv-rule mb-5" />
              <p className="mv-eyebrow mb-4 text-brand-primary">Primary specialisation</p>
              <h2 id="clinic-focus-title" className="text-[1.9rem] font-bold leading-[1.12] text-brand-primary sm:text-4xl lg:text-[2.75rem]">
                <MarkedText text={focus.name} />
              </h2>
              <p className="mt-4 font-heading text-lg font-semibold italic leading-snug text-brand-primary sm:text-xl">{focus.heading}</p>
              <p className="mt-5 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">{focus.clinic.focusSentence}</p>
              {programmes.length ? (
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {programmes.map((programme) => (
                    <li key={programme.name} className="flex items-start gap-2.5 text-base leading-7 text-brand-text">
                      <Check aria-hidden="true" size={18} className="mt-1.5 shrink-0 text-brand-primary" />
                      {programme.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 max-w-xl text-base leading-7 text-brand-text">{focus.clinic.programmesFallback}</p>
              )}
              <div className="mt-8">
                <BookingTrigger>Request an Appointment</BookingTrigger>
              </div>
            </div>
            {/* The focus photo shows a clinical scene for the specialisation, so it appears at every width;
                the rounded frame keeps the whole scene in view. */}
            {focusImage ? (
              <div {...reveal("right", 1)} className="mx-auto w-full max-w-xl lg:max-w-none">
                <SlantedMedia
                  image={focusImage}
                  shape="frame"
                  caption="Illustrative stock photo; not a photograph of this clinic."
                  aspect="aspect-[3/2]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {/* C–E. Services, care options and features */}
      <Section tone="soft" watermark>
        <Container>
          <SectionHeading level="h2" subtitle="Clinic Services" title={focus ? "Other services available" : "Services at this clinic"} />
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

          {careOptions.length ? (
            <div className="mt-14">
              <h3 className="text-center font-heading text-xl font-bold text-brand-primary">Ways to receive care here</h3>
              <ul className="mt-6 grid gap-5 md:grid-cols-3">
                {careOptions.map((option) => {
                  const { text, linkLabel, href, Icon } = careOptionContent[option.mode];
                  return (
                    <li key={option.mode} className="mv-card mv-card-hover flex flex-col p-6 pt-8">
                      <IconTile Icon={Icon} tone="primary" />
                      <h4 className="mt-4 text-lg font-bold text-brand-primary">{consultationModeLabels[option.mode]}</h4>
                      <p className="mt-1 flex-1 text-sm leading-6 text-brand-muted">{option.note ?? text}</p>
                      {href ? (
                        <Link href={href} className={`${linkClassName} mt-4`}>
                          {linkLabel} <ArrowRight aria-hidden="true" size={16} />
                        </Link>
                      ) : (
                        <BookingTrigger appearance="link" className={`${linkClassName} mt-4`}>
                          {linkLabel} <ArrowRight aria-hidden="true" size={16} />
                        </BookingTrigger>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          {features.length ? (
            <div className="mx-auto mt-14 max-w-3xl">
              <h3 className="text-center font-heading text-xl font-bold text-brand-primary">At this clinic</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <li key={feature} className="mv-card flex items-start gap-3 p-4 text-sm leading-6 text-brand-text">
                    <Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </Section>

      {/* Video and gallery, from the content provider */}
      {media ? <ClinicMediaSections clinicName={clinic.name} media={media} /> : null}

      {/* F. Location and contact */}
      <Section tone="white" id="clinic-contact" className="scroll-mt-28">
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
            {contactNote ? <p className="mt-5 text-sm leading-6 text-brand-muted">{contactNote}</p> : null}
            {clinic.mapUrl ? (
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-primary px-6 py-3 font-heading text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] max-sm:min-h-11 max-sm:px-5 max-sm:py-2.5 max-sm:text-[0.7rem] max-sm:tracking-[0.12em] text-brand-primary transition-colors hover:bg-brand-primary hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                Get directions
              </a>
            ) : null}
          </div>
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
