import { ArrowRight, Building2, CalendarDays, Dumbbell, HeartPulse, House, MonitorSmartphone, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { brandMessaging } from "@/data/brand";
import { siteImages } from "@/data/images";

const quickLinks = [
  { title: "Physiotherapy & Rehabilitation", text: "Neuro, orthopaedic and sports care", href: "/services", Icon: HeartPulse },
  { title: "Women’s Health & Wellness", text: "Every woman. Every stage. Every step.", href: "/services", Icon: Sparkles },
  { title: "Weight Management & Fitness", text: "Strength, mobility and lifestyle", href: "/services", Icon: Dumbbell },
  { title: "Book an Appointment", text: "Clinic or home visit request", href: "/book-appointment", Icon: CalendarDays, accent: true },
];

const careModes = [
  { label: "Clinic", Icon: Building2 },
  { label: "Home", Icon: House },
  { label: "Online", Icon: MonitorSmartphone },
];

export function HeroSection() {
  const announcement = siteConfig.announcement;

  return (
    <section className="relative isolate overflow-hidden bg-brand-white">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-white via-brand-white to-brand-soft" />
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[36rem] rounded-full bg-brand-secondary/12 blur-3xl" />

      {announcement ? (
        <div className="border-b border-brand-border bg-brand-secondary-soft/60">
          <Container className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-center text-sm text-brand-text">
            <span className="rounded-full bg-brand-secondary px-3 pb-0.5 pt-1 font-heading text-[0.68rem] font-bold uppercase tracking-[0.18em]">
              {announcement.label}
            </span>
            <span>{announcement.text}</span>
          </Container>
        </div>
      ) : null}

      <Container className="grid items-center gap-14 pb-36 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-40 lg:pt-16">
        <div className="relative z-10">
          <p className="mv-eyebrow mb-5 flex items-center gap-3 text-brand-primary">
            <span aria-hidden="true" className="mv-rule w-10" />
            Physiotherapy · Rehabilitation
          </p>
          <h1 className="text-[2.4rem] font-bold leading-[1.1] text-brand-primary sm:text-[3.2rem] lg:text-[2.75rem] xl:text-[3.15rem]">
            <span className="block">Restoring movement.</span>
            <span className="block">Rebuilding strength.</span>
            <span className="block">
              Empowering{" "}
              <span className="bg-[linear-gradient(transparent_62%,color-mix(in_srgb,var(--color-secondary)_45%,transparent)_62%)] [box-decoration-break:clone]">
                independence.
              </span>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
            {brandMessaging.introduction}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/book-appointment" className="w-full sm:w-auto">
              Book an Appointment
            </Button>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 font-heading text-base font-bold tracking-[0.06em] text-brand-primary transition-colors hover:text-brand-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <span className="grid size-9 place-items-center rounded-full bg-brand-secondary-soft text-brand-primary">
                <ArrowRight aria-hidden="true" size={16} className="-rotate-45" />
              </span>
              Call {siteConfig.phone}
            </a>
          </div>
          <ul className="mt-9 flex flex-wrap items-center gap-2" aria-label="Ways to receive care">
            <li className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-muted">Care at</li>
            {careModes.map(({ label, Icon }) => (
              <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-white px-3 py-1.5 text-sm font-semibold text-brand-primary">
                <Icon aria-hidden="true" size={15} className="text-brand-secondary" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[1/1] w-full max-w-[36rem] lg:aspect-[11/10]">
          <div className="absolute inset-y-[4%] right-0 w-[82%] overflow-hidden rounded-[2.5rem] mv-slant-edge">
            <Image
              src={siteImages.brandScrubsRehab.src}
              alt={siteImages.brandScrubsRehab.alt}
              fill
              priority
              sizes="(max-width: 1024px) 82vw, 40vw"
              className="object-cover object-[62%_center]"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[42%] overflow-hidden rounded-3xl border-[6px] border-brand-white shadow-xl">
            <div className="relative aspect-[4/5]">
              <Image
                src={siteImages.brandWellnessStretch.src}
                alt={siteImages.brandWellnessStretch.alt}
                fill
                sizes="(max-width: 1024px) 40vw, 18vw"
                className="object-cover object-[30%_center]"
              />
            </div>
          </div>
          <span aria-hidden="true" className="mv-stroke -top-2 left-[22%] h-28" />
          <div className="absolute right-3 top-[9%] rounded-2xl bg-brand-white/95 px-4 py-3 shadow-lg backdrop-blur sm:right-6">
            <p className="mv-eyebrow text-[0.62rem] text-brand-muted">Our promise</p>
            <p className="mt-1 max-w-[13rem] font-heading text-sm font-bold leading-snug text-brand-primary">
              {brandMessaging.secondaryTagline}
            </p>
          </div>
          <p className="absolute -bottom-7 right-0 text-xs text-brand-muted">Illustrative brand visuals</p>
        </div>
      </Container>

      <div className="relative z-10 -mt-24 pb-14 lg:-mt-28">
        <Container>
          <ul className="grid gap-3 rounded-[1.75rem] bg-brand-white p-3 shadow-[0_18px_50px_-20px_color-mix(in_srgb,var(--color-primary)_35%,transparent)] ring-1 ring-brand-border sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map(({ title, text, href, Icon, accent }) => (
              <li key={title}>
                <Link
                  href={href}
                  className={`group flex h-full items-start gap-4 rounded-2xl p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${accent ? "bg-brand-primary text-brand-white hover:bg-brand-primary-deep" : "hover:bg-brand-soft"}`}
                >
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${accent ? "bg-brand-secondary text-brand-text" : "bg-brand-primary-soft text-brand-primary"}`}>
                    <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className={`block font-heading text-base font-bold leading-snug ${accent ? "text-brand-white" : "text-brand-primary"}`}>{title}</span>
                    <span className={`mt-1 block text-sm ${accent ? "text-brand-white/80" : "text-brand-muted"}`}>{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
