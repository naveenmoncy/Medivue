import { Building2, House } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clinicVisitText, hasMultipleClinics } from "@/data/clinics";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

const careOptions = [
  {
    title: "Homecare",
    description:
      "Selected services are available in the comfort of your home. Availability varies by service and area.",
    href: "/services",
    linkLabel: "Explore Homecare",
    Icon: House,
    image: siteImages.homeNursing,
  },
  {
    title: "Clinic-Based Care",
    description: clinicVisitText,
    href: "/clinics",
    linkLabel: hasMultipleClinics ? "Find Our Clinics" : "Visit Our Clinic",
    Icon: Building2,
    image: siteImages.clinic,
  },
];

export function CareOptionsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Care Options"
          title="Care That Fits Your Lifestyle"
          description="At a clinic, at home or online: choose the setting that suits you, and we will confirm what is available."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {careOptions.map(({ title, description, href, linkLabel, Icon, image }, index) => (
            <article
              key={title}
              {...reveal("up", index)}
              className="mv-cut group relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-md text-brand-white"
            >
              <Image src={image.src} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-brand-primary via-brand-primary/80 to-brand-bridge/10" />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-linear-to-r from-brand-bridge to-brand-secondary" />
              <div className="p-7 sm:p-9">
                <IconTile Icon={Icon} tone="secondary" />
                <h3 className="mt-5 text-2xl font-bold sm:text-[1.75rem]">{title}</h3>
                <p className="mt-2 max-w-md text-base leading-7 text-brand-white/85">{description}</p>
                <Button href={href} variant="light" className="mt-6">
                  {linkLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs text-brand-muted">Illustrative stock photos.</p>
      </Container>
    </section>
  );
}
