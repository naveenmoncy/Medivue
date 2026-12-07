import { servicePillars } from "@/data/brand";
import { services } from "@/data/services";

export const consultationAreaGroups = [
  {
    label: "Brochure service pillars",
    areas: servicePillars.map((pillar) => ({
      id: `pillar-${pillar.slug}`,
      name: pillar.title,
      description: pillar.description,
    })),
  },
  {
    label: "Healthcare services",
    areas: services.map((service) => ({
      id: service.slug,
      name: service.name,
      description: service.description,
    })),
  },
] as const;

export const consultationSteps = [
  "Consultation area",
  "Date and time",
  "Your details",
  "Review request",
] as const;
