import { siteConfig } from "@/config/site";

export interface Clinic {
  id: string;
  slug: string;
  name: string;
  city: string;
  area?: string;
  address?: string;
  description?: string;
  availableServices: string[];
  phone?: string;
  email?: string;
  openingHours?: string;
  mapUrl?: string;
  image?: string;
}

// Only company-confirmed location and contact details are included here.
export const clinics: Clinic[] = [{
  id: "pallikkal",
  slug: "pallikkal",
  name: "Medivue Physiotherapy – Pallikkal",
  city: "Pallikkal, Kerala",
  description: "At Medivue, we go beyond treatment. Our personalised, multidisciplinary approach to physiotherapy and rehabilitation helps individuals regain their independence, rebuild their confidence and return to everyday life.",
  availableServices: [],
  phone: siteConfig.phone,
}];

export function getClinicBySlug(slug: string) {
  return clinics.find((clinic) => clinic.slug === slug);
}

