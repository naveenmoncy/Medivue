import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClinicDetailTemplate } from "@/components/features/clinics/ClinicDetailTemplate";
import { Container } from "@/components/ui/Container";
import { getClinicBySlug } from "@/data/clinics";

interface ClinicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ClinicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const clinic = getClinicBySlug(slug);

  if (!clinic) {
    return {
      title: "Clinic Information | Medivue",
      description: "Explore verified clinic information from Medivue.",
    };
  }

  return {
    title: `${clinic.name} | Medivue Clinics`,
    description: clinic.description || `Clinic information for ${clinic.name} in ${clinic.city}.`,
  };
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

  return <ClinicDetailTemplate clinic={clinic} />;
}

function ClinicPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading clinic information" className="animate-pulse">
      <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="h-4 w-36 rounded bg-brand-border/60" />
            <div className="mt-4 h-10 w-3/4 rounded bg-brand-border/60 sm:h-12" />
            <div className="mt-5 h-5 w-2/3 rounded bg-brand-border/60" />
            <div className="mt-7 h-11 w-44 rounded-xl bg-brand-border/60" />
          </div>
          <div className="min-h-64 rounded-3xl bg-brand-border/40 sm:min-h-80" />
        </Container>
      </section>
      <section className="bg-brand-white py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="h-48 rounded-2xl bg-brand-border/30" />
          <div className="h-48 rounded-2xl bg-brand-border/30" />
        </Container>
      </section>
    </div>
  );
}
