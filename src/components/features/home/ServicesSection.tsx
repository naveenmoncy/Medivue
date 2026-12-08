import { services } from "@/data/services";
import { ServiceCard } from "@/components/features/services/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reveal } from "@/lib/motion";

export function ServicesSection() {
  return (
    <section id="services" className="bg-brand-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="More Ways We Care"
          title="Care for every need and every stage of life"
          description="Six specialist services, one coordinated team: from physiotherapy and rehabilitation to nutrition, nursing and elder care."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service, index) => (
            <div key={service.slug} className="h-full" {...reveal("up", index % 3)}>
              <ServiceCard service={service} headingLevel="h3" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
