import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging } from "@/data/brand";
import { siteImages } from "@/data/images";

export function AboutSection() {
  return (
    <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Image src={siteImages.about.src} alt={siteImages.about.alt} width={900} height={600} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover object-[center_35%] sm:aspect-[3/2]" />
          <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue patients or staff.</p>
        </div>
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="About Medivue"
            title={brandMessaging.positioning}
            description={brandMessaging.introduction}
          />
          <p className="mt-4 max-w-xl text-base text-brand-muted">
            {brandMessaging.promise}
          </p>
          <Button href="/about" variant="outline" className="mt-7">
            Learn More About Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
