import { ArrowRight, Building2, House, MapPin, MonitorSmartphone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceAreaLabel, serviceAreas } from "@/data/locations";
import { reveal } from "@/lib/motion";

const reach: { label: string; text: string; Icon: LucideIcon }[] = [
  { label: "Clinic visits", text: "At Medivue Physiotherapy clinics; see Our Clinics for each one.", Icon: Building2 },
  { label: "Home visits", text: "Selected services, confirmed by the team for your area.", Icon: House },
  { label: "Online consultations", text: "First conversations and follow-ups, where suitable.", Icon: MonitorSmartphone },
];

// The places Medivue serves, each with its own page. No place is presented as a base.
export function ServiceAreasSection() {
  return (
    <section id="areas-we-serve" aria-labelledby="areas-we-serve-title" className="relative isolate overflow-hidden bg-brand-soft py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            level="h2"
            align="left"
            subtitle="Areas we serve"
            title="Physiotherapy near you"
            description="Medivue International serves places across Thiruvananthapuram and Kollam districts with physiotherapy and rehabilitation: at Medivue Physiotherapy clinics, and at home for selected services or online where available."
          />
          <ul className="mt-8 space-y-4">
            {reach.map(({ label, text, Icon }) => (
              <li key={label} className="flex items-start gap-4">
                <IconTile Icon={Icon} size="sm" tone="primary" />
                <div>
                  <p className="font-heading text-base font-bold text-brand-primary">{label}</p>
                  <p className="text-sm leading-6 text-brand-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button href="/locations" variant="outline" className="mt-8">
            All Areas We Serve
          </Button>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2" aria-label="Places we serve">
          {serviceAreas.map((area, index) => {
            return (
              <li key={area.slug} {...reveal("up", Math.min(index % 4, 3))}>
                <Link
                  href={`/locations/${area.slug}`}
                  className="mv-card mv-card-hover group flex h-full items-center gap-4 p-4 pt-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <IconTile Icon={MapPin} size="sm" tone="soft" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-base font-bold leading-snug text-brand-primary transition-colors group-hover:text-brand-bridge">
                      {serviceAreaLabel(area)}
                    </span>
                    <span className="block text-xs text-brand-muted">{`${area.district} district`}</span>
                  </span>
                  {/* Decorative; hidden below 360px so long names such as "Thiruvananthapuram (Trivandrum)"
                      fit the card (the whole card is the link). */}
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-brand-secondary transition-transform group-hover:translate-x-1 motion-reduce:transform-none max-[22.5rem]:hidden" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
