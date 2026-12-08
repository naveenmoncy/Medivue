import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ProfessionalProfileDetail } from "@/components/professionals/ProfessionalProfileDetail";
import { getProfessionalBySlug, getPublishedProfessionalBySlug } from "@/data/professionals";

interface ProfessionalPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: ProfessionalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const professional = getPublishedProfessionalBySlug(slug);

  return {
    title: professional ? `${professional.fullName} | Medivue Professionals` : "Professional Profile | Medivue",
    description: professional?.biography || "View verified healthcare professional information from Medivue.",
  };
}

export default function ProfessionalPage({ params, searchParams }: ProfessionalPageProps) {
  return (
    <Suspense fallback={<ProfessionalPageFallback />}>
      <ProfessionalPageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ProfessionalPageContent({ params, searchParams }: ProfessionalPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const allowDevelopmentPreview =
    process.env.NODE_ENV === "development" && query.preview === "1";
  const previewVariant = query.minimal === "1" ? "minimal" : "full";
  const professional = getProfessionalBySlug(slug, allowDevelopmentPreview, previewVariant);

  if (!professional) notFound();

  return (
    <ProfessionalProfileDetail
      professional={professional}
      isDemonstration={professional.id.startsWith("demonstration-") && allowDevelopmentPreview}
    />
  );
}

function ProfessionalPageFallback() {
  return (
    <div aria-busy="true" aria-label="Loading professional profile" className="animate-pulse">
      <section className="bg-brand-soft py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div className="aspect-[4/3] rounded-3xl bg-brand-border/40 lg:aspect-[4/5]" />
          <div className="space-y-4 py-4">
            <div className="h-5 w-40 rounded bg-brand-border/60" />
            <div className="h-12 w-3/4 rounded bg-brand-border/60" />
            <div className="h-5 w-1/2 rounded bg-brand-border/60" />
            <div className="h-11 w-48 rounded-xl bg-brand-border/60" />
          </div>
        </Container>
      </section>
    </div>
  );
}
