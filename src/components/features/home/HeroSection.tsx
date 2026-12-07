import { Building2, House, MonitorSmartphone, Phone } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { brandMessaging } from "@/data/brand";
import { siteImages } from "@/data/images";

const positioningLines = ["Restoring movement.", "Rebuilding strength.", "Empowering independence."];
const disciplines = ["Physiotherapy", "Rehabilitation", "Women’s Health", "Fitness"];

const careModes = [
  { label: "Clinic-based care", Icon: Building2 },
  { label: "Home-based care", Icon: House },
  { label: "Online consultation", Icon: MonitorSmartphone },
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-white">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />

      <Container className="grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-6 lg:pb-36 lg:pt-20">
        <div>
          <span aria-hidden="true" className="mv-rule mb-6" />
          <p className="mv-eyebrow mb-5 text-brand-primary">{brandMessaging.tagline}</p>
          <h1 className="text-[2.4rem] font-bold leading-[1.1] text-brand-primary sm:text-[3.4rem] lg:text-[3.1rem] xl:text-[3.6rem]">
            {positioningLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-brand-text sm:text-base">
            {disciplines.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-3">
                {index > 0 ? <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-secondary" /> : null}
                {item}
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
            {brandMessaging.introduction}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/book-appointment" className="w-full sm:w-auto">
              Book an Appointment
            </Button>
            <Button href="/online-consultation" variant="outline" className="w-full sm:w-auto">
              Online Consultation
            </Button>
          </div>
        </div>

        <div className="relative mx-auto h-[22rem] w-full max-w-xl sm:h-[30rem] lg:h-[34rem]">
          <div className="absolute inset-y-0 left-0 w-[64%] overflow-hidden mv-slant">
            <Image
              src={siteImages.brandWellnessStretch.src}
              alt={siteImages.brandWellnessStretch.alt}
              fill
              priority
              sizes="(max-width: 1024px) 64vw, 32vw"
              className="object-cover object-[30%_center]"
            />
          </div>
          <div className="absolute bottom-0 right-0 top-[12%] w-[52%] overflow-hidden mv-slant">
            <Image
              src={siteImages.brandHealthyAgeing.src}
              alt={siteImages.brandHealthyAgeing.alt}
              fill
              priority
              sizes="(max-width: 1024px) 52vw, 26vw"
              className="object-cover object-[60%_center]"
            />
          </div>
          <span aria-hidden="true" className="mv-stroke -bottom-6 left-[44%] h-[38%]" />
          <span aria-hidden="true" className="mv-stroke -top-4 right-[6%] h-[22%] opacity-80" />
          <p className="absolute -bottom-9 right-0 text-xs text-brand-muted">Illustrative images</p>
        </div>
      </Container>

      <div className="mv-band-diagonal relative bg-brand-primary pt-14 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-20">
        <Container className="flex flex-col gap-4 pb-6 text-brand-white sm:flex-row sm:items-center sm:justify-between">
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
    </section>
  );
}
