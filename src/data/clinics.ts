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

const clinicDescription =
  "A Medivue Physiotherapy clinic of Medivue International Rehab Centre, offering personalised, multidisciplinary physiotherapy, rehabilitation, women’s health and fitness programmes.";

// Street addresses, opening hours and map links are added as the company confirms them.
export const clinics: Clinic[] = [
  {
    id: "trivandrum",
    slug: "trivandrum",
    name: "Medivue Physiotherapy – Trivandrum",
    city: "Trivandrum, Kerala",
    description: clinicDescription,
    availableServices: [],
    phone: siteConfig.phone,
  },
  {
    id: "varkala",
    slug: "varkala",
    name: "Medivue Physiotherapy – Varkala",
    city: "Varkala, Kerala",
    description: clinicDescription,
    availableServices: [],
    phone: siteConfig.phone,
  },
  {
    id: "pallikkal",
    slug: "pallikkal",
    name: "Medivue Physiotherapy – Pallikkal",
    city: "Pallikkal, Kerala",
    description: clinicDescription,
    availableServices: [],
    phone: siteConfig.phone,
  },
];

/** Town names only, e.g. "Trivandrum", for lines such as "Clinics in Trivandrum · Varkala · Pallikkal". */
export const clinicCities = clinics.map((clinic) => clinic.city.split(",")[0].trim());

export function getClinicBySlug(slug: string) {
  return clinics.find((clinic) => clinic.slug === slug);
}
