import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { ArrowRight, Building2, HeartPulse, House, Layers, MonitorSmartphone, ShieldCheck, type LucideIcon } from "lucide-react";
import { aboutContent } from "@/data/about";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { MarkedText } from "@/components/ui/MarkedText";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, schemaGraph } from "@/lib/seo/schema";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { siteConfig } from "@/config/site";
import { programmeGroups, servicePillars } from "@/data/brand";
import { siteImages } from "@/data/images";
import { clinicReference, clinicVisitText, hasMultipleClinics } from "@/data/clinics";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "About Medivue International",
  description:
    "Medivue International, the healthcare brand of Medivue International Rehab Centre Pvt. Ltd., runs Medivue Physiotherapy clinics in Kerala with a personalised, multidisciplinary approach.",
  path: "/about",
});

const positioningLines = aboutContent.positioning
  .split(".")
  .map((line) => line.trim())
  .filter(Boolean);

const careSettings: { title: string; text: string; href: string; Icon: LucideIcon }[] = [
  { title: "Clinic-based care", text: clinicVisitText, href: "/clinics", Icon: Building2 },
  { title: "Home-based care", text: "Selected services at home, where available.", href: "/clinics#homecare-availability", Icon: House },
  { title: "Online consultation", text: "Remote guidance, where it is suitable.", href: "/online-consultation", Icon: MonitorSmartphone },
];

const facts: { label: string; value: string; href?: string; Icon: LucideIcon }[] = [
  { label: "Company", value: siteConfig.company, Icon: ShieldCheck },
  { label: "Programmes", value: `${servicePillars.length} programme areas`, href: "/services", Icon: Layers },
  { label: "Ways to receive care", value: "Clinic · Home · Online", href: "/services", Icon: HeartPulse },
  { label: "Clinics", value: siteConfig.clinicBrand, href: "/clinics", Icon: Building2 },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={schemaGraph(breadcrumbSchema([{ name: "About", path: "/about" }]))} />
      <PageHero
        eyebrow="About Medivue"
        title={aboutContent.tagline}
        description={aboutContent.introduction}
        image={{ ...siteImages.guidedMobilityStretch, caption: "Illustrative visuals; not identified Medivue staff or patients." }}
        secondaryImage={{ ...siteImages.about, objectPosition: "center 35%" }}
      >
        <p className="font-heading text-xl font-bold text-brand-primary">{aboutContent.secondaryTagline}</p>
      </PageHero>

      <Section tone="white">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div {...reveal("left")}>
            <SlantedMedia
              image={siteImages.homepageHero}
              caption="Illustrative stock photo; not identified Medivue staff or patients."
            >
              <div className="mv-panel p-5 pl-7 sm:max-w-md sm:p-6 sm:pl-8">
                <p className="mv-eyebrow text-[0.68rem] text-brand-secondary">Our promise</p>
                <p className="mt-2 font-heading text-base font-semibold leading-snug">{aboutContent.promise}</p>
              </div>
            </SlantedMedia>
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
                  <span aria-hidden="true" className="h-1.5 w-8 shrink-0 -skew-x-12 bg-linear-to-r from-brand-bridge to-brand-secondary" />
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
          <ol className="mt-14 grid gap-5 md:grid-cols-2">
            {aboutContent.approach.map((item, index) => (
              <li key={item.title} {...reveal("up", index)} className="mv-card mv-card-hover grid grid-cols-[2.75rem_1fr] gap-3 p-6 pt-8 sm:grid-cols-[3.5rem_1fr] sm:gap-4 sm:p-8">
                <span aria-hidden="true" className="mv-num text-4xl leading-none">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  {/* Slightly smaller below lg so long words such as "Multidisciplinary" fit narrow cards. */}
                  <h3 className="font-heading text-[1.05rem] font-bold uppercase tracking-[0.06em] text-brand-primary lg:text-lg lg:tracking-[0.08em]">{item.title}</h3>
                  <p className="mt-2 text-base leading-7 text-brand-text">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <section className="mv-band mv-band-pull">
        <div className="mv-band-diagonal mv-gradient-cta relative isolate overflow-hidden pb-20 pt-28 text-brand-white lg:pt-36">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span aria-hidden="true" className="mv-rule mb-5 bg-brand-white" />
            <h2 className="text-4xl font-bold uppercase leading-[1.1] tracking-[0.06em] sm:text-5xl">
              <MarkedText text={aboutContent.secondaryTagline} light />
            </h2>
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
              <li key={group.title} className="relative overflow-hidden rounded-md border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm">
                <span aria-hidden="true" className="absolute left-5 top-0 h-1 w-12 -skew-x-12 bg-brand-secondary" />
                <p className="mv-eyebrow text-[0.68rem] text-brand-white/80">{group.title}</p>
                <p className="mt-3 font-heading text-xl font-bold leading-snug">{group.strapline}</p>
              </li>
            ))}
          </ul>
        </Container>
        </div>
      </section>

      <Section tone="white" watermark>
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              level="h2"
              align="left"
              subtitle="Medivue at a glance"
              title="One group, one approach"
              description={`${hasMultipleClinics ? "Medivue Physiotherapy clinics share" : "Medivue International shares"} one approach and one team behind every programme. Contact ${clinicReference} to confirm the services available.`}
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {facts.map(({ label, value, href, Icon }, index) => (
                <li key={label} {...reveal("up", index)} className="mv-card mv-card-hover flex items-start gap-4 p-5 pt-7">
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
                      <span className="block font-heading text-base font-bold text-brand-primary transition-colors group-hover:text-brand-bridge">{title}</span>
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
