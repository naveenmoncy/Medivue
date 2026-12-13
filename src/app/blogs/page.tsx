import type { Metadata } from "next";
import { Suspense } from "react";
import { BookOpenText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CollectionBrowserFallback, UrlCollectionBrowser, type CollectionItem } from "@/components/ui/CollectionBrowser";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ArticleCard } from "@/components/features/blogs/ArticleCard";
import { FeaturedArticle } from "@/components/features/blogs/FeaturedArticle";
import { MedicalDisclaimer } from "@/components/features/blogs/MedicalDisclaimer";
import { getArticlesOverview } from "@/lib/content/api";
import { canonical, demoRobots, openGraph } from "@/lib/seo";

const title = "Patient Education Blog | Medivue";
const description = "Clear, practical articles on women’s health, back pain, posture, rehabilitation, fitness, nutrition and healthy ageing from Medivue.";

export async function generateMetadata(): Promise<Metadata> {
  const { source } = await getArticlesOverview();
  return {
    title,
    description,
    openGraph: openGraph({ title, description, path: "/blogs" }),
    alternates: canonical("/blogs"),
    // Demonstration articles are never offered to search engines.
    ...(source === "demo" ? { robots: demoRobots } : {}),
  };
}

export default async function BlogsPage() {
  const { articles, featured, categories, source } = await getArticlesOverview();
  const items: CollectionItem[] = articles.map((article) => ({
    id: article.id,
    category: article.category.slug,
    keywords: [article.title, article.excerpt, article.category.name, ...(article.tags ?? [])].join(" "),
    content: <ArticleCard article={article} />,
    // The featured article leads the page, so the unfiltered list starts with the others.
    hideWhenUnfiltered: article.slug === featured?.slug,
  }));
  const browserProps = {
    label: "Filter articles by category",
    categories,
    noun: { one: "article", many: "articles" },
    search: { label: "Search articles", placeholder: "For example: back pain" },
    hiddenItemsNote: "The featured article is shown above.",
    groups: [{ id: "articles", emptyText: "More articles will be published soon.", items }],
  };

  return (
    <>
      <PageHero
        eyebrow="Patient education"
        crumb="Blog"
        parent={{ label: "Resources", href: "/resources" }}
        title="Patient Education Blog"
        description="Clear, practical information on movement, recovery and healthy living, to help you understand your health and know when to seek care."
      >
        {source === "demo" ? (
          <Notice surface="white" title="Demonstration articles" className="max-w-2xl">
            These sample articles show how Medivue’s blog will look. They are general health information and have not yet been reviewed by Medivue clinicians; real articles will be published only after that review.
          </Notice>
        ) : null}
        {source === "error" ? (
          <Notice surface="white" title="Articles are temporarily unavailable" className="max-w-2xl">
            We could not load the articles just now. Please try again shortly.
          </Notice>
        ) : null}
      </PageHero>

      {featured ? (
        <Section tone="white" padding="compact" aria-label="Featured article" className="pt-14 sm:pt-16">
          <Container>
            <FeaturedArticle article={featured} />
          </Container>
        </Section>
      ) : null}

      <Section tone="white" aria-labelledby="all-articles-title" className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          {articles.length ? (
            <>
              <h2 id="all-articles-title" className="mb-8 flex items-center gap-3 font-heading text-2xl font-bold text-brand-primary sm:text-[1.75rem]">
                <span aria-hidden="true" className="h-6 w-1 -skew-x-12 bg-brand-secondary" />
                All articles
              </h2>
              <Suspense fallback={<CollectionBrowserFallback {...browserProps} />}>
                <UrlCollectionBrowser {...browserProps} />
              </Suspense>
            </>
          ) : (
            <div className="mv-card mv-card-soft mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-14 text-center">
              <IconTile Icon={BookOpenText} tone="primary" />
              <h2 id="all-articles-title" className="font-heading text-2xl font-bold text-brand-primary">Articles are being prepared</h2>
              <p className="max-w-md text-sm leading-6 text-brand-muted">Patient education articles will be published here after review by qualified Medivue professionals.</p>
              <Button href="/services" variant="outline" className="mt-2">
                Explore Services
              </Button>
            </div>
          )}
          <MedicalDisclaimer className="mt-14" />
        </Container>
      </Section>

      <CtaBand
        eyebrow="Learn and explore"
        title="Join us at an event"
        description="Awareness programmes and workshops are another way to learn about your health with the Medivue team."
      >
        <Button href="/events" variant="secondary">
          View Events
        </Button>
        <Button href="/contact" variant="light">
          Contact Medivue
        </Button>
      </CtaBand>
    </>
  );
}
