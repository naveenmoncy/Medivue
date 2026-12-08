import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { brandMessaging } from "@/data/brand";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function AboutSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10 opacity-70" />
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div {...reveal("left")}>
          <SlantedMedia
            image={{ ...siteImages.about, objectPosition: "center 35%" }}
            secondary={siteImages.tableExerciseGuidance}
            aspect="aspect-[5/4]"
            caption="Illustrative photos; pictured people are not identified as Medivue patients or staff."
          >
            <div className="mv-panel p-5 pl-7 sm:max-w-md sm:p-6 sm:pl-8">
              <p className="mv-eyebrow text-[0.66rem] text-brand-secondary">Our promise</p>
              <p className="mt-2 font-heading text-[0.95rem] font-semibold leading-snug">{brandMessaging.promise}</p>
            </div>
          </SlantedMedia>
        </div>
        <div className="lg:pt-4">
          <SectionHeading
            level="h2"
            align="left"
            subtitle="About Medivue"
            title="We go beyond treatment."
            description={brandMessaging.introduction}
          />
          <p className="mt-7 border-l-4 border-brand-secondary pl-5 font-heading text-xl font-semibold leading-snug text-brand-primary">
            {brandMessaging.tagline}
          </p>
          <Button href="/about" variant="outline" className="mt-8">
            Learn More About Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
