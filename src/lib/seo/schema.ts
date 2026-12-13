import { absoluteUrl, businessProfile, businessRegion, seoDefaults, siteUrl } from "@/config/seo";
import { serviceAreas, type ServiceArea } from "@/data/locations";
import { services, type HealthcareService } from "@/data/services";
import type { Clinic } from "@/data/clinics";

/**
 * schema.org builders. Every page renders what describes it through <JsonLd>; the root layout
 * renders the organisation and website once. Shared "@id"s let the pieces reference each other.
 *
 * Structured data states only what the visible pages state and the company has confirmed: no
 * ratings, reviews, opening hours, coordinates or prices, and no service listed for a clinic or a
 * channel (home visit, online) unless it is confirmed for it. Demonstration blogs and events never
 * get structured data.
 */

type Schema = Record<string, unknown>;

export interface QuestionAnswer {
  question: string;
  answer: string;
}

export const schemaIds = {
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
} as const;

export { absoluteUrl };

function postalAddress(clinic?: Clinic): Schema {
  return {
    "@type": "PostalAddress",
    ...(clinic?.address ? { streetAddress: clinic.address } : {}),
    ...(clinic ? { addressLocality: clinic.city.split(",")[0].trim() } : {}),
    addressRegion: businessProfile.address.addressRegion,
    addressCountry: businessProfile.address.addressCountry,
  };
}

export function clinicId(clinic: Clinic) {
  return `${absoluteUrl(`/clinics/${clinic.slug}`)}#clinic`;
}

function placeSchema(area: ServiceArea): Schema {
  return {
    "@type": area.relation === "city" ? "City" : "Place",
    name: area.name,
    ...(area.alternateName ? { alternateName: area.alternateName } : {}),
    containedInPlace: { "@type": "AdministrativeArea", name: `${area.district} district, ${businessRegion.state}, ${businessRegion.country}` },
  };
}

/** Every place the clinic serves, for "areaServed". */
export function areaServedSchema(): Schema[] {
  return [
    ...serviceAreas.map(placeSchema),
    ...businessRegion.districts.map((district) => ({
      "@type": "AdministrativeArea",
      name: `${district} district`,
      containedInPlace: { "@type": "State", name: businessRegion.state },
    })),
  ];
}

export function organizationSchema(): Schema {
  return {
    "@type": "MedicalOrganization",
    "@id": schemaIds.organization,
    name: businessProfile.name,
    legalName: businessProfile.legalName,
    alternateName: businessProfile.alternateNames,
    url: siteUrl,
    logo: { "@type": "ImageObject", url: absoluteUrl(businessProfile.logo.path), width: businessProfile.logo.width, height: businessProfile.logo.height },
    image: absoluteUrl("/opengraph-image"),
    description: businessProfile.description,
    telephone: businessProfile.telephone,
    ...(businessProfile.email ? { email: businessProfile.email } : {}),
    address: postalAddress(),
    areaServed: areaServedSchema(),
    knowsLanguage: businessProfile.languages,
    ...(businessProfile.sameAs.length ? { sameAs: businessProfile.sameAs } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: businessProfile.telephone,
      contactType: "appointments",
      availableLanguage: businessProfile.languages,
      areaServed: "IN",
    },
  };
}

export function websiteSchema(): Schema {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    url: siteUrl,
    name: seoDefaults.siteName,
    alternateName: ["Medivue", "Medivue International Rehab Centre"],
    description: seoDefaults.description,
    inLanguage: "en-IN",
    publisher: { "@id": schemaIds.organization },
  };
}

/** One clinic as a local business: the entity "near me" searches resolve to. Rendered on its own page.
 *  Lists only the services confirmed for this clinic (clinic.availableServices, by service name). */
export function clinicSchema(clinic: Clinic): Schema {
  const confirmedServices = services.filter((service) => clinic.availableServices.includes(service.name));
  return {
    "@type": ["Physiotherapy", "MedicalClinic"],
    "@id": clinicId(clinic),
    name: clinic.name,
    description: clinic.description ?? businessProfile.description,
    url: absoluteUrl(`/clinics/${clinic.slug}`),
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl(businessProfile.logo.path),
    telephone: clinic.phone ?? businessProfile.telephone,
    ...(clinic.email ? { email: clinic.email } : {}),
    address: postalAddress(clinic),
    ...(clinic.mapUrl ? { hasMap: clinic.mapUrl } : {}),
    parentOrganization: { "@id": schemaIds.organization },
    medicalSpecialty: "Physiotherapy",
    ...(confirmedServices.length
      ? {
          availableService: confirmedServices.map((service) => ({
            "@type": "MedicalTherapy",
            name: service.name,
            description: service.description,
            url: absoluteUrl(service.href),
          })),
        }
      : {}),
    knowsLanguage: businessProfile.languages,
  };
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]): Schema {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: readonly QuestionAnswer[]): Schema {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** The service as Medivue offers it in Kerala. It names no channel (clinic, home or online), because
 *  which services are offered at home or online is confirmed case by case, not for every service. */
export function serviceSchema(service: HealthcareService): Schema {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(service.href)}#service`,
    name: `${service.name} in ${businessRegion.state}`,
    serviceType: service.name,
    description: service.description,
    url: absoluteUrl(service.href),
    provider: { "@id": schemaIds.organization },
    areaServed: { "@type": "State", name: businessRegion.state, containedInPlace: { "@type": "Country", name: businessRegion.country } },
  };
}

export function areaServiceSchema(area: ServiceArea): Schema {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(`/locations/${area.slug}`)}#service`,
    name: `Physiotherapy and rehabilitation in ${area.alternateName ? `${area.name} (${area.alternateName})` : area.name}`,
    serviceType: "Physiotherapy",
    description: area.summary,
    url: absoluteUrl(`/locations/${area.slug}`),
    provider: { "@id": schemaIds.organization },
    areaServed: placeSchema(area),
  };
}

/** Wraps several schema objects in one JSON-LD graph. */
export function schemaGraph(...items: Schema[]): Schema {
  return { "@context": "https://schema.org", "@graph": items };
}
