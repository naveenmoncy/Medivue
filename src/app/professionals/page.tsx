import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, GraduationCap, Languages, Stethoscope, UserRound, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { professionals } from "@/data/professionals";
import { siteImages } from "@/data/images";
import { services } from "@/data/services";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Our Healthcare Professionals | Medivue",
  description:
    "Learn about Medivue’s healthcare professionals and explore the services they support.",
};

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
        description="Physiotherapists, rehabilitation specialists, dietitians and nurses who work as one team around your recovery. Individual profiles are being prepared."
        image={{ src: siteImages.womensHealth.src, alt: siteImages.womensHealth.alt, caption: "Illustrative stock photo; pictured people are not identified as Medivue professionals." }}
      />

      <Section tone="white" aria-label="Professional directory">
        <Container>
          {professionals.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {professionals.map((professional) => (
                <li key={professional.slug} className="flex h-full flex-col overflow-hidden rounded-3xl bg-brand-white ring-1 ring-brand-border">
                  {professional.photograph ? (
                    <div className="relative aspect-[4/3] overflow-hidden mv-slant-edge">
                      <Image
                        src={professional.photograph}
                        alt={`Photograph of ${professional.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="mv-chevrons grid aspect-[4/3] place-items-center text-brand-white">
                      <UserRound aria-hidden="true" size={40} strokeWidth={1.5} />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    {professional.specialisation ? <p className="mv-eyebrow text-[0.68rem] text-brand-primary">{professional.specialisation}</p> : null}
                    <h2 className="mt-2 text-xl font-bold text-brand-primary">{professional.name}</h2>
                    {professional.qualifications?.length ? (
                      <p className="mt-2 text-sm font-semibold text-brand-text">{professional.qualifications.join(" · ")}</p>
                    ) : null}
                    {professional.experience ? <p className="mt-2 text-sm text-brand-muted">{professional.experience}</p> : null}
                    {professional.profileDetails ? <p className="mt-3 text-sm leading-6 text-brand-muted">{professional.profileDetails}</p> : null}
                    {professional.languages?.length ? (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Languages">
                        {professional.languages.map((language) => (
                          <li key={language} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary">
                            {language}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div {...reveal("left")} className="mv-chevrons relative isolate flex flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-brand-white sm:p-10">
                <span aria-hidden="true" className="mv-rule mb-5" />
                <p className="mv-eyebrow text-brand-secondary">Profiles coming soon</p>
                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Professional profiles will be shared here.</h2>
                <p className="mt-4 max-w-md text-base leading-7 text-brand-white/85">
                  Medivue’s directory will be updated when verified professional information is available.
                </p>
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
                    <li key={title} {...reveal("up", index + 1)} className="flex items-start gap-4 rounded-2xl bg-brand-white p-5 ring-1 ring-brand-border">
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
          )}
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
                  className="group flex h-full items-center gap-4 rounded-2xl bg-brand-white p-4 ring-1 ring-brand-border transition-all hover:-translate-y-0.5 hover-brand-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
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
