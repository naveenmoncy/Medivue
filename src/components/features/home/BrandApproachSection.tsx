import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMessaging, medivueApproach } from "@/data/brand";
import { reveal } from "@/lib/motion";

// The four principles on the banner's green-edged diagonal band, filled blue into teal.
export function BrandApproachSection() {
  return (
    <section className="mv-band mv-band-pull">
      <div className="mv-band-diagonal mv-gradient-cta relative isolate overflow-hidden pb-20 pt-28 text-brand-white sm:pb-24 lg:pt-36">
        <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:pt-6">
              <SectionHeading
                level="h2"
                align="left"
                tone="dark"
                subtitle="The Medivue Approach"
                title={brandMessaging.positioning}
                description="Personalised care and rehabilitation grounded in four principles."
              />
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {medivueApproach.map((item, index) => (
                <li
                  key={item.title}
                  {...reveal("up", index)}
                  className={`relative overflow-hidden rounded-md border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:bg-white/10 sm:p-7 ${index % 2 === 1 ? "sm:translate-y-8" : ""}`}
                >
                  <span aria-hidden="true" className="absolute left-5 top-0 h-1 w-12 -skew-x-12 bg-brand-secondary" />
                  <span className="mv-num mv-num-light text-4xl">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-white/80">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  );
}
