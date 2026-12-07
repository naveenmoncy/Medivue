import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

export function ProfessionalsSection() {
  return (
    <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Professionals"
            title="Care Led by Healthcare Professionals"
            description="Medivue brings together professional healthcare services for different needs. Learn more about the people and services that may support your care."
          />
          <Button href="/professionals" variant="outline" className="mt-7">
            Meet Our Professionals
          </Button>
        </div>
        <div>
          <Image src={siteImages.about.src} alt={siteImages.about.alt} width={900} height={600} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover object-[center_35%] sm:aspect-[3/2]" />
          <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue professionals.</p>
        </div>
      </Container>
    </section>
  );
}

