import { siteConfig } from "@/config/site";

// Medivue's Instagram presence on the website: a link to the official profile and a hand-picked
// set of individual public posts, shown with Instagram's own embed. There is no login, no API
// token and no automatic feed: someone at Medivue chooses each post and adds its URL below.
//
// If Instagram API access is approved later, a provider can supply these URLs instead of this list
// (see docs/ERP_CONTENT_INTEGRATION.md); the embed component stays the same.

const FALLBACK_PROFILE_URL = "https://www.instagram.com/medivu.e/";

export const instagramProfile = {
  url: siteConfig.social.instagram ?? FALLBACK_PROFILE_URL,
  handle: "medivu.e",
} as const;

/**
 * Public posts approved for the website, newest first, e.g. "https://www.instagram.com/p/AbC123xyz/".
 * Post (/p/) and reel (/reel/) links are accepted. Keep this list empty until Medivue approves
 * specific posts; the homepage shows a "posts coming soon" panel meanwhile.
 */
export const approvedInstagramPostUrls: string[] = [];

/** How many approved posts the homepage shows. */
export const INSTAGRAM_HOMEPAGE_LIMIT = 3;

export interface InstagramPost {
  /** The canonical permalink Instagram's embed expects. */
  url: string;
  shortcode: string;
  kind: "p" | "reel";
}

const POST_PATH = /^\/(?:[A-Za-z0-9._]+\/)?(p|reel|reels|tv)\/([A-Za-z0-9_-]{5,40})\/?$/;

/** A normalised post link, or null for anything that is not a public instagram.com post or reel. */
export function parseInstagramPostUrl(value: string): InstagramPost | null {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !["instagram.com", "www.instagram.com"].includes(url.hostname)) return null;
  const match = POST_PATH.exec(url.pathname);
  if (!match) return null;
  const kind = match[1] === "p" || match[1] === "tv" ? "p" : "reel";
  const shortcode = match[2];
  return { url: `https://www.instagram.com/${kind}/${shortcode}/`, shortcode, kind };
}

/** The approved posts that are valid Instagram links, without duplicates. */
export function getApprovedInstagramPosts(urls: readonly string[] = approvedInstagramPostUrls): InstagramPost[] {
  const posts: InstagramPost[] = [];
  for (const value of urls) {
    const post = parseInstagramPostUrl(value);
    if (!post) {
      console.warn(`[instagram] Ignoring "${value}": it is not a public instagram.com post or reel link.`);
      continue;
    }
    if (!posts.some((item) => item.shortcode === post.shortcode)) posts.push(post);
  }
  return posts;
}
