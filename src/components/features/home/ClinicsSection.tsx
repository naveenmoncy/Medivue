import { ArrowRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { clinicCities, clinics } from "@/data/clinics";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function ClinicsSection() {
  return (
    <section className="bg-brand-white py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div {...reveal("right")} className="relative lg:order-2">
          <div className="relative aspect-[3/2] overflow-hidden mv-slant-edge">
            <Image src={siteImages.clinic.src} alt={siteImages.clinic.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <span aria-hidden="true" className="mv-stroke -top-4 left-[6%] h-24" />
          <p className="mt-3 text-right text-xs text-brand-muted">Illustrative stock photo; not a photograph of a Medivue clinic.</p>
        </div>
        <div className="lg:order-1">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Clinics"
            title="Find a Medivue clinic near you"
            description={`Medivue Physiotherapy clinics in ${clinicCities.join(", ")}, with the same personalised, multidisciplinary care at each.`}
          />
          <ul className="mt-8 divide-y divide-brand-border border-y border-brand-border">
            {clinics.map((clinic, index) => (
              <li key={clinic.id} {...reveal("up", index + 1)}>
                <Link
                  href={`/clinics/${clinic.slug}`}
                  className="group flex items-center gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-primary-soft text-brand-primary">
                    <MapPin aria-hidden="true" size={18} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-heading text-base font-bold text-brand-primary">{clinic.name}</span>
                    <span className="block text-sm text-brand-muted">{clinic.city}</span>
                  </span>
                  <ArrowRight aria-hidden="true" size={18} className="text-brand-secondary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/clinics" variant="outline">
              All Clinics
            </Button>
            <Button href="/clinics#homecare-availability" variant="accent">
              Check Home Visit Availability
            </Button>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-12 items-center gap-2 font-heading text-base font-bold tracking-[0.06em] text-brand-primary transition-colors hover:text-brand-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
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
