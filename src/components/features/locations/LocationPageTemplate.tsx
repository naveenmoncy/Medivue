import { ArrowRight, Building2, House, MapPin, MonitorSmartphone, Phone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { IconTile } from "@/components/ui/IconTile";
import { fitTitleStyle } from "@/components/ui/MarkedText";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { brochureStories, focusAreas } from "@/data/brand";
import { clinics } from "@/data/clinics";
import { siteImages } from "@/data/images";
import { serviceAreaLabel, serviceAreas, type ServiceArea } from "@/data/locations";
import { consultationModeLabels, type ConsultationMode } from "@/lib/professionals/types";
import { reveal } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

interface LocationPageTemplateProps {
  area: ServiceArea;
}

const careModeIcons: Record<ConsultationMode, LucideIcon> = {
  clinic: Building2,
  home: House,
  online: MonitorSmartphone,
};

const linkClassName =
  "inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-bridge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

// One page per place Medivue serves: how people from there can receive care, common concerns,
// the Medivue clinics, their questions, and the other places served. No place is presented as a base,
// and clinic cards show the display name only: clinic locations appear on the Contact and clinic pages.
export function LocationPageTemplate({ area }: LocationPageTemplateProps) {
  const label = serviceAreaLabel(area);
  const otherAreas = serviceAreas.filter((other) => other.slug !== area.slug);

  return (
    <>
      <PageHero
        eyebrow="Areas we serve"
        crumb={label}
        parent={{ label: "Areas We Serve", href: "/locations" }}
        title={area.headline}
        description={area.summary}
        image={{ ...siteImages.homepageHero, caption: "Illustrative stock photo; not a photograph of a Medivue clinic." }}
      >
        <p className="mb-6 flex items-center gap-2 text-base font-semibold text-brand-primary sm:text-lg">
          <MapPin aria-hidden="true" size={20} className="shrink-0 text-brand-secondary" />
          {`Area we serve: ${label}, ${area.district} district, Kerala`}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookingTrigger>Book an Appointment</BookingTrigger>
          <Button href={siteConfig.phoneHref} variant="outline">
            <Phone aria-hidden="true" size={16} /> Call Medivue
          </Button>
        </div>
      </PageHero>

      {/* overflow-x-clip: the care cards slide in from the right; until they do, they must not
          widen the page on phones. */}
      <Section tone="white" className="overflow-x-clip">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div {...reveal("up")} className="mv-fit">
            <span aria-hidden="true" className="mv-rule mb-5" />
            <p className="mv-eyebrow mb-4 text-brand-primary">{`Medivue for ${area.name}`}</p>
            <h2
              style={fitTitleStyle(`Care for ${label}`)}
              className="mv-fit-title text-[length:min(1.9rem,var(--mv-fit))] font-bold leading-[1.12] text-brand-primary sm:text-[length:min(2.25rem,var(--mv-fit))]"
            >
              {`Care for ${label}`}
            </h2>
            {area.intro.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-2xl text-base leading-7 text-brand-text sm:text-lg sm:leading-8">
                {paragraph}
              </p>
            ))}
            <div className="mt-8">
              <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Nearby places</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Places near ${label}`}>
                {area.nearbyAreas.map((place) => (
                  <li key={place} className="rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-semibold text-brand-text">
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="grid gap-4" aria-label={`Ways to receive care in ${label}`}>
            {area.careModes.map(({ mode, note }, index) => {
              const Icon = careModeIcons[mode];
              return (
                <li key={mode} {...reveal("right", index)} className="mv-card mv-card-hover flex flex-col p-6 pt-8">
                  <IconTile Icon={Icon} tone={mode === "clinic" ? "primary" : "soft"} />
                  <h3 className="mt-4 text-lg font-bold text-brand-primary">{consultationModeLabels[mode]}</h3>
                  <p className="mt-1 flex-1 text-sm leading-6 text-brand-muted">{note}</p>
                  {mode === "clinic" ? (
                    <Link href="/clinics" className={`${linkClassName} mt-4`}>
                      Our clinics <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  ) : mode === "home" ? (
                    <BookingTrigger appearance="link" className={`${linkClassName} mt-4`}>
                      Request a home visit <ArrowRight aria-hidden="true" size={16} />
                    </BookingTrigger>
                  ) : (
                    <Link href="/online-consultation" className={`${linkClassName} mt-4`}>
                      How online consultation works <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container>
          <SectionHeading
            level="h2"
            subtitle="What people come to us for"
            title={`Physiotherapy and rehabilitation for ${area.name}`}
            description={brochureStories.concernsLead}
          />
          <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2" aria-label="Common concerns">
            {brochureStories.concerns.map((concern) => (
              <li key={concern} className="rounded-full border border-brand-border bg-brand-white px-3.5 py-1.5 text-sm font-semibold text-brand-primary">
                {concern}
              </li>
            ))}
          </ul>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((focus, index) => (
              <li key={focus.id} {...reveal("up", index)}>
                <Link
                  href={focus.href}
                  className="mv-card mv-card-hover group flex h-full flex-col p-6 pt-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <p className="font-heading text-[0.68rem] font-semibold uppercase leading-5 tracking-[0.14em] text-brand-primary">{focus.name}</p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-brand-primary">{focus.heading}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{focus.summary}</p>
                  <span className={`${linkClassName} mt-4 group-hover:text-brand-bridge`}>
                    Explore <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Medivue clinics"
            title="Find a clinic"
            description={`Medivue International runs Medivue Physiotherapy clinics in Kerala. When you call, the team suggests the most convenient one for people from ${area.name}.`}
          />
          <div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {clinics.map((clinic) => (
                <li key={clinic.id} className="mv-card flex items-start gap-4 p-5 pt-7">
                  <IconTile Icon={Building2} tone="primary" />
                  <div className="min-w-0">
                    <p className="font-heading text-base font-bold text-brand-primary">{clinic.displayName}</p>
                    {clinic.cardSummary ? <p className="mt-1 text-sm leading-6 text-brand-text">{clinic.cardSummary}</p> : null}
                    <Link href={`/clinics/${clinic.slug}`} className={`${linkClassName} mt-3`}>
                      Clinic details <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/clinics" variant="outline">
                All Clinics
              </Button>
              <Button href="/contact" variant="accent">
                Contact Medivue
              </Button>
            </div>
            <Notice className="mt-5">Call ahead to confirm opening hours and the services available at a clinic before you travel.</Notice>
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark aria-labelledby={`faq-${area.slug}-title`}>
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div id={`faq-${area.slug}-title`}>
            <SectionHeading level="h2" align="left" subtitle="Questions" title={`Physiotherapy in ${area.name}: your questions`} />
          </div>
          <FaqList items={area.faqs} className="bg-brand-white px-5 sm:px-6" />
        </Container>
      </Section>

      <Section tone="white" padding="compact">
        <Container>
          <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Other areas we serve</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {otherAreas.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/locations/${other.slug}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-brand-border bg-brand-white px-4 text-sm font-semibold text-brand-primary transition-colors hover:border-brand-bridge hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  {serviceAreaLabel(other)}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Take your first step today."
        title={`Book an appointment from ${area.name}`}
        description="Request an appointment and the Medivue team will call to confirm the setting, the professional and the time."
      />
    </>
  );
}
