import Link from "next/link";
import { Building2, ChevronRight, House, MonitorSmartphone, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { MarkedText } from "@/components/ui/MarkedText";
import { SlantedMedia, type SlantedMediaImage } from "@/components/ui/SlantedMedia";
import { siteConfig } from "@/config/site";
import { enterDelay } from "@/lib/motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Breadcrumb label for the current page; defaults to the eyebrow. */
  crumb?: string;
  parent?: { label: string; href: string };
  image?: SlantedMediaImage & { caption?: string };
  /** Second photo, set as the smaller left panel beside the main one, as in the homepage banner. */
  secondaryImage?: SlantedMediaImage;
  /** Custom content for the right-hand column, used instead of `image` (e.g. a profile portrait). */
  aside?: ReactNode;
  children?: ReactNode;
}

const careModes = [
  { label: "Clinic-based care", Icon: Building2 },
  { label: "Home-based care", Icon: House },
  { label: "Online consultation", Icon: MonitorSmartphone },
];

// Inner-page banner built on the homepage template: white field with faint diagonal strokes,
// green rule, spaced-caps eyebrow, a bold blue title with the green marker on its last word,
// slanted photo panels with a parallel green stroke, and the green-edged diagonal blue band below.
export function PageHero({ eyebrow, title, description, crumb, parent, image, secondaryImage, aside, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-white">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container className={`grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:pb-20 lg:pt-16 ${image || aside ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}`}>
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mv-enter mb-8">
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
          <span aria-hidden="true" style={enterDelay(40)} className="mv-rule mv-enter mb-5" />
          <p style={enterDelay(80)} className="mv-eyebrow mv-enter mb-4 text-brand-primary">{eyebrow}</p>
          <h1 style={enterDelay(120)} className="mv-enter text-[2.25rem] font-bold leading-[1.08] text-brand-primary sm:text-5xl lg:text-[3.35rem]">
            <MarkedText text={title} />
          </h1>
          {description ? (
            <p style={enterDelay(200)} className="mv-enter mt-6 max-w-2xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">{description}</p>
          ) : null}
          {children ? <div style={enterDelay(280)} className="mv-enter mt-8">{children}</div> : null}
        </div>
        {image ? (
          <div style={enterDelay(180)} className="mv-enter lg:pl-4">
            <SlantedMedia
              image={image}
              secondary={secondaryImage}
              caption={image.caption}
              aspect={secondaryImage ? "aspect-[5/4]" : "aspect-[4/3]"}
              sizes="(max-width: 1024px) 100vw, 45vw"
              preload
            />
          </div>
        ) : aside ? (
          <div style={enterDelay(180)} className="mv-enter lg:pl-4">
            {aside}
          </div>
        ) : null}
      </Container>

      <div className="mv-band">
        <div className="mv-band-diagonal mv-gradient-cta pt-14 text-brand-white lg:pt-20">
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
