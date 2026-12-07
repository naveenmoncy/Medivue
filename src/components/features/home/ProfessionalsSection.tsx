import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

export function ProfessionalsSection() {
  return (
    <section className="bg-brand-soft py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Professionals"
            title="Care Led by Healthcare Professionals"
            description="Medivue brings together professional healthcare services for different needs. Learn more about the people and services that may support your care."
          />
          <Button href="/professionals" variant="outline" className="mt-8">
            Meet Our Professionals
          </Button>
        </div>
        <div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] mv-slant-edge">
            <Image src={siteImages.about.src} alt={siteImages.about.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[center_35%]" />
          </div>
          <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue professionals.</p>
        </div>
      </Container>
    </section>
  );
}
