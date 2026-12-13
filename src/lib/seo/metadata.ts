import type { Metadata } from "next";
import { seoDefaults } from "@/config/seo";

export interface PageImage {
  /** Site path or absolute URL; site paths resolve against metadataBase (src/config/seo.ts). */
  url: string;
  width?: number;
  height?: number;
  alt?: string;
}

/** Demonstration pages stay out of search results; links on them may still be followed. */
export const demoRobots = { index: false, follow: true } as const satisfies Metadata["robots"];

/** Sample or placeholder pages: neither indexed nor followed. */
export const hiddenRobots = { index: false, follow: false } as const satisfies Metadata["robots"];

interface PageMetadataOptions {
  /** Page title; the root layout appends " | Medivue International". Pass `{ absolute }` to skip the suffix. */
  title: string | { absolute: string };
  description: string;
  /** The page's path from the site root, e.g. "/services/physiotherapy". Becomes the canonical URL. */
  path: string;
  /** Overrides the shared social card (src/app/opengraph-image.tsx) for this page. */
  image?: PageImage;
  /** Leave unset for normal pages. Use demoRobots for demonstration content and hiddenRobots for samples. */
  robots?: Metadata["robots"];
  /** For articles: shared as an Open Graph article instead of a website page. */
  article?: { publishedTime?: string; modifiedTime?: string; section?: string; authors?: string[] };
}

/**
 * Builds the metadata every page needs for search and sharing: title, description, canonical URL
 * and Open Graph / Twitter cards. Relative URLs resolve against metadataBase in the root layout.
 * Every page sets its own Open Graph block, so none inherits the homepage's URL or title.
 */
export function pageMetadata({ title, description, path, image, robots, article }: PageMetadataOptions): Metadata {
  const socialTitle = typeof title === "string" ? `${title} | ${seoDefaults.siteName}` : title.absolute;
  // A page's own Open Graph block replaces the inherited one, including the root opengraph-image file,
  // so every page names its image explicitly: its own, or the shared social card.
  const { socialImage } = seoDefaults;
  const ogImage = image ?? { url: socialImage.path, width: socialImage.width, height: socialImage.height, alt: socialImage.alt };
  const twitterImage = image ? image.url : socialImage.twitterPath;
  const shared = {
    siteName: seoDefaults.siteName,
    locale: seoDefaults.locale,
    url: path,
    title: socialTitle,
    description,
    images: [ogImage],
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    ...(article?.authors?.length ? { authors: article.authors.map((name) => ({ name })) } : {}),
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          section: article.section,
          ...(article.authors?.length ? { authors: article.authors } : {}),
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [twitterImage],
    },
    ...(robots ? { robots } : {}),
  };
}
