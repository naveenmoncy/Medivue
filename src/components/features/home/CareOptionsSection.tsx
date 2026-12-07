import { Building2, House } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";

const careOptions = [
  {
    title: "Homecare",
    description:
      "Selected healthcare services may be available in the comfort of your home. Availability can vary by service.",
    href: "/services",
    linkLabel: "Explore Homecare",
    Icon: House,
    image: siteImages.homeNursing,
  },
  {
    title: "Clinic-Based Care",
    description:
      "Explore selected services offered through Medivue clinics. Service availability may vary by location.",
    href: "/clinics",
    linkLabel: "Find Our Clinics",
    Icon: Building2,
    image: siteImages.clinic,
  },
];

export function CareOptionsSection() {
  return (
    <section className="bg-brand-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Care Options"
          title="Care That Fits Your Lifestyle"
          description="Explore the care setting that may work for you. Services and availability can vary."
        />
        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-2">
          {careOptions.map(({ title, description, href, linkLabel, Icon, image }) => (
            <article key={title} className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl text-brand-white">
              <Image src={image.src} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-primary via-brand-primary/80 to-brand-primary/10" />
              <div className="p-7 sm:p-9">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-secondary text-brand-text">
                  <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-2xl font-bold">{title}</h3>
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
