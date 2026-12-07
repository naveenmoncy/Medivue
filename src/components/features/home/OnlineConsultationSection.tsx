import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

export function OnlineConsultationSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-primary py-20 text-brand-white sm:py-24">
      <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            tone="dark"
            subtitle="Online Consultation"
            title="Healthcare Guidance, Wherever You Are"
            description="Learn about Medivue’s online consultation service and explore possible next steps for your healthcare needs."
          />
          <Button href="/online-consultation" variant="secondary" className="mt-8">
            Book an Online Consultation
          </Button>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] mv-slant-edge">
          <Image src={siteImages.onlineConsultation.src} alt={siteImages.onlineConsultation.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-center" />
        </div>
      </Container>
    </section>
  );
}
