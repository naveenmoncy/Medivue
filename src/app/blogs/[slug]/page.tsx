import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ArticleTemplate } from "@/components/features/blogs/ArticleTemplate";
import { getArticle, getArticlesOverview, getRelatedArticles } from "@/lib/content/api";
import { demoRobots, hiddenRobots, pageMetadata } from "@/lib/seo/metadata";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Cache Components needs at least one entry; with no articles the placeholder slug simply 404s.
const NO_ARTICLES = "__no-articles__";

// Unknown slugs must answer with a real 404. Requiring the complete page to be static makes the first
// visit to an unlisted slug wait for its render instead of streaming the fallback shell first (which
// would lock the status at 200), so notFound() still sets the status. See ensureStatic in the Next.js docs.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const { articles } = await getArticlesOverview();
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: NO_ARTICLES }];
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return { title: "Article not found", description: "Patient education articles from Medivue International.", robots: hiddenRobots };
  }

  const { image } = article;
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blogs/${article.slug}`,
    image: image ? { url: image.src, alt: image.alt, width: image.width, height: image.height } : undefined,
    article: {
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category.name,
      authors: article.author.isPlaceholder ? undefined : [article.author.name],
    },
    // Demonstration articles are never offered to search engines.
    robots: article.isDemo ? demoRobots : undefined,
  });
}

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article);
  return <ArticleTemplate article={article} related={related} />;
}

function ArticleSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article" className="animate-pulse">
      <section className="bg-brand-white">
        <Container className="grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-16">
          <div>
            <div className="h-3 w-48 rounded bg-brand-border/60" />
            <div className="mt-8 h-1 w-14 rounded bg-brand-secondary/50" />
            <div className="mt-5 h-3 w-40 rounded bg-brand-border/60" />
            <div className="mt-4 h-12 w-full rounded bg-brand-border/60" />
            <div className="mt-3 h-12 w-2/3 rounded bg-brand-border/60" />
            <div className="mt-6 h-5 w-full max-w-xl rounded bg-brand-border/60" />
          </div>
          <div className="aspect-[4/3] w-full rounded-md bg-brand-border/40" />
        </Container>
      </section>
    </div>
  );
}
