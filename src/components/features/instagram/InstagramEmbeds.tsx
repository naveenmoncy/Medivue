"use client";

import Script from "next/script";
import { useEffect } from "react";
import type { InstagramPost } from "@/lib/content/instagram-config";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const EMBED_SCRIPT = "https://www.instagram.com/embed.js";

// Individual public posts shown with Instagram's official embed: each post starts as Instagram's
// standard blockquote markup (a plain link to the post), and Instagram's embed.js replaces it with
// the post once the browser is idle. Nothing is fetched until approved post URLs exist, no login or
// token is involved, and visitors without JavaScript still get a working link.
export function InstagramEmbeds({ posts }: { posts: InstagramPost[] }) {
  // When the script is already on the page (e.g. after client-side navigation), ask it to render again.
  useEffect(() => {
    window.instgrm?.Embeds.process();
  }, [posts]);

  return (
    <>
      <ul className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.shortcode} className="min-w-0" suppressHydrationWarning>
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={`${post.url}?utm_source=ig_embed&utm_campaign=loading`}
              data-instgrm-version="14"
              style={{ background: "#fff", border: 0, borderRadius: 12, margin: 0, maxWidth: 540, minWidth: 0, padding: 0, width: "100%" }}
            >
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-48 items-center justify-center rounded-xl border border-brand-border bg-brand-soft p-6 text-center font-heading text-sm font-semibold text-brand-primary underline-offset-4 hover:underline"
              >
                View this {post.kind === "reel" ? "reel" : "post"} on Instagram
              </a>
            </blockquote>
          </li>
        ))}
      </ul>
      <Script src={EMBED_SCRIPT} strategy="lazyOnload" onReady={() => window.instgrm?.Embeds.process()} />
    </>
  );
}
