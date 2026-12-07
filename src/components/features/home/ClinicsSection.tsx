import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { siteImages } from "@/data/images";

export function ClinicsSection() {
  return (
    <section className="bg-brand-white py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative lg:order-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem]">
            <Image src={siteImages.clinic.src} alt={siteImages.clinic.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 left-4 flex flex-col rounded-2xl bg-brand-primary p-5 text-brand-white shadow-xl sm:left-8">
            <p className="mv-eyebrow text-[0.68rem] text-brand-secondary">Visit us</p>
            <p className="mt-2 flex items-center gap-2 font-heading text-lg font-bold">
              <MapPin aria-hidden="true" size={18} className="text-brand-secondary" />
              {siteConfig.clinicName}
            </p>
            <a href={siteConfig.phoneHref} className="mt-1 flex items-center gap-2 text-sm text-brand-white/85 hover:text-brand-white">
              <Phone aria-hidden="true" size={15} className="text-brand-secondary" />
              {siteConfig.phone}
            </a>
          </div>
          <p className="mt-10 text-xs text-brand-muted">Illustrative stock photo; not a photograph of Medivue’s Pallikkal clinic.</p>
        </div>
        <div className="lg:order-1">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Clinics"
            title="Find a Medivue Clinic"
            description="Medivue Physiotherapy – Pallikkal is located in Pallikkal, Kerala. Contact Medivue to confirm service availability."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/clinics" variant="outline">
              Explore Our Clinics
            </Button>
            <Button href="/clinics#homecare-availability" variant="secondary">
              Check Homecare Availability
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
