import { Building2, House } from "lucide-react";
import { VisualPlaceholder } from "@/components/ui/VisualPlaceholder";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const careOptions = [
  {
    title: "Homecare",
    description:
      "Selected healthcare services may be available in the comfort of your home. Availability can vary by service.",
    label: "Home-based care options",
    href: "/services",
    linkLabel: "Explore Homecare",
    Icon: House,
    tone: "green" as const,
  },
  {
    title: "Clinic-Based Care",
    description:
      "Explore selected services offered through Medivue clinics. Service availability may vary by location.",
    label: "Clinic-based care options",
    href: "/clinics",
    linkLabel: "Find Our Clinics",
    Icon: Building2,
    tone: "blue" as const,
  },
];

export function CareOptionsSection() {
  return (
    <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Care Options"
          title="Care That Fits Your Lifestyle"
          description="Explore the care setting that may work for you. Services and availability can vary."
        />
        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2">
          {careOptions.map(({ title, description, label, href, linkLabel, Icon, tone }) => (
            <article key={title} className="flex h-full flex-col rounded-3xl border border-brand-border bg-brand-background p-4 sm:p-5">
              <VisualPlaceholder Icon={Icon} label={label} tone={tone} className="min-h-52" />
              <div className="flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3">
                <h3 className="text-xl font-semibold text-brand-text">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted sm:text-base">{description}</p>
                <Button href={href} variant="outline" className="mt-5 self-start">
                  {linkLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

