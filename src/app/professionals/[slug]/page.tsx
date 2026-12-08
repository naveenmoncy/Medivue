import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProfessionalProfile } from "@/components/features/professionals/ProfessionalProfile";
import { Container } from "@/components/ui/Container";
import { getProfessional } from "@/lib/professionals/api";

// Profiles come from the Medivue API, so there is no fixed list to prerender: each profile is
// rendered on its first visit from the cached API data (see src/lib/professionals/api.ts).

interface ProfessionalPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProfessionalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const professional = await getProfessional(slug);

  if (!professional) {
    return {
      title: "Healthcare Professional | Medivue",
      description: "Learn about Medivue’s healthcare professionals and explore the services they support.",
    };
  }

  const role = professional.designation ?? professional.discipline;
  return {
    title: `${professional.name}${role ? `, ${role}` : ""} | Medivue`,
    description:
      professional.summary ??
      `Profile of ${professional.name}${role ? `, ${role}` : ""} at Medivue: specialisations, qualifications, languages and clinics.`,
    ...(professional.isSample ? { robots: { index: false, follow: false } } : {}),
  };
}

export default function ProfessionalPage({ params }: ProfessionalPageProps) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfessionalContent params={params} />
    </Suspense>
  );
}

async function ProfessionalContent({ params }: ProfessionalPageProps) {
  const { slug } = await params;
  const professional = await getProfessional(slug);

  if (!professional) notFound();

  return <ProfessionalProfile professional={professional} />;
}

function ProfileSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading profile" className="animate-pulse">
      <section className="bg-brand-white">
        <Container className="grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-16">
          <div>
            <div className="h-3 w-48 rounded bg-brand-border/60" />
            <div className="mt-8 h-1 w-14 rounded bg-brand-secondary/50" />
            <div className="mt-5 h-3 w-40 rounded bg-brand-border/60" />
            <div className="mt-4 h-12 w-3/4 rounded bg-brand-border/60" />
            <div className="mt-6 h-5 w-full max-w-xl rounded bg-brand-border/60" />
            <div className="mt-8 flex gap-3">
              <div className="h-12 w-52 rounded-full bg-brand-border/60" />
              <div className="h-12 w-40 rounded-full bg-brand-border/40" />
            </div>
          </div>
          <div className="mx-auto aspect-[4/5] w-full max-w-[22rem] rounded-md bg-brand-border/40" />
        </Container>
      </section>
    </div>
  );
}
