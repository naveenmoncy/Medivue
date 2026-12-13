import { demoArticleCategories, demoArticles } from "@/data/demo-blogs";
import { demoClinicMedia } from "@/data/demo-clinic-media";
import { demoEventCategories, demoEvents } from "@/data/demo-events";
import { demoTestimonials } from "@/data/demo-testimonials";
import type { ContentProvider } from "@/lib/content/content-provider";

/**
 * Serves the demonstration content in src/data/demo-*.ts. Each item is marked `isDemo`, so pages
 * label it and keep it out of search engines. An ERP provider will implement the same interface.
 */
export const demoContentProvider: ContentProvider = {
  source: "demo",
  getEvents: async () => demoEvents,
  getEventCategories: async () => demoEventCategories,
  getArticles: async () => demoArticles,
  getArticleCategories: async () => demoArticleCategories,
  getTestimonials: async () => demoTestimonials,
  getClinicMedia: async (clinicSlug) => demoClinicMedia.find((media) => media.clinicSlug === clinicSlug) ?? null,
};
