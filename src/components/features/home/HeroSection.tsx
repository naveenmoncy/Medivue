import { Building2, House, MonitorSmartphone, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { brandMessaging, brochureStories } from "@/data/brand";
import { siteImages } from "@/data/images";
import { enterDelay } from "@/lib/motion";

const disciplineLines = ["Physiotherapy · Rehabilitation", "Women’s Health · Fitness"];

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
            <p style={enterDelay(180)} className="mv-enter mt-6 font-heading text-sm font-semibold leading-6 text-brand-text sm:text-base">
              {disciplineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p style={enterDelay(260)} className="mv-enter mt-5 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
              {brandMessaging.introduction}
            </p>
            <div style={enterDelay(340)} className="mv-enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="/book-appointment" className="w-full sm:w-auto">
                Book an Appointment
              </Button>
              <Button href="/online-consultation" variant="outline" className="w-full sm:w-auto">
                Online Consultation
              </Button>
            </div>
            <p style={enterDelay(420)} className="mv-enter mt-8">
              <span className="mv-pill">{brandMessaging.secondaryTagline}</span>
            </p>
          </div>

          {/* Panels and stroke lean at the shared slant, so their edges stay parallel. Phones get one wide
              panel in a 4:3 field; from sm the second panel joins; from lg the field is square beside the text. */}
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[28rem] lg:aspect-square lg:max-w-none">
            <div style={enterDelay(160)} className="mv-enter mv-slant absolute left-0 top-[7%] hidden h-[80%] w-[56%] overflow-hidden sm:block">
              <Image
                src={siteImages.guidedStrengthExercise.src}
                alt={siteImages.guidedStrengthExercise.alt}
                fill
                preload
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="object-cover"
              />
            </div>
            <div style={enterDelay(300)} className="mv-enter mv-slant absolute inset-y-0 right-0 w-[75%] overflow-hidden sm:w-[55%] lg:w-[60%]">
              <Image
                src={siteImages.physioAssistedStretch.src}
                alt={siteImages.physioAssistedStretch.alt}
                fill
                preload
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="object-cover"
                style={{ objectPosition: siteImages.physioAssistedStretch.objectPosition }}
              />
            </div>
            <span aria-hidden="true" style={enterDelay(440)} className="mv-stroke mv-enter left-[30%] top-[10%] h-[50%] sm:left-[6%] sm:top-[14%] sm:h-[42%] lg:left-[10%] lg:h-[46%]" />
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
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 font-heading text-lg font-bold tracking-[0.08em] text-brand-white transition-colors hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
              >
                <Phone aria-hidden="true" size={18} className="text-brand-secondary" />
                {siteConfig.phone}
              </a>
            </Container>
          </div>
        </div>
      </section>

      <nav aria-label="Common reasons to visit Medivue" className="border-b border-brand-border bg-brand-white">
        <Container>
          <ul className="grid grid-cols-2 divide-brand-border md:grid-cols-4 md:divide-x">
            {brochureStories.entryPoints.map((item) => (
              <li key={item.label} className="border-b border-brand-border md:border-b-0">
                <Link
                  href={item.href}
                  className="flex min-h-16 items-center justify-center px-3 py-3 text-center font-heading text-[0.72rem] font-bold uppercase tracking-[0.14em] text-brand-primary transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </>
  );
}
