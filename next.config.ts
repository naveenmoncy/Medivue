import type { NextConfig } from "next";
import { getMediaOrigins } from "./src/lib/professionals/media";

// Clinic pages that were removed from the site because the clinics are not confirmed.
// Old links go to the clinic directory. The redirect is temporary (307), so browsers do
// not cache it and the page can return if a clinic is verified later.
const retiredClinicSlugs = ["trivandrum", "varkala"];

// Clinic pages whose address changed. Old links keep working through a permanent (308) redirect.
// "pallikkal" was a misspelling of Pallickal, corrected on 13 December 2026. Keep this list in step
// with each clinic's `previousSlugs` in src/data/clinics.ts.
const renamedClinicSlugs = [{ from: "pallikkal", to: "pallickal" }];

// Areas We Serve pages whose address changed (same misspelling). The live site already redirects
// /locations/pallikkal, so the redirect is kept.
const renamedAreaSlugs = [{ from: "pallikkal", to: "pallickal" }];

const nextConfig: NextConfig = {
  // Development only. A phone or tablet opens the dev server at this computer's network address
  // (for example 192.168.1.33:3001). Next.js blocks that origin by default, so the page never
  // starts its JavaScript: plain links still work, but the mobile menu and booking dialog do not.
  // Private-network addresses are allowed; production builds ignore this setting.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return [
      ...renamedClinicSlugs.map(({ from, to }) => ({
        source: `/clinics/${from}`,
        destination: `/clinics/${to}`,
        permanent: true,
      })),
      ...renamedAreaSlugs.map(({ from, to }) => ({
        source: `/locations/${from}`,
        destination: `/locations/${to}`,
        permanent: true,
      })),
      ...retiredClinicSlugs.map((slug) => ({
        source: `/clinics/${slug}`,
        destination: "/clinics",
        permanent: false,
      })),
    ];
  },
  images: {
    // Professional photos served by the Medivue backend (MEDIVUE_API_URL / MEDIVUE_MEDIA_ORIGINS).
    remotePatterns: getMediaOrigins().map((origin) => new URL(`${origin}/**`)),
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
