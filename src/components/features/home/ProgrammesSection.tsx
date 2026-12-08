import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { brandMessaging, programmeGroups } from "@/data/brand";
import { siteImages } from "@/data/images";
import { reveal } from "@/lib/motion";

const { womensHealth, rehabilitation } = programmeGroups;

function GroupHeading({ title, strapline }: { title: string; strapline: string }) {
  return (
    <div>
      <h3 className="text-[1.6rem] font-bold uppercase tracking-[0.04em] text-brand-primary sm:text-3xl">{title}</h3>
      <p className="mv-eyebrow mt-2 text-[0.68rem] text-brand-secondary">{strapline}</p>
    </div>
  );
}

export function ProgrammesSection() {
  return (
    <section id="programmes" className="relative isolate overflow-hidden bg-brand-soft">
      <div className="mv-gradient">
        <Container className="flex flex-col gap-3 py-12 text-brand-white sm:flex-row sm:items-end sm:justify-between sm:py-14">
          <div>
            <span aria-hidden="true" className="mv-rule mb-5 bg-brand-white" />
            <h2 className="text-4xl font-bold uppercase tracking-[0.06em] sm:text-5xl">Our Services</h2>
          </div>
          <p className="mv-eyebrow text-brand-white">{brandMessaging.secondaryTagline}</p>
        </Container>
      </div>
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />

      <Container className="py-16 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <GroupHeading title={womensHealth.title} strapline={womensHealth.strapline} />
            <ol className="mt-8 space-y-6">
              {womensHealth.programmes.map((programme, index) => (
                <li key={programme.title} {...reveal("up", index)} className="grid grid-cols-[3rem_1fr] gap-3">
                  <span aria-hidden="true" className="mv-num text-2xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="border-b border-brand-border pb-5">
                    <h4 className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-brand-primary">
                      {programme.title}
                    </h4>
                    <p className="mt-1.5 text-base leading-7 text-brand-text">{programme.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div {...reveal("scale", 1)} className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/4]">
              <Image src={siteImages.brandWellnessStretch.src} alt={siteImages.brandWellnessStretch.alt} fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-cover" />
            </div>
            <div {...reveal("scale", 2)} className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/4]">
              <Image src={siteImages.brandPregnancyCare.src} alt={siteImages.brandPregnancyCare.alt} fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-cover object-top" />
            </div>
          </div>
        </div>

        <div className="mt-20">
          <GroupHeading title={rehabilitation.title} strapline={rehabilitation.strapline} />
          <ul className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {rehabilitation.programmes.map((programme, index) => (
              <li key={programme.title} {...reveal("up", index % 2)} className="border-t-2 border-brand-primary/15 py-5">
                <h4 className="font-heading text-sm font-bold uppercase tracking-[0.1em] text-brand-primary">
                  {programme.title}
                </h4>
                <p className="mt-1.5 text-base leading-7 text-brand-text">{programme.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="relative aspect-[4/1] overflow-hidden rounded-3xl">
              <Image src={siteImages.brandResistanceRehab.src} alt={siteImages.brandResistanceRehab.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/1] overflow-hidden rounded-3xl">
              <Image src={siteImages.brandSportsRehab.src} alt={siteImages.brandSportsRehab.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
          <p className="mt-2 text-xs text-brand-muted">Illustrative images from Medivue brand materials.</p>
        </div>

        <div {...reveal("up")} className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-brand-white p-7 shadow-[0_1px_0_var(--color-border)] sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <p className="max-w-2xl font-heading text-xl font-semibold italic leading-snug text-brand-primary">
            {programmeGroups.closingLine}
          </p>
          <Button href="/services" className="shrink-0">All Services</Button>
        </div>
      </Container>
    </section>
  );
}
