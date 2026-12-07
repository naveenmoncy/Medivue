import { Activity, Building2, House } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { brandMessaging } from "@/data/brand";
import { siteImages } from "@/data/images";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[34rem] overflow-hidden bg-brand-primary text-brand-white sm:min-h-[39rem] lg:min-h-[42rem]">
      <Image
        src={siteImages.homepageHero.src}
        alt={siteImages.homepageHero.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: siteImages.homepageHero.objectPosition }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-primary/90 via-brand-primary/75 to-brand-primary/25" />
      <div aria-hidden="true" className="home-hero-grid absolute inset-0" />
      <div aria-hidden="true" className="absolute -right-24 top-10 size-[26rem] rounded-full border border-brand-white/10 sm:right-8 sm:top-8 sm:size-[36rem]" />
      <div aria-hidden="true" className="absolute -right-8 top-24 size-[22rem] rounded-full border border-brand-white/10 sm:right-24 sm:top-24 sm:size-[28rem]" />
      <p className="absolute bottom-3 right-4 z-10 rounded-full bg-brand-primary/70 px-3 py-1 text-xs text-brand-white/90">Illustrative stock photo</p>

      <Container className="relative flex min-h-[34rem] items-center py-16 sm:min-h-[39rem] sm:py-20 lg:min-h-[42rem]">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-white/20 bg-brand-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/90 sm:text-sm">
            <Activity aria-hidden="true" size={16} />
            Healthcare &amp; Wellness
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-brand-white sm:text-5xl lg:text-6xl">
            {brandMessaging.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-brand-white/80 sm:text-lg sm:leading-8">
            {brandMessaging.introduction}
          </p>
          <p className="mt-4 text-lg font-semibold text-brand-secondary sm:text-xl">{brandMessaging.secondaryTagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/book-appointment" className="w-full sm:w-auto">
              Book an Appointment
            </Button>
            <Button
              href="/online-consultation"
              variant="outline"
              className="border-brand-white/60 text-brand-white hover:bg-brand-white/10 sm:w-auto"
            >
              Online Consultation
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand-white/80">
            <span className="inline-flex items-center gap-2">
              <House aria-hidden="true" size={17} /> Home-based care
            </span>
            <span className="inline-flex items-center gap-2">
              <Building2 aria-hidden="true" size={17} /> Clinic-based care
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
