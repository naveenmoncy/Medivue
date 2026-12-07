import { services } from "@/data/services";
import { ServiceCard } from "@/components/features/services/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-brand-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="More Ways We Care"
          title="Explore Our Healthcare Services"
          description="Discover healthcare and wellness services designed to support different needs and stages of life."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} headingLevel="h3" />
          ))}
        </div>
      </Container>
    </section>
  );
}
