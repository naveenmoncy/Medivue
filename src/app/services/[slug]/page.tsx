import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/features/services/ServicePageTemplate";
import { getServiceBySlug, services } from "@/data/services";
import { Container } from "@/components/ui/Container";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Healthcare Service | Medivue",
      description: "Explore healthcare and wellness services with Medivue.",
    };
  }

  return {
    title: `${service.name} | Medivue Healthcare & Wellness`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<ServicePageSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  return <ServicePageTemplate service={service} />;
}

function ServicePageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading healthcare service" className="animate-pulse">
      <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="h-4 w-48 rounded bg-brand-border/60" />
            <div className="mt-4 h-10 w-3/4 rounded bg-brand-border/60 sm:h-12" />
            <div className="mt-5 h-5 w-full max-w-xl rounded bg-brand-border/60" />
            <div className="mt-2 h-5 w-4/5 max-w-xl rounded bg-brand-border/60" />
            <div className="mt-7 flex gap-3">
              <div className="h-11 w-44 rounded-xl bg-brand-border/60" />
              <div className="h-11 w-36 rounded-xl bg-brand-border/60" />
            </div>
          </div>
          <div className="min-h-64 rounded-3xl bg-brand-border/40 sm:min-h-80" />
        </Container>
      </section>
      <section className="bg-brand-white py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="h-20 rounded-2xl bg-brand-border/30" />
          <div className="h-24 rounded-2xl bg-brand-border/30" />
        </Container>
      </section>
      <section className="bg-brand-soft py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="h-56 rounded-3xl bg-brand-white" />
          <div className="h-56 rounded-3xl bg-brand-white" />
        </Container>
      </section>
    </div>
  );
}
