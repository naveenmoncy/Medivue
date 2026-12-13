import type { Metadata } from "next";
import type { MediaImage } from "@/lib/content/types";

// Open Graph and canonical links need the site's public address. MEDIVUE_SITE_URL holds it
// (e.g. https://www.example.com) once the production domain is confirmed; until then pages still
// get Open Graph titles and descriptions, and the image and URL fields, which must be absolute,
// are left out rather than pointing at the wrong host.

function readSiteUrl(): URL | null {
  const raw = process.env.MEDIVUE_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    console.error("[seo] MEDIVUE_SITE_URL is not a valid URL; Open Graph images and URLs are left out.");
    return null;
  }
}

export const siteUrl = readSiteUrl();

interface OpenGraphInput {
  title: string;
  description: string;
  /** Site path of the page, e.g. "/blogs/understanding-pelvic-floor-health". */
  path: string;
  type?: "website" | "article";
  image?: MediaImage;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
}

export function openGraph({ title, description, path, type = "website", image, publishedTime, modifiedTime, section }: OpenGraphInput): NonNullable<Metadata["openGraph"]> {
  const base = { title, description, siteName: "Medivue", locale: "en_IN" };
  const linked = siteUrl
    ? { url: path, ...(image ? { images: [{ url: image.src, alt: image.alt, ...(image.width && image.height ? { width: image.width, height: image.height } : {}) }] } : {}) }
    : {};
  return type === "article"
    ? { ...base, ...linked, type: "article", publishedTime, modifiedTime, section }
    : { ...base, ...linked, type: "website" };
}

/** Canonical link for a page, when the site's address is configured. */
export function canonical(path: string): Metadata["alternates"] {
  return siteUrl ? { canonical: path } : undefined;
}

/** Demonstration pages stay out of search results; links on them may still be followed. */
export const demoRobots: Metadata["robots"] = { index: false, follow: true };
