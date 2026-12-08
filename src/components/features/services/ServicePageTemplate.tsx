import Link from "next/link";
import { ArrowRight, Building2, House, MessageSquareText, Users } from "lucide-react";
import type { HealthcareService } from "@/data/services";
import { services } from "@/data/services";
import { medivueApproach } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

interface ServicePageTemplateProps {
  service: HealthcareService;
}

const linkClassName =
  "inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary";

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const { name, description, overview, whoMayBenefit, careTopics, Icon, image } = service;
  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Medivue Healthcare Service"
        crumb={name}
        parent={{ label: "Services", href: "/services" }}
        title={name}
        description={description}
        image={image ? { src: image.src, alt: image.alt, objectPosition: image.objectPosition, caption: "Illustrative stock photo; pictured people are not Medivue staff or patients." } : undefined}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookingTrigger>Book an Appointment</BookingTrigger>
          <Button href="/contact" variant="outline">
            Contact Medivue
          </Button>
        </div>
      </PageHero>

      <Section tone="white">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex items-start gap-4">
            <IconTile Icon={Icon} tone="primary" size="lg" />
            <div>
              <p className="mv-eyebrow text-brand-primary">Service overview</p>
              <h2 className="mt-2 text-2xl font-bold text-brand-primary sm:text-3xl">About {name}</h2>
            </div>
          </div>
          <div>
            <p className="max-w-3xl text-base leading-7 text-brand-text sm:text-lg sm:leading-8">{overview}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Care topics">
              {careTopics.map((topic) => (
                <li key={topic} className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-white px-3.5 py-1.5 text-sm font-semibold text-brand-primary">
                  <span aria-hidden="true" className="h-2.5 w-1 -skew-x-12 bg-linear-to-b from-brand-bridge to-brand-secondary" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container className="grid gap-6 lg:grid-cols-2">
          <article {...reveal("up")} className="mv-card mv-card-hover p-6 pt-9 sm:p-8 sm:pt-10">
            <IconTile Icon={Users} />
            <p className="mv-eyebrow mt-5 text-brand-primary">Explore the service</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-primary">Who may consider this service?</h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">{whoMayBenefit}</p>
          </article>
          <article {...reveal("up", 1)} className="mv-card mv-card-hover p-6 pt-9 sm:p-8 sm:pt-10">
            <IconTile Icon={MessageSquareText} />
            <p className="mv-eyebrow mt-5 text-brand-primary">Topics to discuss</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-primary">Healthcare needs</h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">
              These are broad topics to help start a conversation. A healthcare professional can discuss your individual circumstances.
            </p>
            <ul className="mt-5 space-y-3">
              {careTopics.map((topic, index) => (
                <li key={topic} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2 border-t border-brand-border pt-3">
                  <span aria-hidden="true" className="mv-num text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base text-brand-text">{topic}</span>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <ol {...reveal("left")} className="mv-panel grid gap-2 p-3 pl-6 sm:grid-cols-2" aria-label="The Medivue approach">
            {medivueApproach.map((item, index) => (
              <li key={item.title} className="rounded-md p-5 sm:p-6">
                <span className="mv-num mv-num-light text-3xl">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-white/80">{item.description}</p>
              </li>
            ))}
          </ol>
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="A Personalised Conversation"
              title="Service approaches"
              description="Specific approaches depend on the service and individual circumstances. A healthcare professional can discuss options with you, guided by the four Medivue principles."
            />
            <Button href="/contact" variant="outline" className="mt-8">
              Ask a Question
            </Button>
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Care Settings"
            title="Homecare and clinic availability"
            description="Availability may vary depending on your location and the selected service. Contact Medivue to confirm."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            <li className="mv-card mv-card-hover flex flex-col p-6 pt-8">
              <IconTile Icon={House} tone="primary" />
              <h3 className="mt-4 text-lg font-bold text-brand-primary">Home-based care</h3>
              <p className="mt-1 flex-1 text-sm leading-6 text-brand-muted">Where available for this service and your area.</p>
              <Link href="/clinics#homecare-availability" className={`${linkClassName} mt-4`}>
                Check availability <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </li>
            <li className="mv-card mv-card-hover flex flex-col p-6 pt-8">
              <IconTile Icon={Building2} tone="primary" />
              <h3 className="mt-4 text-lg font-bold text-brand-primary">Clinic-based care</h3>
              <p className="mt-1 flex-1 text-sm leading-6 text-brand-muted">At a Medivue Physiotherapy clinic near you, where available.</p>
              <Link href="/clinics" className={`${linkClassName} mt-4`}>
                Our clinics <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </li>
          </ul>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="mv-card mv-tint flex flex-col items-start justify-between gap-6 border-transparent p-6 pt-8 sm:flex-row sm:items-center sm:p-8 sm:pt-10">
            <div>
              <p className="mv-eyebrow text-brand-primary">Meet the professionals</p>
              <h2 className="mt-2 text-xl font-bold text-brand-primary sm:text-2xl">Learn about Medivue’s healthcare professionals</h2>
              <p className="mt-2 max-w-2xl text-sm text-brand-muted sm:text-base">
                Verified professional profiles will be shared when approved information is available.
              </p>
            </div>
            <Button href="/professionals" variant="outline" className="shrink-0">
              Our Professionals
            </Button>
          </div>

          <div className="mt-14">
            <SectionHeading level="h2" align="left" subtitle="More Ways We Care" title="Other healthcare services" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((other, index) => (
                <li key={other.slug} {...reveal("up", index % 3)}>
                  <Link
                    href={other.href}
                    className="mv-card mv-card-hover group flex h-full items-center gap-4 p-4 pt-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                  >
                    <IconTile Icon={other.Icon} size="sm" />
                    <span className="flex-1 font-heading text-base font-bold text-brand-primary">{other.name}</span>
                    <ArrowRight aria-hidden="true" size={18} className="text-brand-secondary transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Next steps"
        title={`Learn more about ${name}`}
        description="Contact Medivue to ask about this service and confirm what may be available in your location."
      />
    </>
  );
}
