import { HeartHandshake, Megaphone, Presentation, type LucideIcon } from "lucide-react";
import { MedivueLogo } from "@/components/layout/MedivueLogo";
import { calendarParts } from "@/lib/content/format";
import type { ContentEvent } from "@/lib/content/types";

const categoryIcons: Record<string, LucideIcon> = {
  awareness: Megaphone,
  workshops: Presentation,
  community: HeartHandshake,
};

interface EventPosterProps {
  event: Pick<ContentEvent, "title" | "startsAt" | "category">;
  /** "card" for listings, "feature" for the large poster on an event page. */
  size?: "card" | "feature";
  className?: string;
}

// A branded poster drawn from an event's details, used when an event has no photograph or poster
// of its own. The deep-blue field, green slant strokes and calendar tab follow the brand pieces.
export function EventPoster({ event, size = "card", className = "" }: EventPosterProps) {
  const { day, month, year } = calendarParts(event.startsAt);
  const Icon = categoryIcons[event.category.slug] ?? Megaphone;
  const feature = size === "feature";

  return (
    <div
      aria-hidden="true"
      className={`relative isolate flex h-full w-full flex-col justify-between overflow-hidden bg-brand-primary bg-[image:var(--mv-gradient-deep)] text-brand-white ${feature ? "p-7 sm:p-9" : "p-5 sm:p-6"} ${className}`}
    >
      <div className="mv-watermark-light absolute inset-0 -z-10" />
      {/* Two green strokes at the brand slant, after the diagonal in the logo. */}
      <span className={`absolute -z-10 -skew-x-[18deg] bg-brand-secondary/90 ${feature ? "right-[16%] top-0 h-full w-3" : "right-[14%] top-0 h-full w-2"}`} />
      <span className={`absolute -z-10 -skew-x-[18deg] bg-brand-secondary/40 ${feature ? "right-[9%] top-0 h-full w-1.5" : "right-[8%] top-0 h-full w-1"}`} />

      <div className="flex items-start justify-between gap-4">
        <div className={`flex flex-col items-center rounded-lg bg-brand-white text-center text-brand-primary shadow-[0_12px_30px_-16px_rgba(0,0,0,0.6)] ${feature ? "min-w-[4.75rem] px-3 py-2.5" : "min-w-[3.6rem] px-2 py-1.5"}`}>
          <span className={`font-heading font-bold uppercase tracking-[0.18em] ${feature ? "text-[0.7rem]" : "text-[0.58rem]"}`}>{month}</span>
          <span className={`font-heading font-extrabold leading-none ${feature ? "text-[2.4rem]" : "text-[1.7rem]"}`}>{day}</span>
          <span className={`mt-0.5 font-heading font-semibold text-brand-muted ${feature ? "text-[0.7rem]" : "text-[0.58rem]"}`}>{year}</span>
        </div>
        <span className={`grid place-items-center rounded-full bg-white/12 ring-1 ring-white/25 ${feature ? "size-14" : "size-11"}`}>
          <Icon size={feature ? 26 : 20} strokeWidth={1.8} className="text-brand-secondary" />
        </span>
      </div>

      <div className={feature ? "mt-10" : "mt-6"}>
        <p className={`mv-eyebrow text-brand-secondary ${feature ? "text-[0.66rem]" : "text-[0.56rem]"}`}>{event.category.name}</p>
        <p className={`mt-2 font-heading font-bold leading-[1.15] text-brand-white ${feature ? "text-[1.7rem] sm:text-[2rem]" : "line-clamp-3 text-[1.15rem]"}`}>{event.title}</p>
        <div className={`flex items-center gap-3 ${feature ? "mt-8" : "mt-4"}`}>
          <span className="rounded bg-brand-white px-2 py-1">
            <MedivueLogo className={feature ? "w-16! sm:w-16!" : "w-12! sm:w-12!"} />
          </span>
          <span className={`font-heading font-semibold uppercase tracking-[0.2em] text-brand-white/75 ${feature ? "text-[0.6rem]" : "text-[0.5rem]"}`}>Every step back to life</span>
        </div>
      </div>
    </div>
  );
}
