import { Building2, HeartPulse, House, Stethoscope } from "lucide-react";
import type { HealthcareService } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisualPlaceholder } from "@/components/ui/VisualPlaceholder";
import Image from "next/image";

interface ServicePageTemplateProps {
  service: HealthcareService;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const { name, description, overview, whoMayBenefit, careTopics, Icon, image } = service;

  return (
    <>
      <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Medivue Healthcare Service
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">
              {name}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-brand-muted sm:text-lg">{description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/book-appointment">Book an Appointment</Button>
              <Button href="/contact" variant="outline">
                Contact Medivue
              </Button>
            </div>
          </div>
          {image ? (
            <div>
              <Image
                src={image.src}
                alt={image.alt}
                width={900}
                height={600}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[3/2]"
                style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
              />
              <p className="mt-2 text-xs text-brand-muted">
                Illustrative stock photo; pictured people are not Medivue staff or patients.
              </p>
            </div>
          ) : (
            <VisualPlaceholder Icon={Icon} label={`${name} service information`} tone="blue" className="min-h-64 sm:min-h-80" />
          )}
        </Container>
      </section>

      <section className="bg-brand-white py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-secondary/25 text-brand-primary">
              <HeartPulse aria-hidden="true" size={24} />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-primary">
                Service Overview
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-brand-text">About {name}</h2>
            </div>
          </div>
          <p className="max-w-3xl text-base leading-7 text-brand-muted">{overview}</p>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-brand-border bg-brand-white p-6 sm:p-8">
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Explore the Service"
              title="Who May Consider This Service?"
              description={whoMayBenefit}
            />
          </article>
          <article className="rounded-3xl border border-brand-border bg-brand-white p-6 sm:p-8">
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Topics to Discuss"
              title="Healthcare Needs"
              description="These are broad topics to help start a conversation. A healthcare professional can discuss your individual circumstances."
            />
            <ul className="mt-5 space-y-3">
              {careTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-3 text-sm text-brand-text sm:text-base">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-brand-primary" />
                  {topic}
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </section>

      <section className="bg-brand-white py-14 sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <VisualPlaceholder
            Icon={Stethoscope}
            label={`${name} service approach`}
            className="min-h-64 sm:min-h-80"
          />
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="A Personalised Conversation"
              title="Service Approaches"
              description="Specific approaches depend on the service and individual circumstances. A healthcare professional can discuss options with you."
            />
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
        <Container className="grid items-center gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Care Settings"
              title="Homecare and Clinic Availability"
              description="Availability may vary depending on your location and the selected service. Contact Medivue to confirm."
            />
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-brand-border bg-brand-white p-5">
              <House aria-hidden="true" className="shrink-0 text-brand-primary" size={22} />
              <span className="text-sm font-medium text-brand-text">Home-based care, where available</span>
            </div>
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-brand-border bg-brand-white p-5">
              <Building2 aria-hidden="true" className="shrink-0 text-brand-primary" size={22} />
              <span className="text-sm font-medium text-brand-text">Clinic-based care, where available</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-white py-14 sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-border bg-brand-soft p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-primary">
              Meet the Professionals
            </p>
            <h2 className="mt-2 text-xl font-semibold text-brand-text sm:text-2xl">
              Learn about Medivue’s healthcare professionals
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-brand-muted sm:text-base">
              Verified professional profiles will be shared when approved information is available.
            </p>
          </div>
          <Button href="/professionals" variant="outline" className="shrink-0">
            Our Professionals
          </Button>
        </Container>
      </section>

      <section className="home-final-cta-background py-14 text-brand-white sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-secondary">
              Next Steps
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-brand-white sm:text-3xl">
              Learn more about {name}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-brand-white/80 sm:text-base">
              Contact Medivue to ask about this service and confirm what may be available in your location.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/book-appointment" className="w-full sm:w-auto">
                Book an Appointment
              </Button>
              <Button
                href="/contact"
                variant="outline"
                className="border-brand-white/60 text-brand-white hover:bg-brand-white/10 sm:w-auto"
              >
                Contact Medivue
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

