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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-white brand-shadow transition-all hover:-translate-y-1 hover-brand-shadow">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={600}
          height={380}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[16/9] w-full object-cover"
          style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-brand-secondary/25 text-brand-primary">
          <Icon aria-hidden="true" size={27} strokeWidth={1.7} />
        </span>
        <Heading className="text-lg font-semibold text-brand-text">{name}</Heading>
        <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{description}</p>
        <Link
          href={href}
          aria-label={`Learn more about ${name}`}
          className="mt-5 inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          Learn More <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
