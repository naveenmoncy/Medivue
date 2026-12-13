import { ArrowDown, Building2, House, MonitorSmartphone } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { brandMessaging, focusAreaAnchor, focusAreas } from "@/data/brand";
import { siteImages } from "@/data/images";
import { enterDelay } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

const careModes = [
  { label: "Clinic-based care", Icon: Building2 },
  { label: "Home-based care", Icon: House },
  { label: "Online consultation", Icon: MonitorSmartphone },
];

// Homepage banner after the printed collateral: headline and sub-lines on the left, two slanted
// photo panels with a parallel green stroke on the right, and the green-edged blue band below.
export function HeroSection() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-white">
        <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />

        <Container className="grid items-center gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-40 lg:pt-16">
          <div className="relative z-10">
            <span aria-hidden="true" className="mv-rule mv-enter mb-5" />
            <p style={enterDelay(40)} className="mv-eyebrow mv-enter mb-4 text-[0.62rem] text-brand-primary sm:text-xs">
              {siteConfig.company}
            </p>
            <h1
              style={enterDelay(100)}
              className="mv-enter text-[1.8rem] font-bold leading-[1.1] text-brand-primary sm:text-[2.9rem] lg:text-[2.6rem] xl:text-[3.4rem]"
            >
              <span className="block">Restoring movement.</span>
              <span className="block">Rebuilding strength.</span>
              <span className="block">
                Empowering{" "}
                <span className="relative isolate whitespace-nowrap after:absolute after:inset-x-[-0.06em] after:bottom-[0.08em] after:-z-10 after:h-[0.4em] after:-skew-x-12 after:rounded-sm after:bg-brand-secondary/45">
                  independence.
                </span>
              </span>
            </h1>
            {/* Plain in-page anchors (not next/link) so the browser updates :target for the card highlight. */}
            <nav aria-label="Areas of care" style={enterDelay(180)} className="mv-enter mt-6">
              <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {focusAreas.map((area) => (
                  <li key={area.id}>
                    <a
                      href={`#${focusAreaAnchor(area.id)}`}
                      className="group relative flex h-full min-h-[3.25rem] items-center justify-between gap-1.5 overflow-hidden rounded-[var(--mv-radius)] border border-brand-primary/30 bg-brand-white py-2 pl-3.5 pr-2 font-heading text-[0.78rem] font-semibold leading-tight text-brand-primary transition-colors before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-brand-secondary hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    >
                      <span>{area.shortLabel}</span>
                      <ArrowDown aria-hidden="true" size={14} className="shrink-0 transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p style={enterDelay(260)} className="mv-enter mt-5 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
              {brandMessaging.introduction}
            </p>
            <div style={enterDelay(340)} className="mv-enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <BookingTrigger className="w-full sm:w-auto">
                Book an Appointment
              </BookingTrigger>
              <Button href="/online-consultation" variant="outline" className="w-full sm:w-auto">
                Online Consultation
              </Button>
            </div>
            <p style={enterDelay(420)} className="mv-enter mt-8">
              <span className="mv-pill">{brandMessaging.secondaryTagline}</span>
            </p>
          </div>

          {/* Phones: both photos side by side in rounded frames, staggered on a soft slanted panel, so each
              is seen whole. From sm: the overlapping slanted panels of the printed banner, with the stroke
              parallel to their edges; from lg the field is square beside the text. */}
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[28rem] sm:aspect-[4/3] lg:aspect-square lg:max-w-none">
            <div aria-hidden="true" className="mv-slant absolute left-[20%] top-[12%] h-[76%] w-[60%] sm:hidden">
              <div className="mv-tint h-full" />
            </div>
            <div
              style={enterDelay(160)}
              className="mv-enter mv-hero-panel absolute bottom-0 left-0 h-[66%] w-[46%] sm:bottom-auto sm:top-[7%] sm:h-[80%] sm:w-[56%]"
            >
              <Image
                src={siteImages.physioAssistedStretch.src}
                alt={siteImages.physioAssistedStretch.alt}
                fill
                preload
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover"
                style={{ objectPosition: siteImages.physioAssistedStretch.objectPosition }}
              />
            </div>
            <div
              style={enterDelay(300)}
              className="mv-enter mv-hero-panel absolute right-0 top-0 h-[90%] w-[50%] sm:h-full sm:w-[55%] lg:w-[60%]"
            >
              <Image
                src={siteImages.therapistGuidedArmStretch.src}
                alt={siteImages.therapistGuidedArmStretch.alt}
                fill
                preload
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover"
                style={{ objectPosition: siteImages.therapistGuidedArmStretch.objectPosition }}
              />
            </div>
            <span aria-hidden="true" style={enterDelay(440)} className="mv-stroke mv-enter left-[9%] top-[5%] h-[22%] sm:left-[6%] sm:top-[14%] sm:h-[42%] lg:left-[10%] lg:h-[46%]" />
            <p className="absolute -bottom-7 right-0 text-xs text-brand-muted">Illustrative stock photos</p>
          </div>
        </Container>

        <div className="mv-band lg:absolute lg:inset-x-0 lg:bottom-0">
          <div className="mv-band-diagonal mv-gradient-cta pt-16 text-brand-white lg:pt-24">
            <Container className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-x-7 gap-y-2" aria-label="Ways to receive care">
                {careModes.map(({ label, Icon }) => (
                  <li key={label} className="inline-flex items-center gap-2 text-sm text-brand-white/90">
                    <Icon aria-hidden="true" size={17} className="text-brand-secondary" />
                    {label}
                  </li>
                ))}
              </ul>
              <p className="mv-eyebrow text-[0.68rem] text-brand-white/90">{brandMessaging.secondaryTagline}</p>
            </Container>
          </div>
        </div>
      </section>
    </>
  );
}
