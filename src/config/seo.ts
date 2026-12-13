import { siteConfig } from "@/config/site";

/**
 * Search and sharing settings for the whole website, in one place: the public address, page-title
 * pattern, default description, the organisation as structured data describes it, and the search
 * console tokens. Business facts here must match the Contact page and src/data/clinics.ts (name,
 * phone, region). Add a fact only once the company has confirmed it.
 */

/** Production address. The live domain redirects medivue.life and http:// to this origin. */
const PRODUCTION_SITE_URL = "https://www.medivue.life";

/**
 * Public origin used for canonical URLs, Open Graph URLs and images, the sitemap and structured data.
 * MEDIVUE_SITE_URL overrides it (e.g. for a preview deployment). NEXT_PUBLIC_SITE_URL is accepted as
 * well because the company's existing hosting may already set it. Both are read on the server only.
 */
function readSiteUrl(env: Record<string, string | undefined> = process.env): string {
  for (const name of ["MEDIVUE_SITE_URL", "NEXT_PUBLIC_SITE_URL"] as const) {
    const raw = env[name]?.trim();
    if (!raw) continue;
    try {
      const url = new URL(raw);
      if (url.protocol === "https:" || url.protocol === "http:") return url.origin;
    } catch {
      // Fall through to the next setting.
    }
    console.error(`[seo] ${name} is not a valid http(s) URL; it is ignored.`);
  }
  return PRODUCTION_SITE_URL;
}

export const siteUrl = readSiteUrl();

/** Absolute URL for a site path, e.g. absoluteUrl("/clinics") → "https://www.medivue.life/clinics". */
export function absoluteUrl(path: string) {
  return `${siteUrl}${path === "/" ? "" : path}`;
}

export const seoDefaults = {
  /** The global website brand. */
  siteName: siteConfig.name,
  titleTemplate: `%s | ${siteConfig.name}`,
  defaultTitle: `${siteConfig.name}: Physiotherapy & Rehabilitation in Kerala`,
  description:
    "Physiotherapy, rehabilitation and healthcare services in Kerala from Medivue International: Medivue Physiotherapy clinics, with home and online care where available.",
  /** The shared social card (src/app/opengraph-image.tsx), used by every page without its own image. */
  socialImage: {
    path: "/opengraph-image",
    twitterPath: "/twitter-image",
    width: 1200,
    height: 630,
    alt: "Medivue International: physiotherapy, rehabilitation and healthcare services in Kerala",
  },
  locale: "en_IN",
  keywords: [
    "Medivue International",
    "Medivue Physiotherapy",
    "physiotherapy Kerala",
    "rehabilitation centre Kerala",
    "physiotherapy Pallickal",
    "home physiotherapy Thiruvananthapuram",
    "home physiotherapy Kollam",
    "women's health physiotherapy Kerala",
    "neurological rehabilitation Kerala",
    "online physiotherapy consultation",
  ],
} as const;

/**
 * The organisation as search engines and AI assistants should understand it. Medivue runs several
 * clinics, so the organisation carries no single street address: each clinic's address, map link and
 * opening hours belong to that clinic in src/data/clinics.ts and its own structured data.
 */
export const businessProfile = {
  name: siteConfig.name,
  legalName: siteConfig.company,
  /** Names people may search for. "Medivue International Rehab Centre" is how the live site was known. */
  alternateNames: ["Medivue", "Medivue International Rehab Centre", siteConfig.clinicBrand],
  description:
    "Medivue International is the healthcare and rehabilitation brand of Medivue International Rehab Centre Pvt. Ltd. Its Medivue Physiotherapy clinics in Kerala offer personalised, multidisciplinary physiotherapy, rehabilitation, women’s health and fitness programmes, with home visits for selected services and online consultations.",
  telephone: siteConfig.phone,
  email: siteConfig.contact.email,
  address: {
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  /** Confirmed in the company's own site copy (old and current). */
  languages: ["Malayalam", "English"],
  /** Verified profiles elsewhere. Add Google Business Profile, Facebook or LinkedIn once confirmed. */
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.linkedin].filter(
    (url): url is string => Boolean(url),
  ),
  logo: { path: "/images/medivue-logo.png", width: 1400, height: 983 },
} as const;

/** The state and districts Medivue works across; the places are listed in src/data/locations.ts. */
export const businessRegion = {
  state: "Kerala",
  districts: ["Thiruvananthapuram", "Kollam"],
  country: "India",
} as const;

/** Search console ownership tokens come from the environment so they never need a code change. */
export const siteVerification = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || undefined,
} as const;
