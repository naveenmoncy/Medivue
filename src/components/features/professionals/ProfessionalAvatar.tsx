import Image from "next/image";
import { Building2, House, MonitorSmartphone, type LucideIcon } from "lucide-react";
import type { ConsultationMode, Professional } from "@/lib/professionals/types";

const TITLES = new Set(["dr", "mr", "mrs", "ms", "miss", "prof", "sr", "sister"]);

/** "Dr. Anu Mary Thomas" → "AT": first and last name, ignoring titles. */
export function professionalInitials(name: string): string {
  const words = name
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}\p{N}]/gu, ""))
    .filter((word) => word && !TITLES.has(word.toLowerCase()));
  if (!words.length) return "";
  const first = words[0].charAt(0);
  const last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
  return `${first}${last}`.toUpperCase();
}

export const consultationModeIcons: Record<ConsultationMode, LucideIcon> = {
  clinic: Building2,
  home: House,
  online: MonitorSmartphone,
};

interface ProfessionalAvatarProps {
  professional: Pick<Professional, "name" | "photo">;
  sizes: string;
  className?: string;
  preload?: boolean;
}

// The professional's photo in a portrait (4:5) frame with the brand's top-left cut. A 4:5 frame
// keeps a standard head-and-shoulders portrait whole; without a photo, the initials stand in.
export function ProfessionalAvatar({ professional, sizes, className = "", preload = false }: ProfessionalAvatarProps) {
  const { photo, name } = professional;

  return (
    <div className={`mv-slant-edge relative aspect-[4/5] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-br-md">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            preload={preload}
            unoptimized={!photo.optimized}
            className="object-cover"
            style={{ objectPosition: photo.objectPosition ?? "center 25%" }}
          />
        ) : (
          <div className="mv-gradient-cta relative isolate grid h-full place-items-center text-brand-white">
            <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
            <span aria-hidden="true" className="font-heading text-[clamp(1.4rem,28cqw,4.5rem)] font-bold leading-none tracking-wide">
              {professionalInitials(name)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
