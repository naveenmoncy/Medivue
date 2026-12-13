import { siteImages } from "@/data/images";

export interface ResourceCategory {
  /** Matches the patient education blog category of the same name, so the card can open its articles. */
  slug: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
}

export const resourceCategories: ResourceCategory[] = [
  {
    slug: "physiotherapy-rehabilitation",
    title: "Physiotherapy and Rehabilitation",
    description: "Guides on movement, pain and recovery, reviewed by Medivue physiotherapists.",
    image: siteImages.sportsRehabilitation,
  },
  {
    slug: "womens-health",
    title: "Women’s Health",
    description: "Clear, practical information on pelvic health, pregnancy, postnatal recovery and menopause.",
    image: siteImages.prenatalExerciseWide,
  },
  {
    slug: "fitness-mobility",
    title: "Fitness and Mobility",
    description: "Strength, mobility and conditioning advice for every age and ability.",
    image: siteImages.fitness,
  },
  {
    slug: "nutrition-healthy-living",
    title: "Nutrition and Healthy Living",
    description: "Everyday nutrition and lifestyle guidance that supports recovery and long-term health.",
    image: siteImages.nutritionist,
  },
  {
    slug: "healthy-ageing",
    title: "Healthy Ageing",
    description: "Staying strong, balanced and independent through every stage of ageing.",
    image: siteImages.elderCare,
  },
];
