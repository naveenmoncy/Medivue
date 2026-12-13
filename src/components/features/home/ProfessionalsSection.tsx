import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function ProfessionalsSection() {
  return (
    <section className="mv-tint relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Our Professionals"
            title="Care Led by Healthcare Professionals"
            description="Physiotherapists, therapists, dietitians and nurses working as one team around your goals."
          />
          <Button href="/professionals" variant="outline" className="mt-8">
            Meet Our Professionals
          </Button>
        </div>
        <div {...reveal("right")}>
          <SlantedMedia
            image={siteImages.professionalNeckAssessment}
            secondary={siteImages.brandScrubsRehab}
            aspect="aspect-[5/4]"
            caption="Illustrative photos; pictured people are not identified as Medivue professionals."
          />
        </div>
      </Container>
    </section>
  );
}
