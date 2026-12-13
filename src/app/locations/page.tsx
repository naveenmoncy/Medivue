import type { Metadata } from "next";
import { ArrowRight, Building2, House, MapPin, MonitorSmartphone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";
import { serviceAreaLabel, serviceAreaSentence, serviceAreas } from "@/data/locations";
import { locationFaqs } from "@/data/faqs";
import { FaqList } from "@/components/ui/FaqList";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqSchema, schemaGraph } from "@/lib/seo/schema";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "Areas We Serve in Thiruvananthapuram and Kollam",
  description: `Medivue International serves people from ${serviceAreaSentence}: clinic visits, with home visits for selected services and online consultations where available.`,
  path: "/locations",
});

const reach: { label: string; text: string; Icon: LucideIcon }[] = [
  { label: "Clinic visits", text: "At Medivue Physiotherapy clinics; Our Clinics lists each one.", Icon: Building2 },
  { label: "Home visits", text: "Selected services at home; the team confirms coverage for each area.", Icon: House },
  { label: "Online consultations", text: "First conversations, exercise reviews and follow-ups, where suitable.", Icon: MonitorSmartphone },
];

const districts = ["Thiruvananthapuram", "Kollam"] as const;

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={schemaGraph(faqSchema(locationFaqs), breadcrumbSchema([{ name: "Areas We Serve", path: "/locations" }]))} />
      <PageHero
        eyebrow="Areas we serve"
        crumb="Areas We Serve"
        title="Physiotherapy near you"
        description={`Medivue International serves people from ${serviceAreaSentence}. Choose your place to see how care can reach you.`}
        image={{ ...siteImages.legRehabilitation, caption: "Illustrative stock photo." }}
      >
        <ul className="grid gap-3 sm:grid-cols-3" aria-label="Ways to receive care">
          {reach.map(({ label, text, Icon }) => (
            <li key={label} className="flex items-start gap-3">
              <IconTile Icon={Icon} size="sm" tone="primary" />
              <div>
                <p className="font-heading text-sm font-bold text-brand-primary">{label}</p>
                <p className="text-xs leading-5 text-brand-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageHero>

      {districts.map((district, districtIndex) => {
        const areas = serviceAreas.filter((area) => area.district === district);
        return (
          <Section key={district} tone={districtIndex % 2 === 0 ? "white" : "soft"} watermark={districtIndex % 2 === 1} aria-labelledby={`district-${districtIndex}-title`}>
            <Container>
              <div id={`district-${districtIndex}-title`}>
                <SectionHeading level="h2" align="left" subtitle={`${district} district`} title={`Places we serve in ${district} district`} />
              </div>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {areas.map((area, index) => {
                  return (
                    <li key={area.slug} {...reveal("up", index % 3)}>
                      <article className="mv-card mv-card-hover group relative flex h-full flex-col p-6 pt-8">
                        <IconTile Icon={MapPin} tone="soft" />
                        <p className="mt-5 font-heading text-[0.68rem] font-semibold uppercase leading-5 tracking-[0.14em] text-brand-primary">
                          {area.relation === "city" ? "City" : area.relation === "town" ? "Town" : "Village"}
                        </p>
                        <h3 className="mt-1 text-xl font-bold text-brand-primary">
                          <Link
                            href={`/locations/${area.slug}`}
                            className="after:absolute after:inset-0 focus-visible:outline-none group-has-[a:focus-visible]:outline-2"
                          >
                            {area.headline}
                          </Link>
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{area.summary}</p>
                        <p className="mt-4 text-xs text-brand-muted">Nearby: {area.nearbyAreas.slice(0, 4).join(", ")}</p>
                        <span className="mt-4 inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors group-hover:text-brand-bridge">
                          {serviceAreaLabel(area)} <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                        </span>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </Section>
        );
      })}

      <Section tone="white">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading level="h2" align="left" subtitle="Questions" title="Where we are and where we go" />
            <Button href="/contact" variant="outline" className="mt-8">
              Contact Medivue
            </Button>
          </div>
          <FaqList items={locationFaqs} />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Not sure which applies to you?"
        title="Call and ask"
        description="Tell the team where you live and what you need. They confirm whether a clinic visit, a home visit or an online consultation suits you best."
      />
    </>
  );
}
