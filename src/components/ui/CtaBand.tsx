import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { fitTitleStyle, MarkedText } from "@/components/ui/MarkedText";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

interface CtaBandProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Action buttons; defaults to Book an Appointment and Contact Us. */
  children?: ReactNode;
  className?: string;
}

// The closing band: the homepage banner's green-edged diagonal blue band, filled blue into teal,
// pulled up over the section before it so the cut corner shows that section behind.
export function CtaBand({
  eyebrow = "Take your first step today.",
  title,
  description,
  children,
  className = "",
}: CtaBandProps) {
  return (
    <section className={`mv-band mv-band-pull ${className}`}>
      <div className="mv-band-diagonal mv-gradient-cta relative isolate overflow-hidden pb-16 pt-24 text-brand-white sm:pb-20 lg:pt-32">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div data-reveal="up" suppressHydrationWarning className="mv-fit">
            <span aria-hidden="true" className="mv-rule mb-5" />
            <p className="mv-eyebrow text-brand-secondary">{eyebrow}</p>
            <h2
              style={fitTitleStyle(title)}
              className="mv-fit-title mt-4 text-[length:min(1.875rem,var(--mv-fit))] font-bold uppercase leading-[1.12] tracking-[0.04em] [--mv-char-em:0.82] sm:text-[length:min(2.25rem,var(--mv-fit))] lg:text-[length:min(2.75rem,var(--mv-fit))]"
            >
              <MarkedText text={title} light />
            </h2>
            {description ? (
              <p className="mt-5 max-w-xl text-base leading-7 text-brand-white/90 sm:text-lg">{description}</p>
            ) : null}
          </div>
          <div data-reveal="up" data-reveal-delay="2" suppressHydrationWarning className="lg:border-l-4 lg:border-brand-secondary lg:pl-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:flex-nowrap">
              {children ?? (
                <>
                  <BookingTrigger variant="secondary">
                    Book an Appointment
                  </BookingTrigger>
                  <Button href="/contact" variant="light">
                    Contact Us
                  </Button>
                </>
              )}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
