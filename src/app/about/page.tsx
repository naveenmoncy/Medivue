import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, House, MapPin, MonitorSmartphone, Phone, ShieldCheck, type LucideIcon } from "lucide-react";
import { aboutContent } from "@/data/about";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { programmeGroups } from "@/data/brand";
import { siteImages } from "@/data/images";
import { clinicCities } from "@/data/clinics";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "About Medivue | Your Partner in Recovery",
  description: aboutContent.introduction,
};

const positioningLines = aboutContent.positioning
  .split(".")
  .map((line) => line.trim())
  .filter(Boolean);

const careSettings: { title: string; text: string; href: string; Icon: LucideIcon }[] = [
  { title: "Clinic-based care", text: `Visit a Medivue Physiotherapy clinic in ${clinicCities.join(", ")}.`, href: "/clinics", Icon: Building2 },
  { title: "Home-based care", text: "Selected services at home, where available.", href: "/clinics#homecare-availability", Icon: House },
  { title: "Online consultation", text: "Remote guidance, where it is suitable.", href: "/online-consultation", Icon: MonitorSmartphone },
];

const facts: { label: string; value: string; href?: string; Icon: LucideIcon }[] = [
  { label: "Company", value: siteConfig.company, Icon: Building2 },
  { label: "Clinics", value: clinicCities.join(" · "), href: "/clinics", Icon: MapPin },
  { label: "Phone", value: siteConfig.phone, href: siteConfig.phoneHref, Icon: Phone },
  { label: "Managed by", value: siteConfig.managedBy, Icon: ShieldCheck },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Medivue"
        title={aboutContent.tagline}
        description={aboutContent.introduction}
        image={{ src: siteImages.brandResistanceRehab.src, alt: siteImages.brandResistanceRehab.alt, caption: "Illustrative brand visual", objectPosition: "center" }}
      >
        <p className="font-heading text-xl font-bold text-brand-primary">{aboutContent.secondaryTagline}</p>
      </PageHero>

      <Section tone="white">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div {...reveal("left")} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden mv-slant-edge">
              <Image
                src={siteImages.brandSportsRehab.src}
                alt={siteImages.brandSportsRehab.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <span aria-hidden="true" className="mv-stroke -top-3 left-[6%] h-24" />
            <div className="absolute -bottom-6 right-4 max-w-[16rem] rounded-2xl bg-brand-primary p-5 text-brand-white shadow-xl sm:right-8">
              <p className="mv-eyebrow text-[0.68rem] text-brand-secondary">Our promise</p>
              <p className="mt-2 font-heading text-base font-semibold leading-snug">{aboutContent.promise}</p>
            </div>
            <p className="mt-10 text-xs text-brand-muted">Illustrative brand visual; not identified Medivue staff or patients.</p>
          </div>
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Our philosophy"
              title="We go beyond treatment."
              description="Patient-centred care and personalised, multidisciplinary rehabilitation are at the heart of everything Medivue does."
            />
            <ul className="mt-8 space-y-3">
              {positioningLines.map((line) => (
                <li key={line} className="flex items-center gap-4 font-heading text-xl font-bold uppercase tracking-[0.06em] text-brand-primary sm:text-2xl">
                  <span aria-hidden="true" className="h-1 w-8 shrink-0 rounded-full bg-brand-secondary" />
                  {line}.
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l-4 border-brand-secondary pl-5 font-heading text-xl font-semibold italic leading-snug text-brand-primary">
              {aboutContent.tagline}
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container>
          <SectionHeading
            level="h2"
            subtitle="The Medivue Approach"
            title="Care shaped around the person"
            description="Personalised care and rehabilitation grounded in four principles."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {aboutContent.approach.map((item, index) => (
              <li key={item.title} {...reveal("up", index)} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t-2 border-brand-primary/15 pt-6">
                <span className="font-heading text-3xl font-bold text-brand-primary">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-heading text-lg font-bold uppercase tracking-[0.08em] text-brand-primary">{item.title}</h3>
                  <p className="mt-2 text-base leading-7 text-brand-text">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <section className="mv-gradient-cta relative isolate overflow-hidden py-16 text-brand-white sm:py-20">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span aria-hidden="true" className="mv-rule mb-5 bg-brand-white" />
            <h2 className="text-4xl font-bold uppercase tracking-[0.06em] sm:text-5xl">{aboutContent.secondaryTagline}</h2>
            <p className="mt-5 max-w-xl text-lg italic text-brand-white/90">{programmeGroups.closingLine}</p>
            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-white underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white"
            >
              Our services <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[programmeGroups.womensHealth, programmeGroups.rehabilitation].map((group) => (
              <li key={group.title} className="rounded-3xl bg-brand-white/10 p-6 ring-1 ring-white/20">
                <p className="mv-eyebrow text-[0.68rem] text-brand-white/80">{group.title}</p>
                <p className="mt-3 font-heading text-xl font-bold leading-snug">{group.strapline}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section tone="white">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Medivue at a glance"
              title="One group, three clinics"
              description="Medivue Physiotherapy clinics share one approach and one team behind them. Contact the clinic nearest you to confirm the services available."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {facts.map(({ label, value, href, Icon }, index) => (
                <li key={label} {...reveal("up", index)} className="flex items-start gap-4 rounded-2xl bg-brand-white p-5 ring-1 ring-brand-border">
                  <IconTile Icon={Icon} size="sm" />
                  <div className="min-w-0">
                    <p className="mv-eyebrow text-[0.62rem] text-brand-muted">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block font-heading text-base font-bold text-brand-primary hover:text-brand-primary-deep">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-semibold leading-6 text-brand-text">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mv-eyebrow text-brand-primary">Ways to receive care</h3>
            <ul className="mt-5 divide-y divide-brand-border border-y border-brand-border">
              {careSettings.map(({ title, text, href, Icon }) => (
                <li key={title}>
                  <Link href={href} className="group flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary">
                    <IconTile Icon={Icon} tone="white" size="sm" />
                    <span className="flex-1">
                      <span className="block font-heading text-base font-bold text-brand-primary">{title}</span>
                      <span className="mt-0.5 block text-sm text-brand-muted">{text}</span>
                    </span>
                    <ArrowRight aria-hidden="true" size={18} className="text-brand-secondary transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Begin your recovery with Medivue"
        description="Explore our services or speak to the Medivue team to find the right next step for you or someone you care for."
      />
    </>
  );
}
