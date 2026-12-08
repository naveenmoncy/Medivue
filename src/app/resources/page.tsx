import type { Metadata } from "next";
import Image from "next/image";
import { BookOpenCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { resourceCategories } from "@/data/resources";
import { reveal } from "@/lib/motion";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Health and Wellness Resources | Medivue",
  description: "Explore Medivue’s planned health and wellness education categories.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Learn and explore"
        crumb="Resources"
        title="Health and Wellness Resources"
        description="Clear, trustworthy guidance on movement, recovery and healthy living from the Medivue team."
        image={{ ...siteImages.tableExerciseGuidance, caption: "Illustrative stock photos." }}
        secondaryImage={siteImages.nutrition}
      >
        <Notice surface="white" className="max-w-2xl">
          Articles are being prepared and will be published after review by qualified Medivue professionals. This page does not provide individual medical advice.
        </Notice>
      </PageHero>

      <Section tone="white">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resourceCategories.map((category, index) => (
              <article key={category.title} {...reveal("up", index % 3)} className="mv-card mv-card-hover flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden mv-slant-edge">
                  <Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Resource category {String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-xl font-bold text-brand-primary">{category.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{category.description}</p>
                  <p className="mt-auto flex items-center gap-2 border-t border-brand-border pt-4 text-sm font-medium text-brand-muted">
                    <BookOpenCheck aria-hidden="true" className="shrink-0 text-brand-primary" size={18} />
                    Articles are being prepared
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-brand-muted">Illustrative images; they do not identify Medivue staff or patients.</p>
        </Container>
      </Section>

      <CtaBand
        eyebrow="While resources are prepared"
        title="Explore Medivue services"
        description="Browse the service categories or contact Medivue for more information about care options."
      >
        <Button href="/services" variant="secondary">
          Explore Services
        </Button>
        <Button href="/contact" variant="light">
          Contact Medivue
        </Button>
      </CtaBand>
    </>
  );
}
