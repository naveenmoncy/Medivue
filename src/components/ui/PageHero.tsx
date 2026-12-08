import Image from "next/image";
import Link from "next/link";
import { Building2, ChevronRight, House, MonitorSmartphone, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { enterDelay } from "@/lib/motion";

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

const careModes = [
  { label: "Clinic-based care", Icon: Building2 },
  { label: "Home-based care", Icon: House },
  { label: "Online consultation", Icon: MonitorSmartphone },
];

// Inner-page banner after the invitation: white-smoke field with faint diagonal strokes,
// green rule, spaced-caps eyebrow, a slanted photo with a parallel green stroke, and the
// green-edged diagonal blue band along the bottom.
export function PageHero({ eyebrow, title, description, crumb, parent, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container className={`grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:pb-16 lg:pt-16 ${image ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-16" : ""}`}>
        <div className="mv-enter max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="mv-eyebrow flex flex-wrap items-center gap-1.5 text-[0.62rem] text-brand-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-brand-primary">
                  Home
                </Link>
              </li>
              {parent ? (
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" size={12} />
                  <Link href={parent.href} className="transition-colors hover:text-brand-primary">
                    {parent.label}
                  </Link>
                </li>
              ) : null}
              <li className="inline-flex items-center gap-1.5 text-brand-primary" aria-current="page">
                <ChevronRight aria-hidden="true" size={12} className="text-brand-muted" />
                {crumb ?? eyebrow}
              </li>
            </ol>
          </nav>
          <span aria-hidden="true" className="mv-rule mb-5" />
          <p className="mv-eyebrow mb-3 text-brand-primary">{eyebrow}</p>
          <h1 className="text-[2.25rem] font-bold leading-[1.08] text-brand-primary sm:text-5xl lg:text-[3.25rem]">{title}</h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">{description}</p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {image ? (
          <div style={enterDelay(180)} className="mv-enter relative lg:pl-6">
            <div className="relative aspect-[4/3] overflow-hidden mv-slant">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
              />
            </div>
            <span aria-hidden="true" className="mv-stroke -top-4 left-[calc(16%-1.1rem)] h-[52%]" />
            {image.caption ? <p className="mt-3 text-right text-xs text-brand-muted">{image.caption}</p> : null}
          </div>
        ) : null}
      </Container>

      <div className="mv-band">
        <div className="mv-band-diagonal bg-brand-primary pt-14 text-brand-white lg:pt-20">
          <Container className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Ways to receive care">
              {careModes.map(({ label, Icon }) => (
                <li key={label} className="inline-flex items-center gap-2 text-sm text-brand-white/90">
                  <Icon aria-hidden="true" size={16} className="text-brand-secondary" />
                  {label}
                </li>
              ))}
            </ul>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 font-heading text-base font-bold tracking-[0.06em] text-brand-white transition-colors hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            >
              <Phone aria-hidden="true" size={16} className="text-brand-secondary" />
              {siteConfig.phone}
            </a>
          </Container>
        </div>
      </div>
    </section>
  );
}
