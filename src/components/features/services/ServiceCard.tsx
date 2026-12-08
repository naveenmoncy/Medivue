import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { HealthcareService } from "@/data/services";

interface ServiceCardProps {
  service: HealthcareService;
  headingLevel?: "h2" | "h3";
}

export function ServiceCard({ service, headingLevel = "h2" }: ServiceCardProps) {
  const { name, description, href, Icon, image } = service;
  const Heading = headingLevel;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-brand-white ring-1 ring-brand-border transition-all hover:-translate-y-1 hover-brand-shadow">
      {image ? (
        <div className="relative aspect-[16/9] overflow-hidden mv-slant-edge">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
          />
        </div>
      ) : null}
      <div className="relative flex flex-1 flex-col p-6 pt-8">
        <span className="absolute -top-7 left-6 grid size-14 place-items-center rounded-2xl bg-brand-primary text-brand-white ring-4 ring-brand-white">
          <Icon aria-hidden="true" size={26} strokeWidth={1.7} />
        </span>
        <Heading className="mt-2 text-xl font-bold text-brand-primary">{name}</Heading>
        <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{description}</p>
        <Link
          href={href}
          aria-label={`Learn more about ${name}`}
          className="mt-5 inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          Learn More <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
