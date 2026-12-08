import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { programmeGroups } from "@/data/brand";
import { reveal } from "@/lib/motion";

const moreLinks = [
  { label: "Frequently Asked Questions", href: "/faqs" },
  { label: "Health and Wellness Resources", href: "/resources" },
  { label: "Online Consultation", href: "/online-consultation" },
];

export function FinalCTASection() {
  return (
    <section className="mv-gradient-cta relative isolate overflow-hidden py-20 text-brand-white sm:py-24">
      <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
      <Container className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div {...reveal("up")}>
          <p className="mv-eyebrow text-brand-white/90">Take your first step today.</p>
          <h2 className="mt-4 text-4xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
            Book your appointment
          </h2>
          <p className="mt-5 max-w-xl text-lg italic text-brand-white/90">{programmeGroups.closingLine}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/book-appointment" variant="white">
              Book an Appointment
            </Button>
            <Button href="/contact" variant="light">
              Contact Us
            </Button>
          </div>
        </div>
        <div {...reveal("up", 2)} className="lg:text-right">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-3 font-heading text-3xl font-bold tracking-[0.06em] text-brand-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-white sm:text-4xl"
          >
            <Phone aria-hidden="true" size={30} />
            {siteConfig.phone}
          </a>
          <p className="mv-eyebrow mt-2 text-brand-white/90">{siteConfig.company}</p>
          <nav aria-label="More ways to explore Medivue" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-brand-white/85 lg:justify-end">
            {moreLinks.map((link) => (
              <Link key={link.href} href={link.href} className="underline-offset-4 hover:text-brand-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  );
}
