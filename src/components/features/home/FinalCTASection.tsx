import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCTASection() {
  return (
    <section className="home-final-cta-background py-16 text-brand-white sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-secondary">
            Take the Next Step
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-brand-white sm:text-4xl">
            Your Healthcare Journey Starts Here
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-white/80 sm:text-lg">
            Explore Medivue&apos;s healthcare services and find the care option that works for you.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/book-appointment" className="w-full sm:w-auto">
              Book an Appointment
            </Button>
            <Button
              href="/contact"
              variant="outline"
              className="border-brand-white/60 text-brand-white hover:bg-brand-white/10 sm:w-auto"
            >
              Contact Us
            </Button>
          </div>
          <nav aria-label="More ways to explore Medivue" className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/80">
            <Link href="/faqs" className="underline-offset-4 hover:text-brand-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary">Frequently Asked Questions</Link>
            <Link href="/resources" className="underline-offset-4 hover:text-brand-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary">Health and Wellness Resources</Link>
            <Link href="/online-consultation" className="underline-offset-4 hover:text-brand-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary">Online Consultation</Link>
          </nav>
        </div>
      </Container>
    </section>
  );
}
