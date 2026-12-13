import Image from "next/image";
import { CalendarDays, Check, Clock3, ExternalLink, MapPin, MonitorSmartphone, Tag, Ticket, type LucideIcon } from "lucide-react";
import { Button, getButtonClassName } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard, eventVenueLabel } from "@/components/features/events/EventCard";
import { EventPoster } from "@/components/features/events/EventPoster";
import { formatDate, formatTimeRange, formatWeekday } from "@/lib/content/format";
import type { ScheduledEvent } from "@/lib/content/types";
import { reveal } from "@/lib/motion";

const registrationLabels: Record<ScheduledEvent["registration"]["status"], string> = {
  open: "Registration open",
  closed: "Registration closed",
  "not-available": "Registration not open",
};

/** The registration or enquiry control. It links out only when Medivue has supplied a real, approved link. */
function RegistrationControl({ event }: { event: ScheduledEvent }) {
  const { status, url, note } = event.registration;
  const noteId = `registration-note-${event.id}`;

  if (status === "open" && url && !event.isDemo) {
    return (
      <div>
        <a href={url} target="_blank" rel="noreferrer" className={getButtonClassName("primary")}>
          Register or enquire <ExternalLink aria-hidden="true" size={16} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        {note ? <p className="mt-2 text-sm text-brand-muted">{note}</p> : null}
      </div>
    );
  }

  return (
    <div>
      <button type="button" disabled aria-describedby={noteId} className={getButtonClassName("primary")}>
        <Ticket aria-hidden="true" size={16} />
        {event.timing === "past" ? "This event has ended" : registrationLabels[status]}
      </button>
      <p id={noteId} className="mt-2 text-sm text-brand-muted">
        {note ?? (event.timing === "past" ? "This event has already taken place." : "Registration details will be shared when they are confirmed.")}
      </p>
    </div>
  );
}

// An event's own page: banner with the poster or photo, details and registration, the full
// description, and other events to explore.
export function EventDetail({ event, otherEvents }: { event: ScheduledEvent; otherEvents: ScheduledEvent[] }) {
  const past = event.timing === "past";
  const VenueIcon = event.venue.online ? MonitorSmartphone : MapPin;
  const details: { label: string; value: string; Icon: LucideIcon; dateTime?: string }[] = [
    { label: "Date", value: `${formatWeekday(event.startsAt)}, ${formatDate(event.startsAt)}`, Icon: CalendarDays, dateTime: event.startsAt },
    { label: "Time", value: formatTimeRange(event.startsAt, event.endsAt), Icon: Clock3 },
    { label: event.venue.online ? "Where" : "Venue", value: [eventVenueLabel(event), event.venue.address].filter(Boolean).join(" · "), Icon: VenueIcon },
    { label: "Category", value: event.category.name, Icon: Tag },
    { label: "Registration", value: past ? "This event has ended" : registrationLabels[event.registration.status], Icon: Ticket },
  ];

  return (
    <>
      <PageHero
        eyebrow={event.category.name}
        crumb={event.title}
        parent={{ label: "Events", href: "/events" }}
        title={event.title}
        description={event.summary}
        aside={
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
            <div aria-hidden="true" className="mv-frame absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5">
              <div className="mv-tint h-full" />
            </div>
            <div className="mv-frame absolute inset-0">
              {event.image ? (
                <Image src={event.image.src} alt={event.image.alt} fill preload sizes="(max-width: 1024px) 90vw, 24rem" className="object-cover" style={event.image.objectPosition ? { objectPosition: event.image.objectPosition } : undefined} />
              ) : (
                <EventPoster event={event} size="feature" />
              )}
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 font-heading text-[0.62rem] font-bold uppercase tracking-[0.14em] ${past ? "bg-brand-soft text-brand-muted" : "bg-brand-primary text-brand-white"}`}>
            {past ? "Past event" : "Upcoming event"}
          </span>
          {event.isDemo ? <DemoBadge label="Demonstration event" /> : null}
        </div>
        <p className="mt-5 flex items-start gap-2.5 text-base font-semibold text-brand-primary sm:text-lg">
          <CalendarDays aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-brand-secondary" />
          <time dateTime={event.startsAt}>
            {formatWeekday(event.startsAt)}, {formatDate(event.startsAt)} · {formatTimeRange(event.startsAt, event.endsAt)}
          </time>
        </p>
        <p className="mt-2 flex items-start gap-2.5 text-base text-brand-text">
          <VenueIcon aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-brand-secondary" />
          {eventVenueLabel(event)}
        </p>
        {event.isDemo ? (
          <Notice surface="white" title="This is a demonstration event" className="mt-6 max-w-2xl">
            It shows how a Medivue event page will look. It is not a real Medivue event, it is not scheduled, and registration is not available.
          </Notice>
        ) : null}
        <div className="mt-7">
          <RegistrationControl event={event} />
        </div>
      </PageHero>

      <Section tone="white" aria-labelledby="event-about-title">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <div {...reveal("up")}>
            <span aria-hidden="true" className="mv-rule mb-5" />
            <h2 id="event-about-title" className="text-[1.9rem] font-bold leading-[1.12] text-brand-primary sm:text-4xl">
              About this event
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-brand-text sm:text-lg sm:leading-8">
              {event.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {event.highlights?.length ? (
              <>
                <h3 className="mt-10 font-heading text-xl font-bold text-brand-primary">What to expect</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {event.highlights.map((highlight) => (
                    <li key={highlight} className="mv-card flex items-start gap-3 p-4 text-sm leading-6 text-brand-text">
                      <Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <aside {...reveal("up", 1)} aria-labelledby="event-details-title" className="self-start lg:sticky lg:top-28">
            <div className="mv-card mv-card-soft p-6 pt-8 sm:p-7 sm:pt-9">
              <h2 id="event-details-title" className="font-heading text-xl font-bold text-brand-primary">
                Event details
              </h2>
              <dl className="mt-5 space-y-4">
                {details.map(({ label, value, Icon, dateTime }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <IconTile Icon={Icon} size="sm" tone="white" />
                    <div className="min-w-0">
                      <dt className="mv-eyebrow text-[0.6rem] text-brand-muted">{label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold leading-6 text-brand-text">{dateTime ? <time dateTime={dateTime}>{value}</time> : value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-6 border-t border-brand-border pt-5">
                <p className="text-sm leading-6 text-brand-muted">Questions about Medivue events?</p>
                <Button href="/contact" variant="outline" className="mt-3 w-full">
                  Contact Medivue
                </Button>
              </div>
            </div>
          </aside>
        </Container>
      </Section>

      {otherEvents.length ? (
        <Section tone="soft" watermark aria-labelledby="more-events-title">
          <Container>
            <SectionHeading level="h2" id="more-events-title" subtitle="Explore" title="More events" />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherEvents.map((item) => (
                <li key={item.id} className="flex">
                  <EventCard event={item} />
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Button href="/events" variant="outline">
                All events
              </Button>
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        eyebrow="Take your first step today."
        title="Talk to the Medivue team"
        description="Have a question about your health or about Medivue services? Contact the team or request an appointment."
      />
    </>
  );
}
