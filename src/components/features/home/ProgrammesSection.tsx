import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MarkedText } from "@/components/ui/MarkedText";
import { SlantedMedia } from "@/components/ui/SlantedMedia";
import { brandMessaging, programmeGroups } from "@/data/brand";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

const { womensHealth, rehabilitation } = programmeGroups;
const rehabPhotos = [siteImages.legRehabilitation, siteImages.sportsRehabilitation];

function GroupHeading({ title, strapline }: { title: string; strapline: string }) {
  return (
    <div>
      <span aria-hidden="true" className="mv-rule mb-5" />
      <h3 className="text-[1.6rem] font-bold uppercase leading-tight tracking-[0.04em] text-brand-primary sm:text-3xl">
        <MarkedText text={title} />
      </h3>
      <p className="mv-eyebrow mt-3 text-[0.68rem] text-brand-secondary">{strapline}</p>
    </div>
  );
}

export function ProgrammesSection() {
  return (
    <section id="programmes" className="relative isolate overflow-hidden bg-brand-white">
      <div className="mv-band-foot mv-gradient relative isolate overflow-hidden">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className="flex flex-col gap-4 pb-20 pt-14 text-brand-white sm:flex-row sm:items-end sm:justify-between sm:pt-16 lg:pb-24">
          <div>
            <span aria-hidden="true" className="mv-rule mb-5" />
            <h2 className="text-4xl font-bold uppercase tracking-[0.06em] sm:text-5xl">
              <MarkedText text="Our Services" light />
            </h2>
          </div>
          <p className="mv-eyebrow text-brand-secondary">{brandMessaging.secondaryTagline}</p>
        </Container>
      </div>
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />

      <Container className="pb-24 pt-14 sm:pt-16 lg:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <GroupHeading title={womensHealth.title} strapline={womensHealth.strapline} />
            <ol className="mt-9 space-y-1">
              {womensHealth.programmes.map((programme, index) => (
                <li key={programme.title} {...reveal("up", index)} className="group grid grid-cols-[3.25rem_1fr] gap-3 border-b border-brand-border py-5 last:border-b-0">
                  <span aria-hidden="true" className="mv-num text-[1.75rem] leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-brand-primary transition-colors group-hover:text-brand-bridge">
                      {programme.title}
                    </h4>
                    <p className="mt-1.5 text-base leading-7 text-brand-text">{programme.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div {...reveal("right", 1)}>
            <SlantedMedia
              image={siteImages.prenatalExercise}
              secondary={siteImages.womensHealth}
              aspect="aspect-square"
              sizes="(max-width: 1024px) 60vw, 30vw"
            />
          </div>
        </div>

        <div className="mt-24">
          <GroupHeading title={rehabilitation.title} strapline={rehabilitation.strapline} />
          <ul className="mt-9 grid gap-x-12 gap-y-1 md:grid-cols-2">
            {rehabilitation.programmes.map((programme, index) => (
              <li key={programme.title} {...reveal("up", index % 2)} className="group grid grid-cols-[3.25rem_1fr] gap-3 border-t border-brand-border py-6">
                <span aria-hidden="true" className="mv-num text-[1.75rem] leading-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-brand-primary transition-colors group-hover:text-brand-bridge">
                    {programme.title}
                  </h4>
                  <p className="mt-1.5 text-base leading-7 text-brand-text">{programme.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-0">
            {rehabPhotos.map((photo, index) => (
              <div key={photo.src} {...reveal("up", index + 1)} className={`mv-slant relative aspect-[2/1] ${index === 1 ? "md:-ml-5" : ""}`}>
                <div className="relative h-full overflow-hidden">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" style={{ objectPosition: photo.objectPosition }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-brand-muted">Illustrative stock photos.</p>
        </div>

        <div {...reveal("up")} className="mv-card mt-16 flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <p className="max-w-2xl font-heading text-xl font-semibold italic leading-snug text-brand-primary sm:text-2xl">
            {programmeGroups.closingLine}
          </p>
          <Button href="/services" className="shrink-0">All Services</Button>
        </div>
      </Container>
    </section>
  );
}
