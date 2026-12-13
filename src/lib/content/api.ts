import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getContentProvider } from "@/lib/content/content-provider";
import type {
  BlogArticle,
  ClinicMedia,
  ContentCategory,
  ContentEvent,
  ContentResult,
  ContentSource,
  ScheduledEvent,
  Testimonial,
} from "@/lib/content/types";

// What pages call to read content. Each function asks the active provider (see content-provider.ts),
// sorts and groups the result, and caches it with `use cache`. Results carry their source, so pages
// can label demonstration content, and a provider error becomes an empty "unavailable" state that
// is retried after a few minutes instead of breaking the page.
//
// Every entry is tagged "content", so a future ERP webhook can refresh everything at once with
// revalidateTag("content"), or one type with "content:events" or "content:articles".

export const CONTENT_TAG = "content";

function logError(scope: string, error: unknown) {
  console.error(`[content] Could not load ${scope}:`, error);
}

/** Only the categories that at least one item uses, in the provider's order. */
function usedCategories(categories: ContentCategory[], used: ContentCategory[]): ContentCategory[] {
  const slugs = new Set(used.map((category) => category.slug));
  const known = categories.filter((category) => slugs.has(category.slug));
  // Items may carry a category the category list does not include; keep it rather than hide the filter.
  const extra = used.filter((category, index) => !categories.some((item) => item.slug === category.slug) && used.findIndex((item) => item.slug === category.slug) === index);
  return [...known, ...extra];
}

// ---------- Events ----------

export interface EventsOverview {
  /** Soonest first. */
  upcoming: ScheduledEvent[];
  /** Most recent first. */
  past: ScheduledEvent[];
  categories: ContentCategory[];
  source: ContentSource;
}

/** An event counts as upcoming until it ends (or, without an end time, until it starts). */
function withTiming(events: ContentEvent[], now: number): ScheduledEvent[] {
  return events.map((event) => ({
    ...event,
    timing: Date.parse(event.endsAt ?? event.startsAt) >= now ? "upcoming" : "past",
  }));
}

export async function getEventsOverview(): Promise<EventsOverview> {
  "use cache";
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:events`);

  const provider = getContentProvider();
  try {
    const [events, categories] = await Promise.all([provider.getEvents(), provider.getEventCategories()]);
    // Upcoming and past are worked out when this entry is cached, so it refreshes hourly to move
    // events across as their dates pass.
    cacheLife("hours");
    const scheduled = withTiming(events, Date.now());
    const byStart = (a: ScheduledEvent, b: ScheduledEvent) => Date.parse(a.startsAt) - Date.parse(b.startsAt);
    return {
      upcoming: scheduled.filter((event) => event.timing === "upcoming").sort(byStart),
      past: scheduled.filter((event) => event.timing === "past").sort((a, b) => byStart(b, a)),
      categories: usedCategories(categories, events.map((event) => event.category)),
      source: events.length ? provider.source : "none",
    };
  } catch (error) {
    logError("events", error);
    cacheLife("minutes");
    return { upcoming: [], past: [], categories: [], source: "error" };
  }
}

export async function getEvent(slug: string): Promise<ScheduledEvent | null> {
  const { upcoming, past } = await getEventsOverview();
  return [...upcoming, ...past].find((event) => event.slug === slug) ?? null;
}

/** Other events to suggest on an event page: upcoming ones first, then the most recent past ones. */
export async function getOtherEvents(slug: string, limit = 3): Promise<ScheduledEvent[]> {
  const { upcoming, past } = await getEventsOverview();
  return [...upcoming, ...past].filter((event) => event.slug !== slug).slice(0, limit);
}

// ---------- Articles ----------

export interface ArticlesOverview {
  /** Newest first. */
  articles: BlogArticle[];
  /** The article marked featured, or the newest one. */
  featured: BlogArticle | null;
  categories: ContentCategory[];
  source: ContentSource;
}

export async function getArticlesOverview(): Promise<ArticlesOverview> {
  "use cache";
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:articles`);

  const provider = getContentProvider();
  try {
    const [items, categories] = await Promise.all([provider.getArticles(), provider.getArticleCategories()]);
    cacheLife("hours");
    const articles = [...items].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    return {
      articles,
      featured: articles.find((article) => article.featured) ?? articles[0] ?? null,
      categories: usedCategories(categories, articles.map((article) => article.category)),
      source: articles.length ? provider.source : "none",
    };
  } catch (error) {
    logError("articles", error);
    cacheLife("minutes");
    return { articles: [], featured: null, categories: [], source: "error" };
  }
}

export async function getArticle(slug: string): Promise<BlogArticle | null> {
  const { articles } = await getArticlesOverview();
  return articles.find((article) => article.slug === slug) ?? null;
}

/** Articles to read next: the same category first, then the newest others. */
export async function getRelatedArticles(article: BlogArticle, limit = 3): Promise<BlogArticle[]> {
  const { articles } = await getArticlesOverview();
  const others = articles.filter((item) => item.slug !== article.slug);
  const sameCategory = others.filter((item) => item.category.slug === article.category.slug);
  const rest = others.filter((item) => item.category.slug !== article.category.slug);
  return [...sameCategory, ...rest].slice(0, limit);
}

// ---------- Testimonials ----------

export async function getTestimonials(): Promise<ContentResult<Testimonial>> {
  "use cache";
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:testimonials`);

  const provider = getContentProvider();
  try {
    const items = await provider.getTestimonials();
    cacheLife("hours");
    return { items, source: items.length ? provider.source : "none" };
  } catch (error) {
    logError("testimonials", error);
    cacheLife("minutes");
    return { items: [], source: "error" };
  }
}

// ---------- Clinic media ----------

export async function getClinicMedia(clinicSlug: string): Promise<ClinicMedia | null> {
  "use cache";
  cacheTag(CONTENT_TAG, `${CONTENT_TAG}:clinic-media`);

  try {
    const media = await getContentProvider().getClinicMedia(clinicSlug);
    cacheLife("hours");
    return media;
  } catch (error) {
    logError(`media for clinic "${clinicSlug}"`, error);
    cacheLife("minutes");
    return null;
  }
}
