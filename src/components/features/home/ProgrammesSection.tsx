import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MarkedText } from "@/components/ui/MarkedText";
import { AreaCard } from "@/components/features/home/AreaCard";
import { brandMessaging, focusAreas, programmeGroups } from "@/data/brand";
import { reveal } from "@/lib/motion";

const introduction =
  "From restoring movement and improving balance to supporting women’s wellness and building strength, explore how Medivue supports healthier, more active living.";

// The homepage "Our Areas of Care": four cards that summarise Medivue's programmes. The banner's
// area links scroll to these cards. Availability differs by clinic, so the closing note says so.
export function ProgrammesSection() {
  return (
    <section id="programmes" aria-labelledby="areas-of-care-title" className="relative isolate overflow-hidden bg-brand-white">
      <div className="mv-band-foot mv-gradient relative isolate overflow-hidden">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className="flex flex-col gap-5 pb-20 pt-14 text-brand-white sm:pt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-24">
          <div>
            <span aria-hidden="true" className="mv-rule mb-5" />
            <h2 id="areas-of-care-title" className="text-4xl font-bold uppercase tracking-[0.06em] sm:text-5xl">
              <MarkedText text="Our Areas of Care" light />
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-brand-white/90 sm:text-lg sm:leading-8">{introduction}</p>
          </div>
          <p className="mv-eyebrow shrink-0 text-brand-secondary">{brandMessaging.secondaryTagline}</p>
        </Container>
      </div>
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />

      <Container className="pb-24 pt-14 sm:pt-16 lg:pb-32">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area, index) => (
            <li key={area.id} {...reveal("up", index)}>
              <AreaCard area={area} />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-brand-muted">Illustrative stock photos.</p>

        <div {...reveal("up")} className="mv-card mt-12 flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-2xl">
            <p className="font-heading text-xl font-semibold italic leading-snug text-brand-primary sm:text-2xl">
              {programmeGroups.closingLine}
            </p>
            <p className="mt-3 text-sm leading-6 text-brand-muted">
              Programmes vary by clinic. Each clinic’s page lists the care available there.
            </p>
          </div>
          <Button href="/services" className="shrink-0">All Services</Button>
        </div>
      </Container>
    </section>
  );
}
