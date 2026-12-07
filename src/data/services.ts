import {
  Accessibility,
  Activity,
  Apple,
  HeartHandshake,
  House,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { serviceLinks } from "@/config/site";
import { servicePillars } from "@/data/brand";
import { serviceImages } from "@/data/images";

export interface HealthcareService {
  slug: string;
  name: string;
  href: string;
  description: string;
  overview: string;
  whoMayBenefit: string;
  careTopics: string[];
  Icon: LucideIcon;
  clinicalReviewRequired: boolean;
  image?: { src: string; alt: string; objectPosition?: string };
}

type ServiceDetails = Omit<HealthcareService, "slug" | "name" | "href">;

// Customer-facing clinical copy is an editable draft and needs Medivue review before publication.
const serviceDetails: Record<(typeof serviceLinks)[number]["label"], ServiceDetails> = {
  Physiotherapy: {
    description: "Movement-focused care and support for everyday mobility.",
    overview:
      "Physiotherapy is a healthcare service focused on movement, mobility, and physical function.",
    whoMayBenefit:
      "People who want to explore movement-focused support for everyday activities may wish to discuss this service with a healthcare professional.",
    careTopics: ["Movement and mobility", "Physical activity in daily life"],
    Icon: Activity,
    clinicalReviewRequired: true,
  },
  "Occupational Therapy": {
    description: "Support for daily activities, routines, and participation.",
    overview:
      "Occupational therapy focuses on participation in everyday activities, routines, and roles.",
    whoMayBenefit:
      "People exploring support with everyday activities and routines may wish to learn more about occupational therapy.",
    careTopics: ["Daily activities and routines", "Participation at home and in the community"],
    Icon: Accessibility,
    clinicalReviewRequired: true,
  },
  "Speech and Language Therapy": {
    description: "Care focused on communication and speech needs.",
    overview:
      "Speech and language therapy focuses on speech, language, and communication needs.",
    whoMayBenefit:
      "People who want to explore support with speech, language, or communication may wish to discuss this service.",
    careTopics: ["Speech and language", "Everyday communication"],
    Icon: MessageCircle,
    clinicalReviewRequired: true,
  },
  "Nutrition and Dietetics": {
    description: "Nutrition guidance and dietetic support for individual needs.",
    overview:
      "Nutrition and dietetics is a service focused on food, nutrition, and dietary support.",
    whoMayBenefit:
      "People with questions about food, nutrition, or dietary support may wish to learn more about this service.",
    careTopics: ["Food and nutrition", "Dietary questions and guidance"],
    Icon: Apple,
    clinicalReviewRequired: true,
  },
  "Home Nursing": {
    description: "Nursing support in the home, where this service is available.",
    overview:
      "Home nursing refers to nursing support provided in a home setting, where the service is available.",
    whoMayBenefit:
      "People exploring nursing support at home may contact Medivue to discuss their needs and confirm availability.",
    careTopics: ["Nursing support at home", "Care needs in a home setting"],
    Icon: House,
    clinicalReviewRequired: true,
  },
  "Elder Care": {
    description: "Care and support options for older adults and their families.",
    overview:
      "Elder care describes care and support options for older adults and the people involved in their care.",
    whoMayBenefit:
      "Older adults and their families may wish to explore what support options are available through Medivue.",
    careTopics: ["Support needs of older adults", "Care considerations for families"],
    Icon: HeartHandshake,
    clinicalReviewRequired: true,
  },
};

export const services: HealthcareService[] = serviceLinks.map(({ label, href }) => ({
  slug: href.slice(href.lastIndexOf("/") + 1),
  name: label,
  href,
  image: serviceImages[label as keyof typeof serviceImages],
  ...serviceDetails[label],
}));

export const bookingServices = [
  ...services.map(({ slug, name, href }) => ({ slug, name, href })),
  ...servicePillars.flatMap((pillar) =>
    (pillar.programs.length ? pillar.programs : [pillar.title]).map((name) => ({
      slug: `programme-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`,
      name,
      href: "/contact",
    })),
  ),
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
