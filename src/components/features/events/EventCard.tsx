import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MapPin, MonitorSmartphone } from "lucide-react";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { EventPoster } from "@/components/features/events/EventPoster";
import { formatDate, formatTimeRange, formatWeekday } from "@/lib/content/format";
import type { ScheduledEvent } from "@/lib/content/types";

export function eventVenueLabel(event: Pick<ScheduledEvent, "venue">) {
  const { name, city } = event.venue;
  return city ? `${name}, ${city}` : name;
}

// An event in a listing. The whole card links to the event page; the title carries the link text.
export function EventCard({ event }: { event: ScheduledEvent }) {
  const past = event.timing === "past";
  const VenueIcon = event.venue.online ? MonitorSmartphone : MapPin;

  return (
    <article className="mv-card mv-card-hover group relative flex w-full flex-col has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brand-primary">
      <div className={`relative aspect-[4/3] overflow-hidden ${past ? "saturate-[0.65]" : ""}`}>
        {event.image ? (
          <Image
            src={event.image.src}
            alt={event.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
            style={event.image.objectPosition ? { objectPosition: event.image.objectPosition } : undefined}
          />
        ) : (
          <EventPoster event={event} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="mv-eyebrow text-[0.62rem] text-brand-primary">{event.category.name}</p>
          {past ? <span className="rounded-full bg-brand-soft px-2.5 py-1 font-heading text-[0.6rem] font-bold uppercase tracking-[0.14em] text-brand-muted">Past event</span> : null}
          {event.isDemo ? <DemoBadge label="Demo event" /> : null}
        </div>
        <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-brand-primary">
          <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-brand-muted">{event.summary}</p>
        <ul className="mt-5 space-y-2 border-t border-brand-border pt-4 text-sm text-brand-text">
          <li className="flex items-start gap-2.5">
            <CalendarDays aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-brand-secondary" />
            <time dateTime={event.startsAt}>
              {formatWeekday(event.startsAt)}, {formatDate(event.startsAt)}
            </time>
          </li>
          <li className="flex items-start gap-2.5">
            <Clock3 aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-brand-secondary" />
            {formatTimeRange(event.startsAt, event.endsAt)}
          </li>
          <li className="flex items-start gap-2.5">
            <VenueIcon aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-brand-secondary" />
            {eventVenueLabel(event)}
          </li>
        </ul>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-5 font-heading text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-primary">
          {past ? "View event" : "Event details"}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
