import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging } from "@/data/brand";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

export function AboutSection() {
  return (
    <section className="bg-brand-white py-20 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div {...reveal("left")} className="relative">
          <div className="relative aspect-[5/4] overflow-hidden mv-slant-edge">
            <Image
              src={siteImages.about.src}
              alt={siteImages.about.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_35%]"
            />
          </div>
          <div className="absolute -bottom-6 right-4 max-w-[15rem] rounded-2xl bg-brand-primary p-5 text-brand-white shadow-xl sm:right-8">
            <p className="mv-eyebrow text-[0.68rem] text-brand-secondary">Our promise</p>
            <p className="mt-2 font-heading text-base font-semibold leading-snug">
              {brandMessaging.promise}
            </p>
          </div>
          <p className="mt-10 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue patients or staff.</p>
        </div>
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="About Medivue"
            title="We go beyond treatment."
            description={brandMessaging.introduction}
          />
          <p className="mt-6 border-l-4 border-brand-secondary pl-5 font-heading text-xl font-semibold leading-snug text-brand-primary">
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
