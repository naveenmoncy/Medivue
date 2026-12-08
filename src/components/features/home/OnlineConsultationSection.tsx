import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function OnlineConsultationSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft py-20 sm:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Online Consultation"
            title="Healthcare Guidance, Wherever You Are"
            description="Start with a conversation from home. Our team listens, advises and plans the right next step with you."
          />
          <Button href="/online-consultation" className="mt-8">
            Book an Online Consultation
          </Button>
        </div>
        <div {...reveal("right")} className="relative aspect-[3/2] overflow-hidden mv-slant-edge">
          <Image src={siteImages.onlineConsultation.src} alt={siteImages.onlineConsultation.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-center" />
        </div>
      </Container>
    </section>
  );
}
