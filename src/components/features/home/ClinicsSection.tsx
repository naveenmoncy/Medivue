import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

export function ClinicsSection() {
  return (
    <section className="bg-brand-soft py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Image src={siteImages.clinic.src} alt={siteImages.clinic.alt} width={4000} height={3000} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[3/2]" />
          <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; not a photograph of Medivue’s Pallikkal clinic.</p>
        </div>
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Clinics"
            title="Find a Medivue Clinic"
            description="Medivue Physiotherapy – Pallikkal is located in Pallikkal, Kerala. Contact Medivue to confirm service availability."
          />
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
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
