import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Breadcrumb label for the current page; defaults to the eyebrow. */
  crumb?: string;
  parent?: { label: string; href: string };
  image?: { src: string; alt: string; caption?: string; objectPosition?: string };
  children?: ReactNode;
}

// Shared light banner for inner pages: white-smoke field, faint diagonal strokes,
// green rule, spaced-caps eyebrow and a slanted photo frame.
export function PageHero({ eyebrow, title, description, crumb, parent, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-brand-secondary/10 blur-3xl" />
      <Container className={`grid items-center gap-10 py-12 sm:py-16 ${image ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20" : "lg:py-20"}`}>
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-brand-muted">
              <li><Link href="/" className="hover:text-brand-primary">Home</Link></li>
              {parent ? (
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" size={13} />
                  <Link href={parent.href} className="hover:text-brand-primary">{parent.label}</Link>
                </li>
              ) : null}
              <li className="inline-flex items-center gap-1.5 text-brand-primary" aria-current="page">
                <ChevronRight aria-hidden="true" size={13} className="text-brand-muted" />
                {crumb ?? eyebrow}
              </li>
            </ol>
          </nav>
          <span aria-hidden="true" className="mv-rule mb-5" />
          <p className="mv-eyebrow mb-3 text-brand-primary">{eyebrow}</p>
          <h1 className="text-4xl font-bold leading-[1.1] text-brand-primary sm:text-5xl">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">{description}</p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {image ? (
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] mv-slant-edge">
              <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined} />
            </div>
            <span aria-hidden="true" className="mv-stroke -bottom-5 left-[8%] h-24" />
            {image.caption ? <p className="mt-2 text-right text-xs text-brand-muted">{image.caption}</p> : null}
          </div>
        ) : null}
      </Container>
      <div aria-hidden="true" className="flex h-1.5">
        <span className="w-2/3 bg-brand-primary" />
        <span className="w-1/3 bg-brand-secondary" />
      </div>
    </section>
  );
}
