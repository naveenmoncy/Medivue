import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClinicDetailTemplate } from "@/components/features/clinics/ClinicDetailTemplate";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { clinics, getClinicBySlug } from "@/data/clinics";
import { getClinicMedia } from "@/lib/content/api";
import { hiddenRobots, pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, clinicSchema, schemaGraph } from "@/lib/seo/schema";

interface ClinicPageProps {
  params: Promise<{ slug: string }>;
}

// Unknown slugs must answer with a real 404. Requiring the complete page to be static makes the first
// visit to an unlisted slug wait for its render instead of streaming the fallback shell first (which
// would lock the status at 200), so notFound() still sets the status. See ensureStatic in the Next.js docs.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return clinics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ClinicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const clinic = getClinicBySlug(slug);

  if (!clinic) {
    return { title: "Clinic not found", description: "Medivue Physiotherapy clinic information from Medivue International.", robots: hiddenRobots };
  }

  return pageMetadata({
    title: clinic.name,
    description: `${clinic.description ?? "A Medivue Physiotherapy clinic of Medivue International."} Location in ${clinic.city}, contact details and how to book.`,
    path: `/clinics/${clinic.slug}`,
  });
}

export default function ClinicDetailPage({ params }: ClinicPageProps) {
  return (
    <Suspense fallback={<ClinicPageSkeleton />}>
      <ClinicDetailContent params={params} />
    </Suspense>
  );
}

async function ClinicDetailContent({ params }: ClinicPageProps) {
  const { slug } = await params;
  const clinic = getClinicBySlug(slug);

  if (!clinic) notFound();

  // Clinic video and gallery from the content provider (Phase 10); null when there is none.
  const media = await getClinicMedia(clinic.slug);
  return (
    <>
      <JsonLd
        data={schemaGraph(
          clinicSchema(clinic),
          breadcrumbSchema([
            { name: "Our Clinics", path: "/clinics" },
            { name: clinic.name, path: `/clinics/${clinic.slug}` },
          ]),
        )}
      />
      <ClinicDetailTemplate clinic={clinic} media={media} />
    </>
  );
}

function ClinicPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading clinic information" className="animate-pulse">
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
      <section className="bg-brand-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="h-20 rounded-md bg-brand-border/30" />
          <div className="h-24 rounded-md bg-brand-border/30" />
        </Container>
      </section>
    </div>
  );
}
