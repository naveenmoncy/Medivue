import { siteImages } from "@/data/images";
import type { ProfessionalProfile } from "@/types/professional";

/** Only verified, publicly approved profiles belong in this data source. */
export const professionals: ProfessionalProfile[] = [];

export function getPublishedProfessionals() {
  return professionals.filter((professional) => professional.publicationStatus === "published");
}

export function getPublishedProfessionalBySlug(slug: string) {
  return getPublishedProfessionals().find((professional) => professional.slug === slug);
}

/** Fictional content for local design review; callers must still check NODE_ENV. */
export function getDevelopmentProfessionalPreview(
  variant: "full" | "minimal" = "full",
): ProfessionalProfile | undefined {
  if (process.env.NODE_ENV !== "development") return undefined;

  if (variant === "minimal") {
    return {
      id: "demonstration-minimal-professional",
      slug: "demo-profile-minimal",
      fullName: "Riley Example",
      publicationStatus: "published",
    };
  }

  return {
    id: "demonstration-professional",
    slug: "demo-profile",
    fullName: "Alex Example",
    designation: "Demonstration Physiotherapist",
    professionalCategory: "Example profile · Physiotherapy",
    publicationStatus: "published",
    profileImage: {
      src: siteImages.about.src,
      alt: "Illustrative stock photo for the demonstration profile; not a Medivue professional",
    },
    qualifications: ["Example qualification"],
    specialisations: ["Movement support example", "Mobility example"],
    experienceYears: 5,
    biography:
      "This fictional profile is provided only to preview the directory design. It does not represent a real Medivue employee or verified professional information.",
    languages: ["English (example)", "Malayalam (example)"],
    services: ["Example physiotherapy service"],
    clinicLocations: [{ name: "Example clinic location" }],
    consultationModes: ["clinic", "home-visit", "online"],
  };
}

export function getProfessionalBySlug(
  slug: string,
  allowDevelopmentPreview = false,
  previewVariant: "full" | "minimal" = "full",
) {
  const publishedProfessional = getPublishedProfessionalBySlug(slug);
  if (publishedProfessional) return publishedProfessional;

  const preview = allowDevelopmentPreview
    ? getDevelopmentProfessionalPreview(previewVariant)
    : undefined;
  return preview?.slug === slug ? preview : undefined;
}
