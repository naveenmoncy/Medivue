import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { formatDate } from "@/lib/content/format";
import type { BlogArticle } from "@/lib/content/types";

// An article in a listing. The whole card links to the article; the title carries the link text.
export function ArticleCard({ article, headingLevel = "h3" }: { article: BlogArticle; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="mv-card mv-card-hover group relative flex w-full flex-col has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brand-primary">
      <div className="relative aspect-[16/10] overflow-hidden mv-slant-edge">
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          style={article.image.objectPosition ? { objectPosition: article.image.objectPosition } : undefined}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="mv-eyebrow text-[0.62rem] text-brand-primary">{article.category.name}</p>
          {article.isDemo ? <DemoBadge label="Demo article" /> : null}
        </div>
        <Heading className="mt-3 font-heading text-xl font-bold leading-snug text-brand-primary">
          <Link href={`/blogs/${article.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
            {article.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-brand-muted">{article.excerpt}</p>
        <p className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-brand-border pt-4 text-xs font-semibold text-brand-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" size={15} className="text-brand-secondary" />
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 aria-hidden="true" size={15} className="text-brand-secondary" />
            {article.readingMinutes} min read
          </span>
          <ArrowRight aria-hidden="true" size={16} className="ml-auto text-brand-primary transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
