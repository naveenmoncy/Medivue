import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, UserRound } from "lucide-react";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { formatDate } from "@/lib/content/format";
import type { BlogArticle } from "@/lib/content/types";

// The featured article at the top of the blog: a wide card with a large photo.
export function FeaturedArticle({ article }: { article: BlogArticle }) {
  return (
    <article className="mv-card mv-card-hover group relative grid overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brand-primary lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]">
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
          style={article.image.objectPosition ? { objectPosition: article.image.objectPosition } : undefined}
        />
      </div>
      <div className="flex flex-col p-6 pt-8 sm:p-9 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mv-pill">Featured article</span>
          {article.isDemo ? <DemoBadge label="Demo article" /> : null}
        </div>
        <p className="mv-eyebrow mt-6 text-[0.64rem] text-brand-primary">{article.category.name}</p>
        <h2 className="mt-3 font-heading text-[1.65rem] font-bold leading-[1.15] text-brand-primary sm:text-3xl">
          <Link href={`/blogs/${article.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
            {article.title}
          </Link>
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-muted">{article.excerpt}</p>
        <div className="mt-auto pt-8">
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
          <span aria-hidden="true" className="mt-6 inline-flex items-center gap-2 font-heading text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand-primary">
            Read article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
