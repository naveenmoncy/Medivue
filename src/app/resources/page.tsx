import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { resourceCategories } from "@/data/resources";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Health and Wellness Resources | Medivue",
  description: "Explore Medivue’s planned health and wellness education categories.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Learn and explore" crumb="Resources" title="Health and Wellness Resources" description="A future home for clear, responsible health and wellness information from Medivue.">
        <p className="max-w-2xl rounded-2xl border-l-4 border-brand-secondary bg-brand-white p-5 text-sm leading-6 text-brand-muted">Detailed educational resources are being prepared. Content will be published after review by qualified Medivue professionals. This page does not provide individual medical advice.</p>
      </PageHero>
      <section className="bg-brand-white py-12 sm:py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resourceCategories.map((category) => (
              <article key={category.title} className="overflow-hidden rounded-2xl border border-brand-border bg-brand-white">
                <div className="relative aspect-[16/10] bg-brand-soft">
                  <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
                <div className="flex h-full flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-primary">Resource category</p>
                  <h2 className="mt-2 text-xl font-bold text-brand-primary">{category.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{category.description}</p>
                  <p className="mt-5 flex items-center gap-2 border-t border-brand-border pt-4 text-sm font-medium text-brand-muted"><BookOpenCheck aria-hidden="true" className="shrink-0 text-brand-primary" size={18} />Articles are being prepared</p>
                  <p className="mt-3 text-xs text-brand-muted">Illustrative image; it does not identify Medivue staff or patients.</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/services">Explore services <ArrowRight aria-hidden="true" className="ml-2" size={16} /></Button>
            <Button href="/contact" variant="outline">Contact Medivue</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
