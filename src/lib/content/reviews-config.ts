// Google Reviews on the website. Medivue has not yet confirmed its Google Business Profile link or
// approved showing reviews, so nothing here is live: the homepage shows its "Patient experiences
// coming soon" panel and a disabled "View Google Reviews" button.
//
// To enable the button, set `profileUrl` to the reviews link from Medivue's Google Business Profile
// (Google Business Profile > Read reviews / Ask for reviews). Showing individual reviews on the site
// needs Google's Places API or Business Profile API with Medivue's approval and API key; see
// docs/ERP_CONTENT_INTEGRATION.md. Never copy ratings or counts into the site by hand.

export const googleReviewsConfig = {
  profileUrl: null as string | null,
} as const;

/** The reviews link, only when it is an https URL on a Google domain. */
export function getGoogleReviewsUrl(value: string | null = googleReviewsConfig.profileUrl): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    const host = url.hostname;
    const isGoogle = host === "g.page" || host === "goo.gl" || host === "maps.app.goo.gl" || /(^|\.)google\.[a-z.]+$/.test(host);
    return url.protocol === "https:" && isGoogle ? url.href : null;
  } catch {
    return null;
  }
}
