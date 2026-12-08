import { CookingPot, MoonStar, Phone, Shirt, Sunrise, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { MarkedText } from "@/components/ui/MarkedText";
import { siteConfig } from "@/config/site";
import { brochureStories } from "@/data/brand";
import { reveal } from "@/lib/motion";

const storyIcons: LucideIcon[] = [Sunrise, CookingPot, Shirt, MoonStar];

// "Is this your story?" from the Medivue brochure: everyday moments of pain, the concerns people
// bring, and the reassurance that there is help.
export function StoriesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div {...reveal("left")}>
            {/* The brochure's blue headline tag, leaning at the brand slant. */}
            <div className="mv-icon mv-icon-primary inline-grid px-7 py-4">
              <p className="font-heading text-lg font-bold leading-snug sm:text-xl">{brochureStories.heading}</p>
            </div>
            <p className="mt-8 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">{brochureStories.intro}</p>
            <span aria-hidden="true" className="mv-rule mt-10" />
            <h2 className="mt-5 text-[1.9rem] font-bold leading-[1.12] text-brand-primary sm:text-4xl lg:text-[2.75rem]">
              <MarkedText text={brochureStories.question} />
            </h2>
            <ul className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {brochureStories.stories.map((story, index) => {
                const Icon = storyIcons[index] ?? Sunrise;
                return (
                  <li key={story.title} {...reveal("up", index)} className="flex gap-4">
                    <IconTile Icon={Icon} tone={index % 2 === 0 ? "primary" : "soft"} />
                    <div>
                      <h3 className="font-heading text-base font-bold leading-snug text-brand-primary">{story.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-brand-text">{story.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-12 border-l-4 border-brand-secondary pl-5">
              <p className="mv-eyebrow text-[0.68rem] text-brand-primary">{brochureStories.closingTitle}</p>
              <p className="mt-2 font-heading text-lg font-bold leading-snug text-brand-primary sm:text-xl">{brochureStories.closing}</p>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:pt-2">
            <div {...reveal("right", 1)} className="mv-panel p-8 pl-10 sm:p-10 sm:pl-12">
              <span aria-hidden="true" className="mv-rule" />
              <h2 className="mt-5 text-2xl font-bold leading-snug sm:text-3xl">{brochureStories.concernsTitle}</h2>
              <p className="mv-eyebrow mt-3 text-[0.68rem] text-brand-secondary">{brochureStories.concernsStrapline}</p>
              <p className="mt-7 font-semibold text-brand-white">{brochureStories.concernsLead}</p>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {brochureStories.concerns.map((concern) => (
                  <li key={concern} className="flex items-start gap-2.5 text-sm leading-6 text-brand-white/90">
                    <span aria-hidden="true" className="mt-2 h-2 w-1 shrink-0 -skew-x-12 bg-brand-secondary" />
                    {concern}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/15 pt-6 font-heading text-base font-semibold italic leading-snug text-brand-white/90">{brochureStories.quote}</p>
            </div>

            <div {...reveal("up", 2)} className="mv-card p-7 sm:p-8">
              <p className="font-heading text-xl font-bold leading-snug text-brand-primary">{brochureStories.cta}</p>
              <p className="mt-2 text-sm text-brand-muted">{brochureStories.footerLine}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href="/book-appointment">Book an Appointment</Button>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 font-heading text-base font-bold tracking-[0.06em] text-brand-primary transition-colors hover:text-brand-bridge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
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
