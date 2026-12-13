import type { Metadata } from "next";
import { CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CollectionBrowser, type CollectionItem } from "@/components/ui/CollectionBrowser";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { EventCard } from "@/components/features/events/EventCard";
import { EventPoster } from "@/components/features/events/EventPoster";
import { getEventsOverview } from "@/lib/content/api";
import type { ScheduledEvent } from "@/lib/content/types";
import { canonical, demoRobots, openGraph } from "@/lib/seo";

const title = "Events and Workshops | Medivue";
const description = "Health awareness programmes, practical workshops and community events from Medivue International Rehab Centre.";

export async function generateMetadata(): Promise<Metadata> {
  const { source } = await getEventsOverview();
  return {
    title,
    description,
    openGraph: openGraph({ title, description, path: "/events" }),
    alternates: canonical("/events"),
    // Demonstration events are never offered to search engines.
    ...(source === "demo" ? { robots: demoRobots } : {}),
  };
}

const toItem = (event: ScheduledEvent): CollectionItem => ({
  id: event.id,
  category: event.category.slug,
  keywords: [event.title, event.summary, event.category.name, event.venue.name].join(" "),
  content: <EventCard event={event} />,
});

export default async function EventsPage() {
  const { upcoming, past, categories, source } = await getEventsOverview();
  const hasEvents = upcoming.length + past.length > 0;
  const posterEvent = upcoming[0] ?? past[0];

  return (
    <>
      <PageHero
        eyebrow="Events and workshops"
        crumb="Events"
        parent={{ label: "Resources", href: "/resources" }}
        title="Events and Workshops"
        description="Awareness programmes, practical workshops and community events that help people understand their health and stay active."
        aside={
          posterEvent ? (
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
              <div aria-hidden="true" className="mv-frame absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5">
                <div className="mv-tint h-full" />
              </div>
              <div className="mv-frame absolute inset-0">
                <EventPoster event={posterEvent} size="feature" />
              </div>
            </div>
          ) : undefined
        }
      >
        {source === "demo" ? (
          <Notice surface="white" title="Demonstration events" className="max-w-2xl">
            The events on this page are examples that show how Medivue events will be listed. They are not real Medivue events: none is scheduled and registration is not open.
          </Notice>
        ) : null}
        {source === "error" ? (
          <Notice surface="white" title="Events are temporarily unavailable" className="max-w-2xl">
            We could not load the events list just now. Please try again shortly, or contact Medivue for information about upcoming events.
          </Notice>
        ) : null}
      </PageHero>

      <Section tone="white" aria-label="Event listings">
        <Container>
          {hasEvents ? (
            <CollectionBrowser
              label="Filter events by category"
              categories={categories}
              noun={{ one: "event", many: "events" }}
              groups={[
                { id: "upcoming", title: "Upcoming events", emptyText: "No upcoming events are listed at the moment. Please check back soon.", items: upcoming.map(toItem) },
                { id: "past", title: "Past events", emptyText: "Past events will be listed here.", items: past.map(toItem) },
              ]}
            />
          ) : (
            <div className="mv-card mv-card-soft mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-14 text-center">
              <IconTile Icon={CalendarX2} tone="primary" />
              <h2 className="font-heading text-2xl font-bold text-brand-primary">No events are listed at the moment</h2>
              <p className="max-w-md text-sm leading-6 text-brand-muted">New awareness programmes and workshops will appear here when they are announced.</p>
              <Button href="/contact" variant="outline" className="mt-2">
                Contact Medivue
              </Button>
            </div>
          )}
        </Container>
      </Section>

      <CtaBand
        eyebrow="Stay informed"
        title="Ask about upcoming events"
        description="Contact Medivue to ask about future awareness programmes and workshops, or read our patient education articles."
      >
        <Button href="/contact" variant="secondary">
          Contact Medivue
        </Button>
        <Button href="/blogs" variant="light">
          Read the Blog
        </Button>
      </CtaBand>
    </>
  );
}
