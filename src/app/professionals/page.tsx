import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Award, GraduationCap, Languages, Stethoscope, type LucideIcon } from "lucide-react";
import { ProfessionalCard } from "@/components/features/professionals/ProfessionalCard";
import { ProfessionalDirectory } from "@/components/features/professionals/ProfessionalDirectory";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/data/images";
import { services } from "@/data/services";
import { getProfessionals } from "@/lib/professionals/api";
import type { Professional } from "@/lib/professionals/types";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "Our Healthcare Professionals",
  description:
    "Meet the healthcare professionals of Medivue International: qualifications, specialisations, languages and ways to consult.",
  path: "/professionals",
});

const profileFields: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: "Qualifications", text: "Verified degrees, registrations and training.", Icon: GraduationCap },
  { title: "Specialisation", text: "The areas of care each professional focuses on.", Icon: Stethoscope },
  { title: "Experience", text: "Clinical background and years of practice.", Icon: Award },
  { title: "Languages", text: "The languages each professional can consult in.", Icon: Languages },
];

export default function ProfessionalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Professionals"
        title="Our Healthcare Professionals"
        description="Physiotherapists, rehabilitation specialists, dietitians and nurses who work as one team around your recovery."
        image={{ ...siteImages.professionalNeckAssessment, caption: "Illustrative photos; pictured people are not identified as Medivue professionals." }}
        secondaryImage={siteImages.brandScrubsRehab}
      />

      <Section tone="white" aria-label="Professional directory">
        <Container>
          <Suspense fallback={<DirectorySkeleton />}>
            <DirectoryContent />
          </Suspense>
        </Container>
      </Section>

      <Section tone="soft" watermark>
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Disciplines"
            title="Services our professionals support"
            description="Browse the service categories or contact Medivue for more information."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.slug} {...reveal("up", index % 3)}>
                <Link
                  href={service.href}
                  className="mv-card mv-card-hover group flex h-full items-center gap-4 p-4 pt-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                >
                  <IconTile Icon={service.Icon} size="sm" />
                  <span className="flex-1">
                    <span className="block font-heading text-base font-bold text-brand-primary">{service.name}</span>
                    <span className="mt-0.5 block text-sm text-brand-muted">{service.description}</span>
                  </span>
                  <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-brand-secondary transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Speak with the team"
        title="Find the right professional for you"
        description="Call Medivue to ask which professional and service may suit your needs, or request an appointment online."
      />
    </>
  );
}

// The directory shows only professionals published in the Medivue backend (see
// src/lib/professionals/api.ts): one card each, and nothing else. Until there are any, the page
// explains what each profile will hold. Search and filters appear once the list is long enough
// to need them.
const MIN_PROFILES_FOR_FILTERS = 4;

async function DirectoryContent() {
  const { professionals, source } = await getProfessionals();

  // Development server without an API: the "coming soon" state, plus one demo card to review.
  if (source === "sample") {
    return (
      <>
        <DirectoryEmptyState unavailable={false} />
        {professionals[0] ? <DemoCard professional={professionals[0]} /> : null}
      </>
    );
  }

  if (!professionals.length) return <DirectoryEmptyState unavailable={source === "error"} />;

  const searchable = professionals.length >= MIN_PROFILES_FOR_FILTERS;
  return (
    <>
      <SectionHeading
        level="h2"
        align="left"
        subtitle={searchable ? "Find a professional" : "Our team"}
        title="Meet our healthcare professionals"
        description={
          searchable
            ? "Search by name, specialisation or condition, or narrow the list by discipline, clinic and type of visit."
            : "Get to know the professionals who support your recovery at Medivue."
        }
      />
      <div className="mt-10">
        <ProfessionalDirectory professionals={professionals} filters={searchable} />
      </div>
    </>
  );
}

function DemoCard({ professional }: { professional: Professional }) {
  return (
    <div className="mt-16 grid items-start gap-8 border-t border-brand-border pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
      <div {...reveal("up")}>
        <p className="mv-eyebrow text-brand-primary">Demo</p>
        <h2 className="mt-3 text-2xl font-bold leading-tight text-brand-primary sm:text-3xl">How a professional’s card will look</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-brand-muted">
          Each professional entered in the Medivue backend gets a card like this one, with a full profile behind “View profile”.
          Only professionals whose details have been entered are shown.
        </p>
        <Notice surface="white" className="mt-6 max-w-xl" title="Development server only">
          This demo appears only while running the site locally without MEDIVUE_API_URL. The live website never shows it.
        </Notice>
      </div>
      <div {...reveal("up", 1)}>
        <ProfessionalCard professional={professional} />
      </div>
    </div>
  );
}

function DirectoryEmptyState({ unavailable }: { unavailable: boolean }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div {...reveal("left")} className="mv-panel flex min-h-[22rem] flex-col justify-end p-8 pl-10 sm:p-10 sm:pl-12">
        <span aria-hidden="true" className="mv-rule mb-5" />
        {unavailable ? (
          <>
            <p className="mv-eyebrow text-brand-secondary">Profiles unavailable</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Professional profiles could not be loaded just now.</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-brand-white/85">
              Please try again shortly, or{" "}
              <Link href="/contact" className="font-semibold text-brand-white underline underline-offset-4">
                contact Medivue
              </Link>{" "}
              to find the right professional.
            </p>
          </>
        ) : (
          <>
            <p className="mv-eyebrow text-brand-secondary">Profiles coming soon</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Professional profiles will be shared here.</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-brand-white/85">
              Medivue’s directory will be updated when verified professional information is available.
            </p>
          </>
        )}
      </div>
      <div>
        <SectionHeading
          level="h2"
          align="left"
          subtitle="What to expect"
          title="Care led by qualified professionals"
          description="Each published profile will carry approved details, so you know who you are speaking with."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {profileFields.map(({ title, text, Icon }, index) => (
            <li key={title} {...reveal("up", index + 1)} className="mv-card mv-card-hover flex items-start gap-4 p-5 pt-7">
              <IconTile Icon={Icon} size="sm" />
              <div>
                <h3 className="font-heading text-base font-bold text-brand-primary">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-brand-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DirectorySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading professionals" className="animate-pulse">
      <div className="h-3 w-40 rounded bg-brand-border/60" />
      <div className="mt-4 h-9 w-2/3 max-w-lg rounded bg-brand-border/60" />
      <div className="mt-10 h-36 rounded-md bg-brand-border/40" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-96 rounded-md bg-brand-border/40" />
        ))}
      </div>
    </div>
  );
}
