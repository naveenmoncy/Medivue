import Image from "next/image";
import { professionalInitials } from "@/components/features/professionals/ProfessionalAvatar";
import type { Professional } from "@/lib/professionals/types";

interface ProfessionalPortraitProps {
  professional: Pick<Professional, "name" | "photo" | "isSample">;
}

// The profile banner's portrait, built like the site's single slanted photo panel (offset tint
// behind, green stroke beside) but with only the top-left corner cut, so a head-and-shoulders
// portrait in this 4:5 frame is never trimmed at the face or shoulders.
export function ProfessionalPortrait({ professional }: ProfessionalPortraitProps) {
  const { photo, name, isSample } = professional;

  return (
    <figure className="mx-auto w-full max-w-[17rem] sm:max-w-[20rem] lg:mr-8 lg:max-w-[22rem]">
      <div className="relative aspect-[4/5] [container-type:size]">
        <div aria-hidden="true" className="mv-slant-edge absolute inset-0 translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6">
          <div className="mv-tint h-full rounded-br-md" />
        </div>
        <div className="mv-slant-edge absolute inset-0">
          <div className="relative h-full overflow-hidden rounded-br-md">
            {photo ? (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                unoptimized={!photo.optimized}
                sizes="(max-width: 640px) 17rem, (max-width: 1024px) 20rem, 22rem"
                className="object-cover"
                style={{ objectPosition: photo.objectPosition ?? "center 25%" }}
              />
            ) : (
              <div className="mv-gradient-cta relative isolate grid h-full place-items-center text-brand-white">
                <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
                <span aria-hidden="true" className="font-heading text-[clamp(3rem,30cqw,6rem)] font-bold leading-none tracking-wide">
                  {professionalInitials(name)}
                </span>
              </div>
            )}
          </div>
        </div>
        <span aria-hidden="true" className="mv-stroke top-[8%] h-[44%]" style={{ left: "calc(var(--mv-slant-tan) * 92cqh - 1.35rem)" }} />
        {isSample ? (
          <span className="absolute bottom-4 left-4 rounded-full bg-brand-white px-3 py-1 font-heading text-[0.62rem] font-bold uppercase tracking-[0.16em] text-brand-primary">
            Sample profile
          </span>
        ) : null}
      </div>
    </figure>
  );
}
