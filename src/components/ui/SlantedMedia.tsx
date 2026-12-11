import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

export interface SlantedMediaImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface SlantedMediaProps {
  image: SlantedMediaImage;
  /** A second photo, set in its own smaller frame to the left of the main one. */
  secondary?: SlantedMediaImage;
  /**
   * Single photos only. "slant" leans the whole photo at the brand angle; "frame" keeps it whole in a
   * rounded frame with a small slanted notch, for scenes whose people reach the photo's corners.
   */
  shape?: "slant" | "frame";
  caption?: string;
  /** Aspect class for the whole field. */
  aspect?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
  /** A card such as the promise, set below the photos so it never hides what they show. */
  children?: ReactNode;
}

function imageStyle(image: SlantedMediaImage): CSSProperties | undefined {
  return image.objectPosition ? { objectPosition: image.objectPosition } : undefined;
}

// Photos framed at the shared brand angle. One photo sits on a soft blue-to-green panel offset behind
// it, the slanted one with the thin green stroke beside it. Two photos stand side by side in separate
// rounded frames, staggered and never overlapping, so neither hides the people in the other.
export function SlantedMedia({
  image,
  secondary,
  shape = "slant",
  caption,
  aspect = "aspect-[4/3]",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  preload = false,
  className = "",
  children,
}: SlantedMediaProps) {
  // Each frame of a pair is about half the field wide.
  const pairSizes = "(max-width: 1024px) 50vw, 25vw";

  return (
    <figure className={`relative ${className}`}>
      <div className={`relative ${aspect} [container-type:size]`}>
        {secondary ? (
          <>
            <div aria-hidden="true" className="mv-slant absolute left-[20%] top-[12%] h-[76%] w-[60%]">
              <div className="mv-tint h-full" />
            </div>
            <div className="mv-frame absolute bottom-0 left-0 h-[66%] w-[46%]">
              <Image src={secondary.src} alt={secondary.alt} fill preload={preload} sizes={pairSizes} className="object-cover" style={imageStyle(secondary)} />
            </div>
            <div className="mv-frame absolute right-0 top-0 h-[90%] w-[50%]">
              <Image src={image.src} alt={image.alt} fill preload={preload} sizes={pairSizes} className="object-cover" style={imageStyle(image)} />
            </div>
            <span aria-hidden="true" className="mv-stroke left-[9%] top-[5%] h-[22%]" />
          </>
        ) : shape === "frame" ? (
          <>
            <div aria-hidden="true" className="mv-frame absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5">
              <div className="mv-tint h-full" />
            </div>
            <div className="mv-frame absolute inset-0">
              <Image src={image.src} alt={image.alt} fill preload={preload} sizes={sizes} className="object-cover" style={imageStyle(image)} />
            </div>
          </>
        ) : (
          <>
            <div aria-hidden="true" className="mv-slant absolute inset-0 translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6">
              <div className="mv-tint h-full" />
            </div>
            <div className="mv-slant absolute inset-0">
              <div className="relative h-full overflow-hidden">
                <Image src={image.src} alt={image.alt} fill preload={preload} sizes={sizes} className="object-cover" style={imageStyle(image)} />
              </div>
            </div>
            <span
              aria-hidden="true"
              className="mv-stroke top-[8%] h-[44%]"
              style={{ left: "calc(var(--mv-slant-tan) * 92cqh - 1.35rem)" }}
            />
          </>
        )}
      </div>
      {caption ? <figcaption className={`text-right text-xs text-brand-muted ${secondary ? "mt-4" : "mt-7 sm:mt-9"}`}>{caption}</figcaption> : null}
      {children ? <div className="mt-5">{children}</div> : null}
    </figure>
  );
}
