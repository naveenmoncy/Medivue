import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

export interface SlantedMediaImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface SlantedMediaProps {
  image: SlantedMediaImage;
  /** A second photo set as the smaller, lower panel on the left, as in the homepage banner. */
  secondary?: SlantedMediaImage;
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

// Photos framed as slanted panels at the shared brand angle, with the thin green stroke running
// parallel beside them. With one photo, a soft blue-to-green panel sits offset behind it; with
// two, the panels overlap as in the homepage banner.
export function SlantedMedia({
  image,
  secondary,
  caption,
  aspect = "aspect-[4/3]",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  preload = false,
  className = "",
  children,
}: SlantedMediaProps) {
  return (
    <figure className={`relative ${className}`}>
      <div className={`relative ${aspect} [container-type:size]`}>
        {secondary ? (
          <>
            <div className="mv-slant absolute left-0 top-[9%] h-[78%] w-[55%]">
              <div className="relative h-full overflow-hidden">
                <Image src={secondary.src} alt={secondary.alt} fill preload={preload} sizes={sizes} className="object-cover" style={imageStyle(secondary)} />
              </div>
            </div>
            <div className="mv-slant absolute inset-y-0 right-0 w-[60%]">
              <div className="relative h-full overflow-hidden">
                <Image src={image.src} alt={image.alt} fill preload={preload} sizes={sizes} className="object-cover" style={imageStyle(image)} />
              </div>
            </div>
            <span aria-hidden="true" className="mv-stroke left-[9%] top-[15%] h-[44%]" />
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
