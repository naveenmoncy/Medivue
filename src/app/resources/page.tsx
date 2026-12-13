import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, CalendarDays, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { resourceCategories } from "@/data/resources";
import { reveal } from "@/lib/motion";
import { siteImages } from "@/data/images";
import { getArticlesOverview } from "@/lib/content/api";

export const metadata: Metadata = pageMetadata({
  title: "Health and Wellness Resources",
  description: "Patient education articles, events and health and wellness topics from Medivue International.",
  path: "/resources",
});

export default async function ResourcesPage() {
  const { articles, source } = await getArticlesOverview();
  const articleCount = (slug: string) => articles.filter((article) => article.category.slug === slug).length;

  return (
    <>
      <PageHero
        eyebrow="Learn and explore"
        crumb="Resources"
        title="Health and Wellness Resources"
        description="Clear, trustworthy guidance on movement, recovery and healthy living from the Medivue team."
        image={{ ...siteImages.tableExerciseGuidance, caption: "Illustrative stock photos." }}
        secondaryImage={siteImages.nutrition}
      >
        <Notice surface="white" className="max-w-2xl">
          {source === "demo"
            ? "The blog currently shows demonstration articles. Medivue’s own articles will be published after review by qualified Medivue professionals. This page does not provide individual medical advice."
            : "Articles are being prepared and will be published after review by qualified Medivue professionals. This page does not provide individual medical advice."}
        </Notice>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href="/blogs">
            <Newspaper aria-hidden="true" size={17} />
            Patient Education Blog
          </Button>
          <Button href="/events" variant="outline">
            <CalendarDays aria-hidden="true" size={17} />
            Events
          </Button>
        </div>
      </PageHero>

      <Section tone="white">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resourceCategories.map((category, index) => (
              <article key={category.slug} {...reveal("up", index % 3)} className="mv-card mv-card-hover flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden mv-slant-edge">
                  <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Resource category {String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-xl font-bold text-brand-primary">{category.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{category.description}</p>
                  {articleCount(category.slug) ? (
                    <Link
                      href={`/blogs?category=${category.slug}`}
                      className="group mt-auto flex min-h-11 items-center gap-2 border-t border-brand-border pt-4 font-heading text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    >
                      <BookOpenCheck aria-hidden="true" className="shrink-0" size={18} />
                      Read {articleCount(category.slug)} {articleCount(category.slug) === 1 ? "article" : "articles"}
                      <span className="sr-only"> about {category.title}</span>
                      <ArrowRight aria-hidden="true" size={15} className="ml-auto transition-transform group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    <p className="mt-auto flex items-center gap-2 border-t border-brand-border pt-4 text-sm font-medium text-brand-muted">
                      <BookOpenCheck aria-hidden="true" className="shrink-0 text-brand-primary" size={18} />
                      Articles are being prepared
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-brand-muted">Illustrative images; they do not identify Medivue staff or patients.</p>
        </Container>
      </Section>

      <CtaBand
        eyebrow="While resources are prepared"
        title="Explore Medivue services"
        description="Browse the service categories or contact Medivue for more information about care options."
      >
        <Button href="/services" variant="secondary">
          Explore Services
        </Button>
        <Button href="/contact" variant="light">
          Contact Medivue
        </Button>
      </CtaBand>
    </>
  );
}
