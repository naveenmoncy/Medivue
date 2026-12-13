import type { VideoSource } from "@/lib/content/types";

// Turns a configured video source into something the player can show. Only YouTube links (played
// through the privacy-enhanced youtube-nocookie.com domain) and MP4/WebM files on https or this site
// are accepted; anything else is treated as "no video yet".

export type PlayableVideo =
  | { kind: "youtube"; id: string; embedUrl: string }
  | { kind: "file"; url: string; mimeType: string };

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"]);

export function parseYouTubeId(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  let id: string | null = null;
  if (url.hostname === "youtu.be") {
    id = url.pathname.slice(1).split("/")[0] ?? null;
  } else if (YOUTUBE_HOSTS.has(url.hostname)) {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else {
      const [, section, candidate] = url.pathname.split("/");
      if (["embed", "shorts", "live", "v"].includes(section)) id = candidate ?? null;
    }
  }
  return id && YOUTUBE_ID.test(id) ? id : null;
}

export function toPlayableVideo(source: VideoSource | undefined): PlayableVideo | null {
  if (!source) return null;

  if (source.kind === "youtube") {
    const id = parseYouTubeId(source.url);
    return id ? { kind: "youtube", id, embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` } : null;
  }

  const url = source.url.trim();
  const isSitePath = url.startsWith("/") && !url.startsWith("//");
  const isHttps = /^https:\/\//i.test(url);
  const extension = url.split(/[?#]/)[0].split(".").pop()?.toLowerCase();
  if (!(isSitePath || isHttps) || (extension !== "mp4" && extension !== "webm")) return null;
  return { kind: "file", url, mimeType: source.mimeType ?? `video/${extension}` };
}
