import { siteConfig } from "@/config/site";

export interface Clinic {
  id: string;
  slug: string;
  name: string;
  /** Town and state or region, e.g. "Pallikkal, Kerala". */
  city: string;
  /** Country name as shown to visitors; the network is international, so every clinic states it. */
  country: string;
  area?: string;
  address?: string;
  description?: string;
  availableServices: string[];
  /** In international format with the country code, e.g. "+91 77365 00313". */
  phone?: string;
  email?: string;
  openingHours?: string;
  mapUrl?: string;
  image?: string;
}

const clinicDescription =
  "A Medivue Physiotherapy clinic of Medivue International Rehab Centre, offering personalised, multidisciplinary physiotherapy, rehabilitation, women’s health and fitness programmes.";

// Only company-confirmed clinics are listed here. Add a clinic only once the company confirms it;
// the site's wording adapts to the number of clinics on its own.
// A clinic's location and phone are shown only on its own page and on the Contact page.
// Street addresses, opening hours and map links are added as the company confirms them.
export const clinics: Clinic[] = [
  {
    id: "pallikkal",
    slug: "pallikkal",
    name: "Medivue Physiotherapy – Pallikkal",
    city: "Pallikkal, Kerala",
    country: "India",
    description: clinicDescription,
    availableServices: [],
    phone: siteConfig.phone,
  },
];

/** Switches site copy between singular and plural wording as clinics are added. */
export const hasMultipleClinics = clinics.length > 1;

/** One-line invitation to visit, without naming a location. */
export const clinicVisitText = hasMultipleClinics
  ? "Visit a Medivue Physiotherapy clinic for care in person."
  : "Visit the Medivue Physiotherapy clinic for care in person.";

/** How copy refers to where to call: "the clinic", or "the clinic nearest you" once there are several. */
export const clinicReference = hasMultipleClinics ? "the clinic nearest you" : "the clinic";

/** Full location line for the Contact and clinic pages: "Pallikkal, Kerala, India". */
export function clinicLocation(clinic: Clinic) {
  return [clinic.area, clinic.city, clinic.country].filter(Boolean).join(", ");
}

/** "+91 77365 00313" → "tel:+917736500313". Works for any number written with its country code. */
export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function getClinicBySlug(slug: string) {
  return clinics.find((clinic) => clinic.slug === slug);
}
