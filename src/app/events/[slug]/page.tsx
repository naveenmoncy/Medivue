import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { EventDetail } from "@/components/features/events/EventDetail";
import { getEvent, getEventsOverview, getOtherEvents } from "@/lib/content/api";
import { demoRobots, hiddenRobots, pageMetadata } from "@/lib/seo/metadata";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

// Cache Components needs at least one entry; with no events the placeholder slug simply 404s.
const NO_EVENTS = "__no-events__";

// Unknown slugs must answer with a real 404. Requiring the complete page to be static makes the first
// visit to an unlisted slug wait for its render instead of streaming the fallback shell first (which
// would lock the status at 200), so notFound() still sets the status. See ensureStatic in the Next.js docs.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const { upcoming, past } = await getEventsOverview();
  const slugs = [...upcoming, ...past].map(({ slug }) => ({ slug }));
  return slugs.length ? slugs : [{ slug: NO_EVENTS }];
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    return { title: "Event not found", description: "Events and workshops from Medivue International.", robots: hiddenRobots };
  }

  const { image } = event;
  return pageMetadata({
    title: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    image: image ? { url: image.src, alt: image.alt, width: image.width, height: image.height } : undefined,
    // Demonstration events are never offered to search engines.
    robots: event.isDemo ? demoRobots : undefined,
  });
}

export default function EventPage({ params }: EventPageProps) {
  return (
    <Suspense fallback={<EventPageSkeleton />}>
      <EventContent params={params} />
    </Suspense>
  );
}

async function EventContent({ params }: EventPageProps) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const otherEvents = await getOtherEvents(slug);
  return <EventDetail event={event} otherEvents={otherEvents} />;
}

function EventPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading event" className="animate-pulse">
      <section className="bg-brand-white">
        <Container className="grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-16">
          <div>
            <div className="h-3 w-48 rounded bg-brand-border/60" />
            <div className="mt-8 h-1 w-14 rounded bg-brand-secondary/50" />
            <div className="mt-5 h-3 w-40 rounded bg-brand-border/60" />
            <div className="mt-4 h-12 w-3/4 rounded bg-brand-border/60" />
            <div className="mt-6 h-5 w-full max-w-xl rounded bg-brand-border/60" />
            <div className="mt-8 h-12 w-56 rounded-full bg-brand-border/60" />
          </div>
          <div className="mx-auto aspect-[4/5] w-full max-w-sm rounded-md bg-brand-border/40" />
        </Container>
      </section>
    </div>
  );
}
