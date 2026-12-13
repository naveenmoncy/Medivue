import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LocationPageTemplate } from "@/components/features/locations/LocationPageTemplate";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { getServiceArea, serviceAreaLabel, serviceAreas } from "@/data/locations";
import { hiddenRobots, pageMetadata } from "@/lib/seo/metadata";
import { areaServiceSchema, breadcrumbSchema, faqSchema, schemaGraph } from "@/lib/seo/schema";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

// Unknown slugs must answer with a real 404. Requiring the complete page to be static makes the first
// visit to an unlisted slug wait for its render instead of streaming the fallback shell first (which
// would lock the status at 200), so notFound() still sets the status. See ensureStatic in the Next.js docs.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return serviceAreas.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getServiceArea(slug);

  if (!area) {
    return { title: "Area not found", description: "Places in Kerala served by Medivue International.", robots: hiddenRobots };
  }

  return pageMetadata({ title: area.headline, description: area.summary, path: `/locations/${area.slug}` });
}

export default function LocationPage({ params }: LocationPageProps) {
  return (
    <Suspense fallback={<LocationPageSkeleton />}>
      <LocationPageContent params={params} />
    </Suspense>
  );
}

async function LocationPageContent({ params }: LocationPageProps) {
  const { slug } = await params;
  const area = getServiceArea(slug);

  if (!area) notFound();

  return (
    <>
      <JsonLd
        data={schemaGraph(
          areaServiceSchema(area),
          faqSchema(area.faqs),
          breadcrumbSchema([
            { name: "Areas We Serve", path: "/locations" },
            { name: serviceAreaLabel(area), path: `/locations/${area.slug}` },
          ]),
        )}
      />
      <LocationPageTemplate area={area} />
    </>
  );
}

function LocationPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading area information" className="animate-pulse">
      <section className="bg-brand-white">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
          <div>
            <div className="h-3 w-40 rounded bg-brand-border/60" />
            <div className="mt-6 h-1 w-14 rounded bg-brand-secondary/50" />
            <div className="mt-5 h-3 w-48 rounded bg-brand-border/60" />
            <div className="mt-4 h-10 w-3/4 rounded bg-brand-border/60 sm:h-12" />
            <div className="mt-5 h-5 w-full max-w-xl rounded bg-brand-border/60" />
            <div className="mt-2 h-5 w-4/5 max-w-xl rounded bg-brand-border/60" />
            <div className="mt-8 flex gap-3">
              <div className="h-12 w-48 rounded-full bg-brand-border/60" />
              <div className="h-12 w-40 rounded-full bg-brand-border/40" />
            </div>
          </div>
          <div className="relative aspect-[4/3] mv-slant-edge">
            <div className="absolute inset-0 bg-brand-border/40" />
          </div>
        </Container>
        <div aria-hidden="true" className="h-1.5 w-full bg-brand-border/60" />
      </section>
    </div>
  );
}
