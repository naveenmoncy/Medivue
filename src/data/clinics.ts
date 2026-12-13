import { siteConfig } from "@/config/site";
import type { FocusAreaId } from "@/data/brand";
import type { ConsultationMode } from "@/lib/professionals/types";

/** Only "confirmed" items are shown to visitors; the others are kept for the team's reference. */
export type VerificationStatus = "confirmed" | "planned" | "unconfirmed";

export interface ClinicProgramme {
  name: string;
  status: VerificationStatus;
}

export interface ClinicCareOption {
  mode: ConsultationMode;
  status: VerificationStatus;
  note?: string;
}

export interface Clinic {
  id: string;
  slug: string;
  /** Earlier page addresses (slugs) of this clinic. next.config.ts redirects each one to the current
      page, and professional records that still use one are matched to this clinic. */
  previousSlugs?: string[];
  /** Full verified clinic name, shown only on the Contact page and the clinic's own page. */
  name: string;
  /** Name shown everywhere else (homepage, clinic directory, professionals, booking), without a location.
      Give each clinic a distinct one once there are several, so visitors can tell them apart. */
  displayName: string;
  /** Town and state or region, e.g. "Pallickal, Kerala". */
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
  /** The clinic's main specialisation, shown on its directory card and page. */
  primaryFocus?: FocusAreaId;
  /** Other areas the clinic is known for; shown only once the company confirms them. */
  additionalFocus?: FocusAreaId[];
  /** One sentence for the directory card. No address or phone. */
  cardSummary?: string;
  /** Programmes in the primary focus area. Only "confirmed" ones are shown. */
  programmes?: ClinicProgramme[];
  /** Clinic visits, home visits, online consultation. Only "confirmed" ones are shown. */
  careOptions?: ClinicCareOption[];
  /** Company-confirmed facilities, such as accessibility features. Leave empty until confirmed. */
  features?: string[];
}

// Pending company approval: a neutral description that names the confirmed focus without
// listing programmes the clinic has not confirmed.
const pallickalDescription =
  "A Medivue Physiotherapy clinic of Medivue International, with a particular focus on women’s health and wellness.";

// Only company-confirmed clinics are listed here. Add a clinic only once the company confirms it;
// the site's wording adapts to the number of clinics on its own.
// A clinic's location and phone are shown only on its own page and on the Contact page.
// Street addresses, opening hours and map links are added as the company confirms them.
export const clinics: Clinic[] = [
  {
    id: "pallickal",
    slug: "pallickal",
    // "Pallikkal" was a misspelling, corrected on 13 December 2026.
    previousSlugs: ["pallikkal"],
    name: "Medivue Physiotherapy – Pallickal",
    displayName: "Medivue Physiotherapy",
    city: "Pallickal, Kerala",
    country: "India",
    description: pallickalDescription,
    availableServices: [],
    phone: siteConfig.phone,
    primaryFocus: "womens-health",
    cardSummary: "Specialised care focused on women’s health and wellbeing, alongside other services available at this clinic.",
  },
];

/** Only what the company has confirmed is shown to visitors. */
export function isConfirmed(item: { status: VerificationStatus }) {
  return item.status === "confirmed";
}

/** Switches site copy between singular and plural wording as clinics are added. */
// Medivue runs several clinics; only company-confirmed ones are listed here, so copy always uses the
// plural wording and never presents one clinic as the company's base.
export const hasMultipleClinics = true;

/** One-line invitation to visit, without naming a location. */
export const clinicVisitText = hasMultipleClinics
  ? "Visit a Medivue Physiotherapy clinic for care in person."
  : "Visit the Medivue Physiotherapy clinic for care in person.";

/** How copy refers to where to call: "the clinic", or "the clinic nearest you" once there are several. */
export const clinicReference = hasMultipleClinics ? "the clinic nearest you" : "the clinic";

/** Full location line for the Contact and clinic pages: "Pallickal, Kerala, India". */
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
