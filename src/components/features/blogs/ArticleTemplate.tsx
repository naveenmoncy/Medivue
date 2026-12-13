import Link from "next/link";
import { BadgeCheck, CalendarDays, Clock3, FileClock, Tag, UserRound, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleBody } from "@/components/features/blogs/ArticleBody";
import { ArticleCard } from "@/components/features/blogs/ArticleCard";
import { MedicalDisclaimer } from "@/components/features/blogs/MedicalDisclaimer";
import { ShareButtons } from "@/components/features/blogs/ShareButtons";
import { formatDate } from "@/lib/content/format";
import type { BlogArticle } from "@/lib/content/types";
import { reveal } from "@/lib/motion";

// The reusable layout for every patient education article: banner with the featured image, the
// article body beside a sharing and article-information panel, the medical disclaimer, and
// related articles.
export function ArticleTemplate({ article, related }: { article: BlogArticle; related: BlogArticle[] }) {
  const reviewed = article.review.status === "reviewed";
  const facts: { label: string; value: string; Icon: LucideIcon; dateTime?: string }[] = [
    { label: "Author", value: article.author.isPlaceholder ? `${article.author.name} (${article.author.role ?? "author to be confirmed"})` : [article.author.name, article.author.role].filter(Boolean).join(", "), Icon: UserRound },
    { label: "Published", value: formatDate(article.publishedAt), Icon: CalendarDays, dateTime: article.publishedAt },
    ...(article.updatedAt ? [{ label: "Updated", value: formatDate(article.updatedAt), Icon: CalendarDays, dateTime: article.updatedAt }] : []),
    { label: "Reading time", value: `${article.readingMinutes} minutes`, Icon: Clock3 },
    {
      label: "Clinical review",
      value: reviewed ? `Reviewed${article.review.reviewer ? ` by ${article.review.reviewer}` : ""}${article.review.reviewedAt ? ` on ${formatDate(article.review.reviewedAt)}` : ""}` : "Awaiting review by a qualified Medivue professional",
      Icon: reviewed ? BadgeCheck : FileClock,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={article.category.name}
        crumb={article.title}
        parent={{ label: "Blog", href: "/blogs" }}
        title={article.title}
        description={article.excerpt}
        image={{ ...article.image, caption: article.image.credit ? `${article.image.credit}; it does not show Medivue staff or patients.` : undefined }}
      >
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-brand-muted">
          <span className="inline-flex items-center gap-1.5">
            <UserRound aria-hidden="true" size={16} className="text-brand-secondary" />
            {article.author.name}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" size={16} className="text-brand-secondary" />
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 aria-hidden="true" size={16} className="text-brand-secondary" />
            {article.readingMinutes} min read
          </span>
        </p>
        {article.isDemo ? (
          <Notice surface="white" title="Demonstration article" className="mt-6 max-w-2xl">
            <DemoBadge label="Demo article" className="mb-2" />
            <span className="block">
              This sample shows how Medivue’s patient education articles will look. It has not yet been reviewed or approved by a Medivue clinician.
            </span>
          </Notice>
        ) : null}
      </PageHero>

      <Section tone="white" aria-label="Article">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-16">
          <div className="min-w-0 max-w-[46rem]">
            <ArticleBody blocks={article.body} />
            {article.tags?.length ? (
              <ul aria-label="Topics" className="mt-10 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
            <MedicalDisclaimer className="mt-10" />
          </div>

          <aside aria-label="About this article" className="self-start lg:sticky lg:top-28">
            <div className="mv-card mv-card-soft p-6 pt-8">
              <h2 className="font-heading text-lg font-bold text-brand-primary">Share this article</h2>
              <div className="mt-4">
                <ShareButtons title={article.title} />
              </div>
            </div>
            <div className="mv-card mt-5 p-6 pt-8">
              <h2 className="font-heading text-lg font-bold text-brand-primary">About this article</h2>
              <dl className="mt-4 space-y-3.5">
                {facts.map(({ label, value, Icon, dateTime }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-secondary" />
                    <div className="min-w-0">
                      <dt className="mv-eyebrow text-[0.58rem] text-brand-muted">{label}</dt>
                      <dd className="mt-0.5 text-sm leading-6 text-brand-text">{dateTime ? <time dateTime={dateTime}>{value}</time> : value}</dd>
                    </div>
                  </div>
                ))}
                <div className="flex items-start gap-3">
                  <Tag aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-secondary" />
                  <div className="min-w-0">
                    <dt className="mv-eyebrow text-[0.58rem] text-brand-muted">Category</dt>
                    <dd className="mt-0.5 text-sm leading-6">
                      <Link href={`/blogs?category=${article.category.slug}`} className="font-semibold text-brand-primary underline-offset-4 hover:underline">
                        {article.category.name}
                      </Link>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>
        </Container>
      </Section>

      {related.length ? (
        <Section tone="soft" watermark aria-labelledby="related-articles-title">
          <Container>
            <SectionHeading level="h2" id="related-articles-title" subtitle="Keep reading" title="Related articles" />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <li key={item.id} {...reveal("up", index)} className="flex">
                  <ArticleCard article={item} />
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Button href="/blogs" variant="outline">
                All articles
              </Button>
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        eyebrow="Questions about your health?"
        title="Speak with the Medivue team"
        description="Every person is different. Request an appointment for advice that suits your own health and goals."
      />
    </>
  );
}
