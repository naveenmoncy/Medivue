import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Clock3,
  House,
  Languages,
  MapPin,
  Stethoscope,
  UserRound,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { ConsultationMode, ProfessionalProfile } from "@/types/professional";

interface ProfessionalProfileDetailProps {
  professional: ProfessionalProfile;
  isDemonstration?: boolean;
}

const consultationModeLabels: Record<ConsultationMode, string> = {
  clinic: "Clinic consultation",
  "home-visit": "Home visit",
  online: "Online consultation",
};

const consultationModeIcons: Record<ConsultationMode, typeof Building2> = {
  clinic: Building2,
  "home-visit": House,
  online: Video,
};

function visibleValues(values?: string[]) {
  return values?.map((value) => value.trim()).filter(Boolean) ?? [];
}

function InformationSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Languages;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-brand-border bg-brand-white p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-base font-semibold text-brand-text">
        <Icon aria-hidden="true" size={18} className="text-brand-primary" />
        {title}
      </h2>
      <div className="mt-3 text-sm leading-6 text-brand-muted">{children}</div>
    </section>
  );
}

export function ProfessionalProfileDetail({ professional, isDemonstration = false }: ProfessionalProfileDetailProps) {
  const qualifications = visibleValues(professional.qualifications);
  const specialisations = visibleValues(professional.specialisations);
  const languages = visibleValues(professional.languages);
  const services = visibleValues(professional.services);
  const locations = professional.clinicLocations?.filter((location) => location.name.trim()) ?? [];
  const consultationModes = [...new Set(professional.consultationModes ?? [])];
  const biography = professional.biography?.trim();
  const registration = [
    professional.registrationDetails?.authority?.trim(),
    professional.registrationDetails?.registrationNumber?.trim(),
  ].filter((value): value is string => Boolean(value));
  const previewHref = professional.slug === "demo-profile-minimal"
    ? "/professionals?preview=1&minimal=1"
    : "/professionals?preview=1";

  return (
    <>
      {isDemonstration ? (
        <div role="note" className="border-b border-brand-secondary bg-brand-secondary/25 px-4 py-3 text-center text-sm font-bold tracking-wide text-brand-text">
          DEMONSTRATION PROFILE – NOT A REAL MEDIVUE EMPLOYEE
        </div>
      ) : null}
      <section className="bg-brand-soft py-12 sm:py-16 lg:py-20">
        <Container>
          <Link href={isDemonstration ? previewHref : "/professionals"} className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-brand-primary hover:underline">
            <ArrowLeft aria-hidden="true" size={16} /> Back to professionals
          </Link>
          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brand-border bg-brand-primary-soft lg:aspect-[4/5]">
              {professional.profileImage?.src ? (
                <Image
                  src={professional.profileImage.src}
                  alt={professional.profileImage.alt || `Profile photograph of ${professional.fullName}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div role="img" aria-label={`No profile photograph available for ${professional.fullName}`} className="grid size-full place-items-center text-brand-primary">
                  <UserRound aria-hidden="true" size={72} strokeWidth={1.2} />
                </div>
              )}
            </div>
            <div>
              {professional.professionalCategory?.trim() ? (
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-primary">{professional.professionalCategory}</p>
              ) : null}
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">{professional.fullName}</h1>
              {professional.designation?.trim() ? <p className="mt-3 text-lg font-medium text-brand-muted">{professional.designation}</p> : null}
              {qualifications.length ? <p className="mt-4 text-sm leading-6 text-brand-muted">{qualifications.join(" · ")}</p> : null}
              {typeof professional.experienceYears === "number" && professional.experienceYears > 0 ? (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-text">
                  <Clock3 aria-hidden="true" size={17} className="text-brand-primary" />
                  {professional.experienceYears} {professional.experienceYears === 1 ? "year" : "years"} of experience
                </p>
              ) : null}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/book-appointment">Book an Appointment</Button>
                <Button href="/contact" variant="outline">Contact Medivue</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-white py-12 sm:py-16">
        <Container className="grid gap-5 md:grid-cols-2">
          {biography ? (
            <InformationSection title="Professional biography" icon={UserRound}>
              <p>{biography}</p>
            </InformationSection>
          ) : null}
          {specialisations.length ? (
            <InformationSection title="Specialisations" icon={Stethoscope}>
              <ul className="flex flex-wrap gap-2">
                {specialisations.map((specialisation) => (
                  <li key={specialisation} className="rounded-full bg-brand-soft px-3 py-1 text-sm text-brand-text">{specialisation}</li>
                ))}
              </ul>
            </InformationSection>
          ) : null}
          {languages.length ? (
            <InformationSection title="Languages" icon={Languages}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {languages.map((language) => <li key={language}>{language}</li>)}
              </ul>
            </InformationSection>
          ) : null}
          {services.length ? (
            <InformationSection title="Services offered" icon={Stethoscope}>
              <ul className="space-y-1">{services.map((service) => <li key={service}>{service}</li>)}</ul>
            </InformationSection>
          ) : null}
          {locations.length ? (
            <InformationSection title="Clinic locations" icon={MapPin}>
              <ul className="space-y-2">
                {locations.map((location) => (
                  <li key={`${location.slug ?? location.name}-${location.city ?? ""}`}>
                    {location.slug ? (
                      <Link href={`/clinics/${location.slug}`} className="text-brand-primary hover:underline">
                        {[location.name, location.city].filter(Boolean).join(", ")}
                      </Link>
                    ) : [location.name, location.city].filter(Boolean).join(", ")}
                  </li>
                ))}
              </ul>
            </InformationSection>
          ) : null}
          {consultationModes.length ? (
            <InformationSection title="Consultation modes" icon={Building2}>
              <ul className="space-y-2">
                {consultationModes.map((mode) => {
                  const Icon = consultationModeIcons[mode];
                  return <li key={mode} className="flex items-center gap-2"><Icon aria-hidden="true" size={16} className="text-brand-primary" />{consultationModeLabels[mode]}</li>;
                })}
              </ul>
            </InformationSection>
          ) : null}
          {registration.length ? (
            <InformationSection title="Professional registration" icon={Building2}>
              <p>{registration.join(" · ")}</p>
            </InformationSection>
          ) : null}
        </Container>
      </section>
    </>
  );
}
