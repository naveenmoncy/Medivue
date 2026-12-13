"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { MediaImage } from "@/lib/content/types";
import type { PlayableVideo } from "@/lib/content/video";

// A responsive 16:9 player that loads nothing from YouTube (or the video file) until the visitor
// presses play. Until then it shows the poster, or a branded panel, with a large play button.
export function VideoPlayer({ title, video, poster }: { title: string; video: PlayableVideo; poster?: MediaImage }) {
  const [playing, setPlaying] = useState(false);
  const mediaRef = useRef<HTMLIFrameElement & HTMLVideoElement>(null);

  // Move focus into the player once it replaces the play button, so keyboard users can control it.
  useEffect(() => {
    if (playing) mediaRef.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[calc(var(--mv-radius)*2)] bg-brand-primary-deep">
      {playing ? (
        video.kind === "youtube" ? (
          <iframe
            ref={mediaRef}
            src={video.embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <video ref={mediaRef} controls autoPlay playsInline preload="metadata" poster={poster?.src} aria-label={title} className="absolute inset-0 h-full w-full bg-brand-primary-deep object-contain">
            <source src={video.url} type={video.mimeType} />
            Your browser cannot play this video.
          </video>
        )
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 grid place-items-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand-secondary"
        >
          {poster ? (
            <Image src={poster.src} alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" style={poster.objectPosition ? { objectPosition: poster.objectPosition } : undefined} />
          ) : (
            <span aria-hidden="true" className="mv-gradient-cta absolute inset-0" />
          )}
          <span aria-hidden="true" className="absolute inset-0 bg-brand-primary-deep/25 transition-colors group-hover:bg-brand-primary-deep/10" />
          <span className="relative grid size-20 place-items-center rounded-full bg-brand-secondary text-brand-primary-deep shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)] transition-transform group-hover:scale-105 motion-reduce:transform-none sm:size-24">
            <Play aria-hidden="true" size={34} className="translate-x-0.5 fill-current" />
          </span>
          <span className="sr-only">Play video: {title}</span>
        </button>
      )}
    </div>
  );
}
