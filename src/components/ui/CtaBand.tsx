import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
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

// The blue-to-green closing band from the brochure, used at the foot of inner pages.
export function CtaBand({
  eyebrow = "Take your first step today.",
  title,
  description,
  children,
  showPhone = true,
  className = "",
}: CtaBandProps) {
  return (
    <section className={`mv-gradient-cta relative isolate overflow-hidden py-16 text-brand-white sm:py-20 ${className}`}>
      <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
      <Container className={`grid items-center gap-10 ${showPhone ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}>
        <div data-reveal="up" suppressHydrationWarning>
          <p className="mv-eyebrow text-brand-white/90">{eyebrow}</p>
          <h2 className="mt-4 text-3xl font-bold uppercase tracking-[0.04em] sm:text-4xl lg:text-5xl">{title}</h2>
          {description ? (
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-white/90 sm:text-lg">{description}</p>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {children ?? (
              <>
                <Button href="/book-appointment" variant="white">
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
          <div data-reveal="up" data-reveal-delay="2" suppressHydrationWarning className="lg:text-right">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-3 font-heading text-2xl font-bold tracking-[0.06em] text-brand-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white sm:text-3xl"
            >
              <Phone aria-hidden="true" size={26} />
              {siteConfig.phone}
            </a>
            <p className="mv-eyebrow mt-2 text-brand-white/90">{siteConfig.company}</p>
            <p className="mt-3 text-xs leading-5 text-brand-white/70">Clinics in {clinicCities.join(" · ")}</p>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
