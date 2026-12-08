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
          <Button href="/book-appointment">Book an Appointment</Button>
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
                <li key={topic} className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-semibold text-brand-primary">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-secondary" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container className="grid gap-6 lg:grid-cols-2">
          <article {...reveal("up")} className="rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border sm:p-8">
            <IconTile Icon={Users} />
            <p className="mv-eyebrow mt-5 text-brand-primary">Explore the service</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-primary">Who may consider this service?</h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">{whoMayBenefit}</p>
          </article>
          <article {...reveal("up", 1)} className="rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border sm:p-8">
            <IconTile Icon={MessageSquareText} />
            <p className="mv-eyebrow mt-5 text-brand-primary">Topics to discuss</p>
            <h2 className="mt-2 text-2xl font-bold text-brand-primary">Healthcare needs</h2>
            <p className="mt-4 text-base leading-7 text-brand-muted">
              These are broad topics to help start a conversation. A healthcare professional can discuss your individual circumstances.
            </p>
            <ul className="mt-5 space-y-3">
              {careTopics.map((topic, index) => (
                <li key={topic} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2 border-t border-brand-border pt-3">
                  <span aria-hidden="true" className="font-heading text-sm font-bold text-brand-primary/60">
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
          <ol {...reveal("left")} className="mv-chevrons grid gap-2 rounded-[2rem] p-3 text-brand-white sm:grid-cols-2" aria-label="The Medivue approach">
            {medivueApproach.map((item, index) => (
              <li key={item.title} className="rounded-3xl p-5 sm:p-6">
                <span className="font-heading text-3xl font-bold text-brand-secondary">{String(index + 1).padStart(2, "0")}</span>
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
            <li className="flex flex-col rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border">
              <IconTile Icon={House} tone="primary" />
              <h3 className="mt-4 text-lg font-bold text-brand-primary">Home-based care</h3>
              <p className="mt-1 flex-1 text-sm leading-6 text-brand-muted">Where available for this service and your area.</p>
              <Link href="/clinics#homecare-availability" className={`${linkClassName} mt-4`}>
                Check availability <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </li>
            <li className="flex flex-col rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border">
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
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-soft p-6 ring-1 ring-brand-border sm:flex-row sm:items-center sm:p-8">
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
                    className="group flex h-full items-center gap-4 rounded-2xl bg-brand-white p-4 ring-1 ring-brand-border transition-all hover:-translate-y-0.5 hover-brand-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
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
