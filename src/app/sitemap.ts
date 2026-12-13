import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { absoluteUrl } from "@/config/seo";
import { clinics } from "@/data/clinics";
import { serviceAreas } from "@/data/locations";
import { services } from "@/data/services";
import { getArticlesOverview, getEventsOverview } from "@/lib/content/api";

type SitemapEntry = MetadataRoute.Sitemap[number];
type ChangeFrequency = NonNullable<SitemapEntry["changeFrequency"]>;

function entry(path: string, priority: number, changeFrequency: ChangeFrequency, lastModified?: string): SitemapEntry {
  return { url: absoluteUrl(path), priority, changeFrequency, ...(lastModified ? { lastModified } : {}) };
}

/**
 * Blog articles and events, but only real ones: demonstration content (MEDIVUE_CONTENT_SOURCE=demo,
 * the default) is never listed, and neither are the listing pages while they hold only demonstration
 * content or nothing at all. Real content arrives with a future ERP content provider.
 */
async function publishedContentEntries(): Promise<SitemapEntry[]> {
  const [articlesOverview, eventsOverview] = await Promise.all([getArticlesOverview(), getEventsOverview()]);
  const articles = articlesOverview.articles.filter((article) => !article.isDemo);
  const events = [...eventsOverview.upcoming, ...eventsOverview.past].filter((event) => !event.isDemo);

  return [
    ...(articles.length ? [entry("/blogs", 0.5, "weekly")] : []),
    ...articles.map((article) => entry(`/blogs/${article.slug}`, 0.5, "monthly", article.updatedAt ?? article.publishedAt)),
    ...(events.length ? [entry("/events", 0.5, "weekly")] : []),
    ...events.map((event) => entry(`/events/${event.slug}`, 0.4, "monthly")),
  ];
}

// Prerendered at build time and refreshed in the background (Cache Components; see the sitemap
// file-convention docs). Professionals' profiles come from the backend API at request time, so they
// are not listed here; search engines reach them through the directory page. Sample profiles are
// never indexed.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  return [
    entry("/", 1, "weekly"),
    entry("/services", 0.9, "monthly"),
    ...services.map((service) => entry(service.href, 0.9, "monthly")),
    entry("/locations", 0.9, "monthly"),
    ...serviceAreas.map((area) => entry(`/locations/${area.slug}`, 0.8, "monthly")),
    entry("/clinics", 0.8, "monthly"),
    ...clinics.map((clinic) => entry(`/clinics/${clinic.slug}`, 0.8, "monthly")),
    entry("/contact", 0.8, "monthly"),
    entry("/about", 0.7, "monthly"),
    entry("/professionals", 0.7, "weekly"),
    entry("/online-consultation", 0.7, "monthly"),
    entry("/book-appointment", 0.6, "monthly"),
    entry("/faqs", 0.6, "monthly"),
    entry("/resources", 0.4, "monthly"),
    ...(await publishedContentEntries()),
    entry("/privacy-policy", 0.2, "yearly"),
    entry("/terms-and-conditions", 0.2, "yearly"),
  ];
}
