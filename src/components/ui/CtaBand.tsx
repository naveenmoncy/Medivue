import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MarkedText } from "@/components/ui/MarkedText";
import { siteConfig } from "@/config/site";
import { clinicCities } from "@/data/clinics";

interface CtaBandProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Action buttons; defaults to Book an Appointment and Contact Us. */
  children?: ReactNode;
  showPhone?: boolean;
  className?: string;
}

// The closing band: the homepage banner's green-edged diagonal blue band, filled blue into teal,
// pulled up over the section before it so the cut corner shows that section behind.
export function CtaBand({
  eyebrow = "Take your first step today.",
  title,
  description,
  children,
  showPhone = true,
  className = "",
}: CtaBandProps) {
  return (
    <section className={`mv-band mv-band-pull ${className}`}>
      <div className="mv-band-diagonal mv-gradient-cta relative isolate overflow-hidden pb-16 pt-24 text-brand-white sm:pb-20 lg:pt-32">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className={`grid items-center gap-10 ${showPhone ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}>
          <div data-reveal="up" suppressHydrationWarning>
            <span aria-hidden="true" className="mv-rule mb-5" />
            <p className="mv-eyebrow text-brand-secondary">{eyebrow}</p>
            <h2 className="mt-4 text-3xl font-bold uppercase leading-[1.12] tracking-[0.04em] sm:text-4xl lg:text-[2.75rem]">
              <MarkedText text={title} light />
            </h2>
            {description ? (
              <p className="mt-5 max-w-xl text-base leading-7 text-brand-white/90 sm:text-lg">{description}</p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {children ?? (
                <>
                  <Button href="/book-appointment" variant="secondary">
                    Book an Appointment
                  </Button>
                  <Button href="/contact" variant="light">
                    Contact Us
                  </Button>
                </>
              )}
            </div>
          </div>
          {showPhone ? (
            <div data-reveal="up" data-reveal-delay="2" suppressHydrationWarning className="lg:justify-self-end">
              <div className="border-l-4 border-brand-secondary pl-6">
                <p className="mv-eyebrow text-[0.68rem] text-brand-white/80">Call Medivue</p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 inline-flex items-center gap-3 font-heading text-2xl font-bold tracking-[0.06em] text-brand-white transition-colors hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white sm:text-3xl"
                >
                  <Phone aria-hidden="true" size={26} className="text-brand-secondary" />
                  {siteConfig.phone}
                </a>
                <p className="mv-eyebrow mt-3 text-brand-white/90">{siteConfig.company}</p>
                <p className="mt-2 text-xs leading-5 text-brand-white/70">Clinics in {clinicCities.join(" · ")}</p>
              </div>
            </div>
          ) : null}
        </Container>
      </div>
    </section>
  );
}
