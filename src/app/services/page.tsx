import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, House, MonitorSmartphone, type LucideIcon } from "lucide-react";
import { ServiceCard } from "@/components/features/services/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging, programmeGroups, servicePillars } from "@/data/brand";
import { clinicReference, clinicVisitText, hasMultipleClinics } from "@/data/clinics";
import { siteImages } from "@/data/images";
import { services } from "@/data/services";
import { reveal } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

export const metadata: Metadata = pageMetadata({
  title: "Our Healthcare Services in Kerala",
  description:
    "Physiotherapy, occupational therapy, speech and language therapy, nutrition, home nursing and elder care from Medivue International: at Medivue Physiotherapy clinics, at home for selected services, or online where suitable.",
  path: "/services",
});

const careSettings: { title: string; text: string; href: string; linkLabel: string; Icon: LucideIcon }[] = [
  { title: "Clinic-based care", text: clinicVisitText, href: "/clinics", linkLabel: hasMultipleClinics ? "Our clinics" : "Our clinic", Icon: Building2 },
  { title: "Home-based care", text: "Selected services may be available at home. Availability varies by service and area.", href: "/clinics#homecare-availability", linkLabel: "Check homecare availability", Icon: House },
  { title: "Online consultation", text: "Remote guidance for enquiries where a first conversation can happen online.", href: "/online-consultation", linkLabel: "Online consultation", Icon: MonitorSmartphone },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Medivue International"
        crumb="Services"
        title="Our Healthcare Services"
        description={brandMessaging.positioning}
        image={{ ...siteImages.walkingFrameSupport, caption: "Illustrative stock photos" }}
        secondaryImage={siteImages.pictureCardActivity}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookingTrigger>Book an Appointment</BookingTrigger>
          <Button href="/contact" variant="outline">
            Ask About a Programme
          </Button>
        </div>
      </PageHero>

      <Section tone="white" aria-label="Medivue service pillars">
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Our Programmes"
            title="Four pillars of care"
            description={`Four programme areas, one personalised approach. Contact Medivue to discuss programme details and availability at ${clinicReference}.`}
          />
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
            {servicePillars.map((pillar, index) => (
              <article key={pillar.slug} id={pillar.slug} {...reveal("up", index % 2)} className="mv-card mv-card-hover flex h-full scroll-mt-28 flex-col">
                <div className="relative aspect-[16/8] overflow-hidden mv-slant-edge">
                  <Image src={pillar.image} alt={pillar.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Programme {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-2xl font-bold uppercase tracking-[0.04em] text-brand-primary">{pillar.title}</h3>
                  {pillar.description ? <p className="mt-3 text-base leading-7 text-brand-muted">{pillar.description}</p> : null}
                  {pillar.programs.length ? (
                    <ol className="mt-5 space-y-2.5">
                      {pillar.programs.map((program, programIndex) => (
                        <li key={program} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2 border-t border-brand-border pt-2.5 first:border-t-0 first:pt-0">
                          <span aria-hidden="true" className="mv-num text-sm">
                            {String(programIndex + 1).padStart(2, "0")}
                          </span>
                          <span className="text-base text-brand-text">{program}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  <Link
                    href="/contact"
                    className="mt-auto inline-flex min-h-10 items-center gap-2 self-start pt-6 font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                  >
                    Ask about this programme <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-center text-xs text-brand-muted">
            Photographs are illustrative stock images; pictured people are not identified as Medivue patients or staff.
          </p>
          <p className="mx-auto mt-10 max-w-2xl text-center font-heading text-xl font-semibold italic leading-snug text-brand-primary">
            {programmeGroups.closingLine}
          </p>
        </Container>
      </Section>

      <Section tone="soft" watermark aria-label="Additional healthcare services">
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Additional Services"
            title="More healthcare services"
            description="These service categories remain available to explore. Contact Medivue to confirm current availability."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div key={service.slug} className="h-full" {...reveal("up", index % 3)}>
                <ServiceCard service={service} headingLevel="h3" />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white" watermark>
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Care Settings"
            title="Care that fits your lifestyle"
            description="Choose the setting that may work for you. Services and availability can vary; Medivue will confirm what is possible."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {careSettings.map(({ title, text, href, linkLabel, Icon }, index) => (
              <li key={title} {...reveal("up", index)} className="mv-card mv-card-hover flex flex-col p-6 pt-8 sm:p-7 sm:pt-9">
                <IconTile Icon={Icon} tone="primary" />
                <h3 className="mt-5 text-xl font-bold text-brand-primary">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{text}</p>
                <Link
                  href={href}
                  className="mt-5 inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  {linkLabel} <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Not sure which service fits?"
        title="Talk to the Medivue team"
        description="Call Medivue or send an enquiry. The team can help you explore the right programme and confirm what is available near you."
      />
    </>
  );
}
