import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { getFocusArea } from "@/data/brand";
import { isConfirmed, type Clinic } from "@/data/clinics";
import { consultationModeLabels } from "@/lib/professionals/types";
import { FocusTag } from "@/components/features/clinics/FocusTag";

interface ClinicCardProps {
  clinic: Clinic;
}

// Directory card: what the clinic focuses on and a single link to its page. Location, phone and
// opening hours stay on the clinic's own page, and booking starts there or from the header.
export function ClinicCard({ clinic }: ClinicCardProps) {
  const focus = clinic.primaryFocus ? getFocusArea(clinic.primaryFocus) : undefined;
  const careOptions = (clinic.careOptions ?? []).filter(isConfirmed);
  const titleId = `clinic-${clinic.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="mv-card mv-card-hover group flex h-full flex-col has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand-primary"
    >
      <div className="relative aspect-[16/9] overflow-hidden mv-slant-edge">
        {clinic.image ? (
          <Image
            src={clinic.image}
            alt={clinic.displayName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="mv-gradient-cta relative isolate grid h-full place-items-center text-brand-white">
            <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
            <span className="mv-icon h-16 w-[4.5rem] bg-brand-white/10 ring-1 ring-white/25">
              <Building2 aria-hidden="true" size={30} strokeWidth={1.6} />
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Medivue clinic</p>
        <h2 id={titleId} className="mt-2 text-2xl font-bold text-brand-primary">
          {clinic.displayName}
        </h2>
        {focus ? <FocusTag name={focus.name} className="mt-4 self-start" /> : null}
        {clinic.cardSummary ? <p className="mt-4 text-sm leading-6 text-brand-muted">{clinic.cardSummary}</p> : null}
        {careOptions.length ? (
          <p className="mt-3 text-sm leading-6 text-brand-text">
            {careOptions.map((option) => consultationModeLabels[option.mode]).join(" · ")}
          </p>
        ) : null}
        <div className="mt-auto pt-6">
          {/* The link's ::after covers the card, so the whole card opens the clinic page. It has no
              hover lift: a transform on the link would shrink that covering area to the button. */}
          <Link
            href={`/clinics/${clinic.slug}`}
            aria-label={`Explore ${clinic.displayName}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-primary bg-brand-primary px-6 py-3 font-heading text-[0.75rem] font-semibold uppercase leading-none tracking-[0.16em] max-sm:min-h-11 max-sm:px-5 max-sm:py-2.5 max-sm:text-[0.7rem] max-sm:tracking-[0.12em] text-brand-white transition-colors duration-200 after:absolute after:inset-0 after:z-10 group-hover:border-brand-primary-deep group-hover:bg-brand-primary-deep focus-visible:outline-none"
          >
            Explore Clinic
            <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
          </Link>
        </div>
      </div>
    </article>
  );
}
