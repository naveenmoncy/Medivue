// Hosts whose photos Next.js may optimise. Shared by next.config.ts (images.remotePatterns) and the
// professionals normaliser, so a photo is only sent through the optimiser when its host is allowed.
// Keep this file free of imports: next.config.ts loads it before the app's path aliases exist.

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

function toOrigin(value: string): string | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : null;
  } catch {
    return null;
  }
}

/**
 * Origins allowed for optimised professional photos: those listed in MEDIVUE_MEDIA_ORIGINS
 * (comma-separated), plus the origin of MEDIVUE_API_URL. Local hosts are left out because the
 * image optimiser refuses local addresses; photos from them are served unoptimised instead.
 */
export function getMediaOrigins(env: Record<string, string | undefined> = process.env): string[] {
  const listed = (env.MEDIVUE_MEDIA_ORIGINS ?? "").split(",").filter(Boolean);
  const origins = [...listed, env.MEDIVUE_API_URL ?? ""]
    .map(toOrigin)
    .filter((origin): origin is string => origin !== null)
    .filter((origin) => !LOCAL_HOSTS.has(new URL(origin).hostname));

  return [...new Set(origins)];
}
