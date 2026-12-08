import type { NextConfig } from "next";
import { getMediaOrigins } from "./src/lib/professionals/media";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
