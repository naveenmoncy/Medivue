import { siteImages } from "@/data/images";

export interface ResourceCategory {
  title: string;
  description: string;
  image: { src: string; alt: string };
}

export const resourceCategories: ResourceCategory[] = [
  {
    title: "Physiotherapy and Rehabilitation",
    description: "A future home for professionally reviewed information about movement, rehabilitation, and everyday function.",
    image: siteImages.sportsRehabilitation,
  },
  {
    title: "Women’s Health",
    description: "A future collection for educational material on women’s health and wellness, reviewed before publication.",
    image: siteImages.womensHealth,
  },
  {
    title: "Fitness and Mobility",
    description: "A place for future resources about fitness and mobility, with content approved by Medivue professionals.",
    image: siteImages.fitness,
  },
  {
    title: "Nutrition and Healthy Living",
    description: "A future category for general wellness education reviewed by qualified Medivue professionals.",
    image: siteImages.nutrition,
  },
  {
    title: "Healthy Ageing",
    description: "A future collection of professionally reviewed resources related to healthy ageing and independence.",
    image: siteImages.elderCare,
  },
];
