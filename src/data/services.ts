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
    description: "Hands-on, movement-led care to relieve pain, restore mobility and rebuild everyday strength.",
    overview:
      "Physiotherapy at Medivue begins with a thorough assessment of how you move and what is holding you back. Your physiotherapist then builds a personalised programme of manual therapy, guided exercise and education, reviewed as you progress, so that recovery leads to lasting independence rather than temporary relief.",
    whoMayBenefit:
      "Anyone living with pain, stiffness or reduced mobility: after an injury or surgery, with a long-term condition, or simply because everyday movement has become harder than it should be.",
    careTopics: ["Back, neck and shoulder pain", "Knee, hip and heel pain", "Recovery after injury or surgery", "Posture, balance and mobility"],
    Icon: Activity,
    clinicalReviewRequired: true,
  },
  "Occupational Therapy": {
    description: "Practical support to regain the daily activities that matter to you, at home, at work and in the community.",
    overview:
      "Occupational therapy focuses on participation: dressing, cooking, working, caring for others and enjoying life. Your therapist works with you to rebuild skills, adapt tasks and surroundings, and restore confidence in the routines that make up your day.",
    whoMayBenefit:
      "People recovering from illness, injury or neurological conditions, older adults who want to stay independent at home, and anyone finding everyday tasks difficult.",
    careTopics: ["Daily living skills and routines", "Hand and upper-limb function", "Home safety and adaptations", "Returning to work and community life"],
    Icon: Accessibility,
    clinicalReviewRequired: true,
  },
  "Speech and Language Therapy": {
    description: "Specialist care for speech, language, communication and swallowing.",
    overview:
      "Speech and language therapy helps children and adults communicate with confidence and eat and drink safely. Following assessment, your therapist designs individual sessions and home practice around your goals, working closely with families and carers.",
    whoMayBenefit:
      "Children with speech or language delays, adults recovering from stroke or neurological conditions, and anyone experiencing voice, fluency or swallowing difficulties.",
    careTopics: ["Speech clarity and language development", "Communication after stroke or injury", "Voice and fluency", "Swallowing difficulties"],
    Icon: MessageCircle,
    clinicalReviewRequired: true,
  },
  "Nutrition and Dietetics": {
    description: "Evidence-based nutrition guidance that supports recovery, fitness and long-term health.",
    overview:
      "Nutrition is part of every Medivue programme, from medical weight management to recovery after injury. Our dietetic guidance turns goals into realistic eating plans that fit your routine, your culture and your tastes, reviewed alongside your physical progress.",
    whoMayBenefit:
      "People managing weight, metabolic health or PCOS, athletes and active adults, and anyone whose recovery would benefit from better nutrition.",
    careTopics: ["Medical weight management", "Metabolic health and PCOS", "Nutrition for recovery and performance", "Healthy ageing and bone health"],
    Icon: Apple,
    clinicalReviewRequired: true,
  },
  "Home Nursing": {
    description: "Professional nursing support in the comfort of your home, where available.",
    overview:
      "Home nursing brings skilled, compassionate care to people who are more comfortable, or safer, at home. Visits are planned around your needs and coordinated with your physiotherapy or rehabilitation programme, so care continues seamlessly between clinic and home.",
    whoMayBenefit:
      "People recovering after hospital discharge or surgery, older adults who need regular support, and families caring for a loved one at home.",
    careTopics: ["Post-operative and post-hospital care", "Medication and wound-care support", "Mobility and daily care at home", "Support for family carers"],
    Icon: House,
    clinicalReviewRequired: true,
  },
  "Elder Care": {
    description: "Compassionate care and rehabilitation that keeps older adults active, safe and independent.",
    overview:
      "Elder care at Medivue combines physiotherapy, healthy-ageing programmes and practical support to help older adults keep doing what they love. We focus on strength, balance, mobility and confidence, and involve families in every step of the plan.",
    whoMayBenefit:
      "Older adults who want to stay mobile and independent, those recovering from falls, surgery or illness, and families looking for trusted support.",
    careTopics: ["Strength, balance and fall prevention", "Mobility and pain management", "Recovery after illness or surgery", "Support for families and carers"],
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
