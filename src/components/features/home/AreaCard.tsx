import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { focusAreaAnchor, type FocusArea } from "@/data/brand";

interface AreaCardProps {
  area: FocusArea;
}

// One homepage area of care. The whole card is a single link to the matching /services section;
// the labels are descriptive only and are not links. Its id is the target of the banner links.
export function AreaCard({ area }: AreaCardProps) {
  const anchor = focusAreaAnchor(area.id);
  const titleId = `${anchor}-title`;

  return (
    <article
      id={anchor}
      aria-labelledby={titleId}
      className="mv-card mv-card-hover mv-target group flex h-full scroll-mt-28 flex-col has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand-primary"
    >
      {/* Wide two-column cards between lg and xl get a landscape crop so the photo does not dominate. */}
      <div className="relative aspect-video overflow-hidden mv-slant-edge sm:aspect-[4/3] lg:aspect-video xl:aspect-[4/3]">
        <div className="relative h-full">
          <Image
            src={area.image.src}
            alt={area.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.05]"
            style={area.image.objectPosition ? { objectPosition: area.image.objectPosition } : undefined}
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-heading text-[0.68rem] font-semibold uppercase leading-5 tracking-[0.14em] text-brand-primary">{area.name}</p>
        <h3 id={titleId} className="mt-2 text-xl font-bold leading-snug text-brand-primary">
          {area.heading}
        </h3>
        <p className="mt-2 text-sm leading-6 text-brand-muted">{area.summary}</p>
        <ul aria-label="Includes" className="mt-4 flex flex-wrap gap-1.5">
          {area.labels.map((label) => (
            <li key={label} className="rounded-full bg-brand-soft px-2.5 py-1 text-xs leading-5 text-brand-text">
              {label}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <Link
            href={area.href}
            aria-label={`Explore ${area.name}`}
            className="inline-flex min-h-10 items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors after:absolute after:inset-0 after:z-10 hover:text-brand-bridge focus-visible:outline-none"
          >
            Explore this area
            <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
          </Link>
        </div>
      </div>
    </article>
  );
}
