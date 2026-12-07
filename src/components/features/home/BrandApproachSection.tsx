import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging, medivueApproach, servicePillars } from "@/data/brand";

export function BrandApproachSection() {
  return (
    <section className="bg-brand-soft py-16 sm:py-20">
      <Container>
        <SectionHeading level="h2" subtitle="The Medivue Approach" title={brandMessaging.positioning} description="Personalised care and rehabilitation grounded in four principles." />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {medivueApproach.map((item) => <article key={item.title} className="rounded-2xl border border-brand-border bg-brand-white p-5"><h3 className="text-xl font-semibold text-brand-primary">{item.title}</h3><p className="mt-2 text-sm leading-6 text-brand-muted">{item.description}</p></article>)}
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((pillar) => <article key={pillar.slug} className="overflow-hidden rounded-2xl border border-brand-border bg-brand-white"><Image src={pillar.image} alt={pillar.alt} width={600} height={360} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="aspect-[16/9] w-full object-cover"/><h3 className="p-4 font-semibold text-brand-text">{pillar.title}</h3></article>)}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg font-semibold leading-7 text-brand-primary">{brandMessaging.promise}</p>
      </Container>
    </section>
  );
}
