import type { Metadata } from "next";
import { ServiceCard } from "@/components/features/services/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { servicePillars } from "@/data/brand";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Healthcare Services | Medivue",
  description:
    "Explore Medivue’s healthcare and wellness services, including physiotherapy, occupational therapy, home nursing, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Medivue Healthcare & Wellness"
        crumb="Services"
        title="Our Healthcare Services"
        description="Restoring Movement. Rebuilding Strength. Empowering Independence."
        image={{ src: siteImages.brandWellnessStretch.src, alt: siteImages.brandWellnessStretch.alt, caption: "Illustrative brand visual" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/book-appointment">Book an Appointment</Button>
          <Button href="/contact" variant="outline">Ask About a Programme</Button>
        </div>
      </PageHero>

      <section className="bg-brand-white py-12 sm:py-16" aria-label="Medivue service pillars">
        <Container>
          <SectionHeading subtitle="Our Programmes" title="Four pillars of care" description="Explore Medivue’s brochure service areas. Contact Medivue to discuss programme details and availability." />
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
            {servicePillars.map((pillar) => (
              <article key={pillar.slug} id={pillar.slug} className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-brand-white">
                <Image src={pillar.image} alt={pillar.alt} width={900} height={500} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[16/7] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h2 className="text-2xl font-semibold text-brand-primary">{pillar.title}</h2>
                  {pillar.description ? <p className="mt-3 leading-6 text-brand-muted">{pillar.description}</p> : null}
                  {pillar.programs.length ? <ul className="mt-4 space-y-2 leading-6">{pillar.programs.map((program) => <li key={program} className="border-l-2 border-brand-secondary pl-3 text-brand-text">{program}</li>)}</ul> : null}
                  <Link href="/contact" className="mt-auto inline-flex min-h-10 items-center pt-5 font-semibold text-brand-primary hover:underline">Contact Medivue</Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-center text-xs text-brand-muted">Photographs are illustrative stock images; pictured people are not identified as Medivue patients or staff.</p>
        </Container>
      </section>

      <section className="bg-brand-soft py-12 sm:py-16 lg:py-20" aria-label="Additional healthcare services">
        <Container>
          <SectionHeading subtitle="Additional Services" title="More healthcare services" description="These existing service categories remain available to explore. Contact Medivue to confirm current availability." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-border bg-brand-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-brand-primary sm:text-2xl">
              Explore the next step for your care
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-brand-muted sm:text-base">
              Appointment information is available from Medivue. Service and location availability may vary.
            </p>
          </div>
          <Button href="/book-appointment" className="shrink-0">
            Book an Appointment
          </Button>
        </Container>
      </section>
    </>
  );
}
