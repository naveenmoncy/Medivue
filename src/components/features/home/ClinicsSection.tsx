import { ArrowRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { siteConfig } from "@/config/site";
import { clinicCityList, clinics, hasMultipleClinics } from "@/data/clinics";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function ClinicsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10 opacity-60" />
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div {...reveal("right")} className="lg:order-2">
          <SlantedMedia image={siteImages.clinic} caption="Illustrative stock photo; not a photograph of a Medivue clinic." />
        </div>
        <div className="lg:order-1">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Clinics"
            title={hasMultipleClinics ? "Find a Medivue clinic near you" : "Visit a Medivue clinic"}
            description={
              hasMultipleClinics
                ? `Medivue Physiotherapy clinics in ${clinicCityList}, with the same personalised, multidisciplinary care at each.`
                : `Personalised, multidisciplinary physiotherapy and rehabilitation at Medivue Physiotherapy in ${clinicCityList}.`
            }
          />
          <ul className="mt-8 divide-y divide-brand-border border-y border-brand-border">
            {clinics.map((clinic, index) => (
              <li key={clinic.id} {...reveal("up", index + 1)}>
                <Link
                  href={`/clinics/${clinic.slug}`}
                  className="group flex items-center gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <IconTile Icon={MapPin} size="sm" className="transition-colors group-hover:text-brand-bridge" />
                  <span className="flex-1">
                    <span className="block font-heading text-base font-bold text-brand-primary transition-colors group-hover:text-brand-bridge">{clinic.name}</span>
                    <span className="block text-sm text-brand-muted">{clinic.city}</span>
                  </span>
                  <ArrowRight aria-hidden="true" size={18} className="text-brand-secondary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/clinics" variant="outline">
              {hasMultipleClinics ? "All Clinics" : "Clinic Information"}
            </Button>
            <Button href="/clinics#homecare-availability" variant="accent">
              Check Home Visit Availability
            </Button>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-12 items-center gap-2 font-heading text-base font-bold tracking-[0.06em] text-brand-primary transition-colors hover:text-brand-bridge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <Phone aria-hidden="true" size={18} className="text-brand-secondary" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
