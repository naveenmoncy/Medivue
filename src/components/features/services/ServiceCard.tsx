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
    <article className="mv-card mv-card-hover group flex h-full flex-col">
      {image ? (
        <div className="relative aspect-[16/9] overflow-hidden mv-slant-edge">
          <div className="relative h-full">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand-primary/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>
      ) : null}
      <div className="relative flex flex-1 flex-col p-6 pt-9">
        <span className="mv-icon mv-icon-primary absolute -top-7 left-6 h-14 w-[3.75rem] ring-4 ring-brand-white">
          <Icon aria-hidden="true" size={26} strokeWidth={1.7} />
        </span>
        <Heading className="text-xl font-bold text-brand-primary">{name}</Heading>
        <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{description}</p>
        <Link
          href={href}
          aria-label={`Learn more about ${name}`}
          className="mt-5 inline-flex min-h-10 items-center gap-2 self-start font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-bridge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          Learn More <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
