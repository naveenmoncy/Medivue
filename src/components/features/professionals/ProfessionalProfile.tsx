import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BriefcaseMedical,
  CalendarClock,
  CircleCheck,
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { consultationModeIcons } from "@/components/features/professionals/ProfessionalAvatar";
import { experienceLabel } from "@/components/features/professionals/ProfessionalCard";
import { ProfessionalPortrait } from "@/components/features/professionals/ProfessionalPortrait";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { consultationModeLabels, type Professional } from "@/lib/professionals/types";
import { reveal } from "@/lib/motion";

interface ProfessionalProfileProps {
  professional: Professional;
}

function ProfileBlock({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} {...reveal("up")} className="border-t border-brand-border pt-8 first:border-t-0 first:pt-0">
      <h2 id={id} className="font-heading text-xl font-bold text-brand-primary sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Fact({ Icon, label, children }: { Icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <Icon aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-secondary" />
      <div className="min-w-0">
        <dt className="mv-eyebrow text-[0.58rem] text-brand-muted">{label}</dt>
        <dd className="mt-1 text-sm leading-6 text-brand-text">{children}</dd>
      </div>
    </div>
  );
}

// A professional's full profile page: banner with portrait, the profile itself, and an
// "at a glance" card that stays in view on large screens. Sections without data are left out.
export function ProfessionalProfile({ professional }: ProfessionalProfileProps) {
  const {
    name,
    designation,
    discipline,
    qualifications,
    experienceYears,
    specialisations,
    conditionsTreated,
    clinics,
    consultationModes,
    languages,
    availability,
    summary,
    biography,
    education,
    registrations,
    memberships,
    awards,
    acceptingAppointments,
    isSample,
  } = professional;
  const linkedServices = professional.services.map((item) => ({
    ...item,
    service: item.slug ? services.find((service) => service.slug === item.slug) : undefined,
  }));
  const about = biography.length ? biography : summary ? [summary] : [];

  return (
    <>
      <PageHero
        eyebrow={designation ?? discipline ?? "Healthcare professional"}
        title={name}
        crumb={name}
        parent={{ label: "Professionals", href: "/professionals" }}
        description={summary}
        aside={<ProfessionalPortrait professional={professional} />}
      >
        {qualifications.length || experienceYears !== undefined ? (
          <ul className="flex flex-wrap gap-2" aria-label="Credentials">
            {qualifications.map((item) => (
              <li key={item} className="rounded-full bg-brand-primary-soft px-3 py-1.5 text-xs font-semibold text-brand-primary">
                {item}
              </li>
            ))}
            {experienceYears !== undefined ? (
              <li className="inline-flex items-center gap-1.5 rounded-full border border-brand-secondary/60 bg-brand-secondary-soft/40 px-3 py-1.5 text-xs font-semibold text-brand-primary">
                <BriefcaseMedical aria-hidden="true" size={14} />
                {experienceLabel(experienceYears)}
              </li>
            ) : null}
          </ul>
        ) : null}
        <div className="mt-7 flex flex-wrap gap-3">
          {acceptingAppointments ? <Button href="/book-appointment">Book an appointment</Button> : null}
          <Button href={siteConfig.phoneHref} variant="outline">
            <Phone aria-hidden="true" size={16} /> Call Medivue
          </Button>
        </div>
        {isSample ? (
          <Notice surface="white" className="mt-6 max-w-xl" title="Sample profile">
            Placeholder data shown only on the development server. It is never published on the live website.
          </Notice>
        ) : null}
      </PageHero>

      <Section tone="white">
        <Container>
          <Link
            href="/professionals"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <ArrowLeft aria-hidden="true" size={16} /> All professionals
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
            <div className="space-y-10">
              {about.length ? (
                <ProfileBlock id="profile-about" title="About">
                  <div className="space-y-4 text-base leading-7 text-brand-muted">
                    {about.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </ProfileBlock>
              ) : null}

              {specialisations.length ? (
                <ProfileBlock id="profile-specialisations" title="Areas of specialisation">
                  <ul className="flex flex-wrap gap-2">
                    {specialisations.map((item) => (
                      <li key={item} className="rounded-full bg-brand-primary-soft px-4 py-2 text-sm font-semibold text-brand-primary">
                        {item}
                      </li>
                    ))}
                  </ul>
                </ProfileBlock>
              ) : null}

              {conditionsTreated.length ? (
                <ProfileBlock id="profile-conditions" title="Conditions treated">
                  <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {conditionsTreated.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-brand-text">
                        <CircleCheck aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </ProfileBlock>
              ) : null}

              {linkedServices.length ? (
                <ProfileBlock id="profile-services" title="Services">
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {linkedServices.map(({ name: serviceName, service }) =>
                      service ? (
                        <li key={serviceName}>
                          <Link
                            href={service.href}
                            className="mv-card mv-card-hover group flex h-full items-center gap-4 p-4 pt-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                          >
                            <IconTile Icon={service.Icon} size="sm" />
                            <span className="flex-1 font-heading text-base font-bold text-brand-primary">{service.name}</span>
                            <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-brand-secondary transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ) : (
                        <li key={serviceName} className="mv-card flex h-full items-center gap-4 p-4 pt-6">
                          <IconTile Icon={Stethoscope} size="sm" />
                          <span className="font-heading text-base font-bold text-brand-primary">{serviceName}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </ProfileBlock>
              ) : null}

              {education.length ? (
                <ProfileBlock id="profile-education" title="Education and training">
                  <ul className="space-y-4">
                    {education.map((item) => (
                      <li key={`${item.degree}-${item.institution ?? ""}-${item.year ?? ""}`} className="flex items-start gap-4">
                        <IconTile Icon={GraduationCap} size="sm" tone="soft" />
                        <div>
                          <p className="font-semibold text-brand-text">{item.degree}</p>
                          {item.institution || item.year ? (
                            <p className="mt-0.5 text-sm text-brand-muted">{[item.institution, item.year].filter(Boolean).join(", ")}</p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </ProfileBlock>
              ) : null}

              {memberships.length || awards.length ? (
                <ProfileBlock id="profile-recognition" title="Memberships and awards">
                  <ul className="space-y-3">
                    {[...memberships.map((item) => ({ item, Icon: BadgeCheck })), ...awards.map((item) => ({ item, Icon: Award }))].map(({ item, Icon }) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-brand-text">
                        <Icon aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-brand-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </ProfileBlock>
              ) : null}
            </div>

            <aside aria-labelledby="profile-glance" className="lg:sticky lg:top-28 lg:self-start">
              <div className="mv-card p-6 pt-8">
                <h2 id="profile-glance" className="mv-eyebrow text-[0.68rem] text-brand-primary">
                  At a glance
                </h2>
                <dl className="mt-3 divide-y divide-brand-border">
                  {discipline ? (
                    <Fact Icon={Stethoscope} label="Discipline">
                      {discipline}
                    </Fact>
                  ) : null}
                  {experienceYears !== undefined ? (
                    <Fact Icon={BriefcaseMedical} label="Experience">
                      {experienceLabel(experienceYears)}
                    </Fact>
                  ) : null}
                  {qualifications.length ? (
                    <Fact Icon={GraduationCap} label="Qualifications">
                      {qualifications.join(", ")}
                    </Fact>
                  ) : null}
                  {languages.length ? (
                    <Fact Icon={Languages} label="Languages">
                      {languages.join(", ")}
                    </Fact>
                  ) : null}
                  {clinics.length ? (
                    <Fact Icon={MapPin} label={clinics.length === 1 ? "Clinic" : "Clinics"}>
                      <ul className="flex flex-wrap gap-x-3 gap-y-1">
                        {clinics.map((clinic) => (
                          <li key={clinic.name}>
                            {clinic.slug ? (
                              <Link href={`/clinics/${clinic.slug}`} className="font-semibold text-brand-primary underline-offset-4 hover:underline">
                                {clinic.name}
                              </Link>
                            ) : (
                              clinic.name
                            )}
                          </li>
                        ))}
                      </ul>
                    </Fact>
                  ) : null}
                  {consultationModes.length ? (
                    <Fact Icon={consultationModeIcons[consultationModes[0]]} label="Sees patients by">
                      <ul className="space-y-1">
                        {consultationModes.map((mode) => {
                          const Icon = consultationModeIcons[mode];
                          return (
                            <li key={mode} className="inline-flex w-full items-center gap-2">
                              <Icon aria-hidden="true" size={15} className="text-brand-primary" />
                              {consultationModeLabels[mode]}
                            </li>
                          );
                        })}
                      </ul>
                    </Fact>
                  ) : null}
                  {availability ? (
                    <Fact Icon={CalendarClock} label="Availability">
                      {availability}
                    </Fact>
                  ) : null}
                  {registrations.length ? (
                    <Fact Icon={BadgeCheck} label={registrations.length === 1 ? "Registration" : "Registrations"}>
                      <ul className="space-y-1">
                        {registrations.map((item) => (
                          <li key={`${item.body}-${item.number ?? ""}`}>
                            {item.body}
                            {item.number ? <span className="text-brand-muted">: {item.number}</span> : null}
                          </li>
                        ))}
                      </ul>
                    </Fact>
                  ) : null}
                </dl>
                <div className="mt-5 flex flex-col gap-3 border-t border-brand-border pt-6">
                  {acceptingAppointments ? (
                    <Button href="/book-appointment">Book an appointment</Button>
                  ) : (
                    <p className="rounded-md bg-brand-soft p-3 text-center text-sm font-semibold text-brand-muted">Not taking new bookings at present</p>
                  )}
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-brand-primary underline-offset-4 hover:underline"
                  >
                    <Phone aria-hidden="true" size={15} className="text-brand-secondary" /> {siteConfig.phone}
                  </a>
                </div>
              </div>
            </aside>
          </div>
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
