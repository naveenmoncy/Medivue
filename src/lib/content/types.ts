// Shapes the website's content components render: events, patient education articles, testimonials
// and clinic media. Every provider (today the demonstration provider, later Medivue's ERP) returns
// these shapes, so the pages never depend on where the content came from.
//
// These are frontend proposals, not a confirmed ERP contract: docs/ERP_CONTENT_INTEGRATION.md maps
// each field to what the ERP will need to supply.

/** Where a list came from, so pages can label demonstration content or explain an empty state. */
export type ContentSource = "demo" | "erp" | "none" | "error";

export interface ContentResult<T> {
  items: T[];
  source: ContentSource;
}

export interface MediaImage {
  /** A site path (/images/...) or an absolute URL on an allowed media host. */
  src: string;
  /** Describes what the photo shows; required for every published image. */
  alt: string;
  width?: number;
  height?: number;
  /** CSS object-position for crops, e.g. "center 30%". */
  objectPosition?: string;
  /** Short line shown with the image, e.g. "Illustrative stock photo". */
  credit?: string;
}

export interface ContentCategory {
  slug: string;
  name: string;
  description?: string;
}

// ---------- Events ----------

export interface EventVenue {
  name: string;
  address?: string;
  city?: string;
  /** True for online sessions; the venue name then describes the platform. */
  online?: boolean;
}

export interface EventRegistration {
  /**
   * "open" only when Medivue has approved a working registration or enquiry link. Demonstration
   * events always use "not-available".
   */
  status: "open" | "closed" | "not-available";
  url?: string;
  /** Shown beside the registration control, e.g. "Free; places are limited." */
  note?: string;
}

export interface ContentEvent {
  id: string;
  slug: string;
  title: string;
  /** One or two sentences for cards and search results. */
  summary: string;
  /** The full description, one string per paragraph. */
  description: string[];
  /** What attendees can expect, as short list items. */
  highlights?: string[];
  category: ContentCategory;
  /** ISO 8601 with an offset, e.g. "2027-02-14T10:00:00+05:30". */
  startsAt: string;
  endsAt?: string;
  venue: EventVenue;
  /** A photograph or poster. Without one, the site draws a branded poster from the event details. */
  image?: MediaImage;
  registration: EventRegistration;
  /** Demonstration content: labelled on the page and kept out of search engines. */
  isDemo: boolean;
}

export type EventTiming = "upcoming" | "past";

export interface ScheduledEvent extends ContentEvent {
  timing: EventTiming;
}

// ---------- Patient education articles ----------

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "callout"; title?: string; text: string };

export interface ContentAuthor {
  name: string;
  role?: string;
  /** A stand-in until a named, qualified Medivue author is confirmed. */
  isPlaceholder?: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ContentCategory;
  /** ISO 8601 date, e.g. "2026-11-20". */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  author: ContentAuthor;
  image: MediaImage;
  body: ArticleBlock[];
  tags?: string[];
  featured?: boolean;
  /** Healthcare content is published only after review by a qualified Medivue professional. */
  review: { status: "awaiting-review" | "reviewed"; reviewer?: string; reviewedAt?: string };
  isDemo: boolean;
}

// ---------- Testimonials ----------

export interface Testimonial {
  id: string;
  quote: string;
  /** As the patient agreed to be named, e.g. "Anjali R." */
  authorName: string;
  /** e.g. "Physiotherapy, Pallickal clinic" */
  context?: string;
  /** Star rating exactly as published on Google; never set for Medivue-collected stories. */
  rating?: 1 | 2 | 3 | 4 | 5;
  source: "google" | "medivue";
  sourceUrl?: string;
  publishedAt?: string;
}

// ---------- Clinic media ----------

export type VideoSource =
  /** A YouTube watch, share or embed URL; played through youtube-nocookie.com. */
  | { kind: "youtube"; url: string }
  /** An approved MP4 or WebM file. */
  | { kind: "file"; url: string; mimeType?: string };

export interface ClinicVideo {
  title: string;
  description: string;
  /** Absent until Medivue supplies approved footage; the player then shows a "coming soon" panel. */
  source?: VideoSource;
  poster?: MediaImage;
}

export interface GalleryItem {
  id: string;
  categorySlug: string;
  caption: string;
  /** Absent until a real clinic photograph is supplied; a labelled placeholder is shown instead. */
  image?: MediaImage;
}

export interface ClinicMedia {
  clinicSlug: string;
  video?: ClinicVideo;
  gallery: {
    categories: ContentCategory[];
    items: GalleryItem[];
  };
  isDemo: boolean;
}
