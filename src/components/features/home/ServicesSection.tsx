import { services } from "@/data/services";
import { ServiceCard } from "@/components/features/services/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-brand-soft py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          level="h2"
          subtitle="Our Services"
          title="Explore Our Healthcare Services"
          description="Discover healthcare and wellness services designed to support different needs and stages of life."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} headingLevel="h3" />
          ))}
        </div>
      </Container>
    </section>
  );
}
