import { CookingPot, MoonStar, Phone, Shirt, Sunrise, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { siteConfig } from "@/config/site";
import { brochureStories } from "@/data/brand";
import { reveal } from "@/lib/motion";

const storyIcons: LucideIcon[] = [Sunrise, CookingPot, Shirt, MoonStar];

// "Is this your story?" from the Medivue brochure: everyday moments of pain, the concerns people
// bring, and the reassurance that there is help.
export function StoriesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div {...reveal("left")}>
            <div className="inline-block rounded-2xl bg-brand-primary px-6 py-4 text-brand-white shadow-lg">
              <p className="font-heading text-lg font-bold leading-snug sm:text-xl">{brochureStories.heading}</p>
            </div>
            <span aria-hidden="true" className="mv-rule mt-8" />
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-muted">{brochureStories.intro}</p>
            <h2 className="mt-8 text-3xl font-bold text-brand-primary sm:text-4xl">{brochureStories.question}</h2>
            <ul className="mt-8 space-y-6">
              {brochureStories.stories.map((story, index) => {
                const Icon = storyIcons[index] ?? Sunrise;
                return (
                  <li key={story.title} className="flex gap-4">
                    <IconTile Icon={Icon} tone="white" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-brand-primary">{story.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-brand-text">{story.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 border-l-4 border-brand-secondary pl-5">
              <p className="mv-eyebrow text-[0.68rem] text-brand-primary">{brochureStories.closingTitle}</p>
              <p className="mt-2 font-heading text-lg font-bold leading-snug text-brand-primary">{brochureStories.closing}</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div {...reveal("right", 1)} className="mv-chevrons relative isolate overflow-hidden rounded-[2rem] p-7 text-brand-white sm:p-9">
              <span aria-hidden="true" className="mv-rule" />
              <h2 className="mt-5 text-2xl font-bold leading-snug sm:text-3xl">{brochureStories.concernsTitle}</h2>
              <p className="mv-eyebrow mt-3 text-[0.68rem] text-brand-secondary">{brochureStories.concernsStrapline}</p>
              <p className="mt-6 font-semibold text-brand-white">{brochureStories.concernsLead}</p>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {brochureStories.concerns.map((concern) => (
                  <li key={concern} className="flex items-start gap-2.5 text-sm leading-6 text-brand-white/90">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-secondary" />
                    {concern}
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-heading text-base font-semibold italic leading-snug text-brand-white/90">{brochureStories.quote}</p>
            </div>

            <div {...reveal("up", 2)} className="rounded-[2rem] border-2 border-brand-secondary bg-brand-white p-7 sm:p-8">
              <p className="font-heading text-lg font-bold leading-snug text-brand-primary">{brochureStories.cta}</p>
              <p className="mt-2 text-sm text-brand-muted">{brochureStories.footerLine}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/book-appointment">Book an Appointment</Button>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 font-heading text-base font-bold tracking-[0.06em] text-brand-primary transition-colors hover:text-brand-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <Phone aria-hidden="true" size={18} className="text-brand-secondary" />
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
