import { demoContentProvider } from "@/lib/content/demo-provider";
import type { BlogArticle, ClinicMedia, ContentCategory, ContentEvent, Testimonial } from "@/lib/content/types";

/**
 * The single seam between the website and wherever its content lives. Pages and components never
 * read content files or APIs directly: they call src/lib/content/api.ts, which asks the active
 * provider. Connecting Medivue's ERP later means adding an ERP provider that implements this
 * interface and selecting it below; no page or component changes.
 *
 * Providers return content in display order and may throw on failure: api.ts catches errors and
 * shows the matching empty or "unavailable" state.
 */
export interface ContentProvider {
  /** The source reported with each list, so demonstration content can be labelled. */
  readonly source: "demo" | "erp" | "none";
  getEvents(): Promise<ContentEvent[]>;
  getEventCategories(): Promise<ContentCategory[]>;
  getArticles(): Promise<BlogArticle[]>;
  getArticleCategories(): Promise<ContentCategory[]>;
  getTestimonials(): Promise<Testimonial[]>;
  /** Video and gallery for one clinic page, or null when the clinic has none. */
  getClinicMedia(clinicSlug: string): Promise<ClinicMedia | null>;
}

/** No content at all: every section shows its empty state. Used when demo content is switched off. */
export const emptyContentProvider: ContentProvider = {
  source: "none",
  getEvents: async () => [],
  getEventCategories: async () => [],
  getArticles: async () => [],
  getArticleCategories: async () => [],
  getTestimonials: async () => [],
  getClinicMedia: async () => null,
};

export type ContentSourceSetting = "demo" | "none";

/**
 * MEDIVUE_CONTENT_SOURCE selects the provider (server-only, read at build and request time):
 *
 *   demo   Demonstration events, articles and clinic-media placeholders (the default).
 *   none   No demonstration content; sections show their empty states. Use this to publish the
 *          site before real content exists.
 *
 * An "erp" value will be added with the ERP provider once Medivue supplies API documentation and
 * access. There is deliberately no ERP code yet: see docs/ERP_CONTENT_INTEGRATION.md.
 */
export function readContentSourceSetting(env: Record<string, string | undefined> = process.env): ContentSourceSetting {
  const value = env.MEDIVUE_CONTENT_SOURCE?.trim().toLowerCase();
  return value === "none" ? "none" : "demo";
}

export function getContentProvider(): ContentProvider {
  return readContentSourceSetting() === "none" ? emptyContentProvider : demoContentProvider;
}

