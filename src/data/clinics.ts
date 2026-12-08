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

// Only company-confirmed clinics are listed here. Add a clinic only once the company confirms it;
// the site's wording (headers, footers, FAQs, page copy) adapts to the number of clinics on its own.
// Street addresses, opening hours and map links are added as the company confirms them.
export const clinics: Clinic[] = [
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

/** Town names only, e.g. "Pallikkal" from "Pallikkal, Kerala". */
export const clinicCities = clinics.map((clinic) => clinic.city.split(",")[0].trim());

/** Switches site copy between singular and plural wording as clinics are added. */
export const hasMultipleClinics = clinics.length > 1;

/** "Pallikkal" today; "A and B" or "A, B and C" as clinics are added. */
export const clinicCityList = new Intl.ListFormat("en-GB", { type: "conjunction" }).format(clinicCities);

/** "Pallikkal" today; "A or B" or "A, B or C" as clinics are added. */
const clinicCityChoice = new Intl.ListFormat("en-GB", { type: "disjunction" }).format(clinicCities);

/** Short location line for the header, footer and call-to-action bands: "Clinic in Pallikkal" or "Clinics in A · B". */
export const clinicLocationLine = `${hasMultipleClinics ? "Clinics" : "Clinic"} in ${clinicCities.join(" · ")}`;

/** One-line invitation to visit: "Visit the Medivue Physiotherapy clinic in Pallikkal." */
export const clinicVisitText = hasMultipleClinics
  ? `Visit a Medivue Physiotherapy clinic in ${clinicCityChoice}.`
  : `Visit the Medivue Physiotherapy clinic in ${clinicCityList}.`;

/** How copy refers to where to call: "the clinic", or "the clinic nearest you" once there are several. */
export const clinicReference = hasMultipleClinics ? "the clinic nearest you" : "the clinic";

export function getClinicBySlug(slug: string) {
  return clinics.find((clinic) => clinic.slug === slug);
}
