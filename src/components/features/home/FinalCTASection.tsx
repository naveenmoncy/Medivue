import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { fitTitleStyle, MarkedText } from "@/components/ui/MarkedText";
import { siteConfig } from "@/config/site";
import { programmeGroups } from "@/data/brand";
import { reveal } from "@/lib/motion";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

const closingTitle = "Book your appointment";

const moreLinks = [
  { label: "Frequently Asked Questions", href: "/faqs" },
  { label: "Patient Resources", href: "/resources" },
  { label: "Online Consultation", href: "/online-consultation" },
];

// The homepage close on the banner's green-edged diagonal band, filled blue into teal.
export function FinalCTASection() {
  return (
    <section className="mv-band mv-band-pull">
      <div className="mv-band-diagonal mv-gradient-cta relative isolate overflow-hidden pb-20 pt-28 text-brand-white sm:pb-24 lg:pt-36">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div {...reveal("up")} className="mv-fit">
            <span aria-hidden="true" className="mv-rule mb-5" />
            <p className="mv-eyebrow text-brand-secondary">Take your first step today.</p>
            <h2
              style={fitTitleStyle(closingTitle)}
              className="mv-fit-title mt-4 text-[length:min(2.25rem,var(--mv-fit))] font-bold uppercase leading-[1.1] tracking-[0.04em] [--mv-char-em:0.82] sm:text-[length:min(3rem,var(--mv-fit))]"
            >
              <MarkedText text={closingTitle} light />
            </h2>
            <p className="mt-6 max-w-xl text-lg italic text-brand-white/90">{programmeGroups.closingLine}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookingTrigger variant="secondary">
                Book an Appointment
              </BookingTrigger>
              <Button href="/contact" variant="light">
                Contact Us
              </Button>
            </div>
          </div>
          <div {...reveal("up", 2)} className="lg:justify-self-end">
            <div className="border-l-4 border-brand-secondary pl-6">
              <p className="mv-eyebrow text-brand-white/90">{siteConfig.name}</p>
              <p className="mt-2 font-heading text-xl font-bold text-brand-white sm:text-2xl">Explore more</p>
              <nav aria-label="More ways to explore Medivue" className="mt-5 flex flex-col gap-2.5 text-sm text-brand-white/85">
                {moreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group inline-flex items-center gap-2 underline-offset-4 hover:text-brand-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white"
                  >
                    <span aria-hidden="true" className="h-1.5 w-3 -skew-x-12 bg-brand-secondary transition-all group-hover:w-5" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
