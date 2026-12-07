import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

export function OnlineConsultationSection() {
  return (
    <section className="bg-brand-primary/5 py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Online Consultation"
            title="Healthcare Guidance, Wherever You Are"
            description="Learn about Medivue’s online consultation service and explore possible next steps for your healthcare needs."
          />
          <Button href="/online-consultation" className="mt-7">
            Book an Online Consultation
          </Button>
        </div>
        <Image src={siteImages.onlineConsultation.src} alt={siteImages.onlineConsultation.alt} width={3657} height={5485} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover object-center sm:aspect-[3/2]" />
      </Container>
    </section>
  );
}

