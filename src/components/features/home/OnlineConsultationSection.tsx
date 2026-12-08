import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function OnlineConsultationSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft py-20 sm:py-24 lg:py-28">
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
        <div {...reveal("right")}>
          <SlantedMedia image={siteImages.onlineVideoConsultation} caption="Illustrative stock photo." />
        </div>
      </Container>
    </section>
  );
}
