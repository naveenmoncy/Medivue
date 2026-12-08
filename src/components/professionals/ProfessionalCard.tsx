import Image from "next/image";
import Link from "next/link";
import {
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
import type { ConsultationMode, ProfessionalProfile } from "@/types/professional";

interface ProfessionalCardProps {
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

function ProfileSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Languages;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4">
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
        <Icon aria-hidden="true" size={15} className="text-brand-primary" />
        {title}
      </h3>
      <div className="mt-2 text-sm leading-6 text-brand-text">{children}</div>
    </div>
  );
}

export function ProfessionalCard({ professional, isDemonstration = false }: ProfessionalCardProps) {
  const qualifications = visibleValues(professional.qualifications);
  const specialisations = visibleValues(professional.specialisations);
  const languages = visibleValues(professional.languages);
  const services = visibleValues(professional.services);
  const clinicLocations = professional.clinicLocations?.filter((location) => location.name.trim()) ?? [];
  const consultationModes = [...new Set(professional.consultationModes ?? [])];
  const biography = professional.biography?.trim();
  const registrationParts = [
    professional.registrationDetails?.authority?.trim(),
    professional.registrationDetails?.registrationNumber?.trim(),
  ].filter((value): value is string => Boolean(value));
  const previewQuery = professional.slug === "demo-profile-minimal"
    ? "?preview=1&minimal=1"
    : "?preview=1";
  const profileHref = `/professionals/${professional.slug}${isDemonstration ? previewQuery : ""}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-brand-white brand-shadow">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-primary-soft">
        {professional.profileImage?.src ? (
          <Image
            src={professional.profileImage.src}
            alt={professional.profileImage.alt || `Profile photograph of ${professional.fullName}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`No profile photograph available for ${professional.fullName}`}
            className="grid size-full place-items-center bg-brand-primary-soft text-brand-primary"
          >
            <UserRound aria-hidden="true" size={56} strokeWidth={1.2} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-semibold leading-tight text-brand-text">{professional.fullName}</h2>
          {professional.designation?.trim() ? (
            <p className="mt-1 text-sm font-medium text-brand-primary">{professional.designation}</p>
          ) : null}
          {professional.professionalCategory?.trim() ? (
            <p className="mt-2 inline-flex rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-semibold text-brand-primary">
              {professional.professionalCategory}
            </p>
          ) : null}
        </div>

        {qualifications.length ? (
          <p className="mt-4 border-t border-brand-border pt-4 text-sm leading-6 text-brand-muted">
            {qualifications.join(" · ")}
          </p>
        ) : null}

        {specialisations.length ? (
          <div className="mt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-muted">Specialisations</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {specialisations.map((specialisation) => (
                <li key={specialisation} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-text">
                  {specialisation}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {typeof professional.experienceYears === "number" && professional.experienceYears > 0 ? (
          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-text">
            <Clock3 aria-hidden="true" size={16} className="text-brand-primary" />
            {professional.experienceYears} {professional.experienceYears === 1 ? "year" : "years"} of experience
          </p>
        ) : null}

        {biography ? <p className="mt-4 line-clamp-4 text-sm leading-6 text-brand-muted">{biography}</p> : null}

        {languages.length ? (
          <ProfileSection title="Languages" icon={Languages}>
            {languages.join(", ")}
          </ProfileSection>
        ) : null}
        {services.length ? (
          <ProfileSection title="Services" icon={Stethoscope}>
            {services.join(", ")}
          </ProfileSection>
        ) : null}
        {clinicLocations.length ? (
          <ProfileSection title="Clinic locations" icon={MapPin}>
            <ul className="space-y-1">
              {clinicLocations.map((location) => (
                <li key={`${location.slug ?? location.name}-${location.city ?? ""}`}>
                  {location.slug ? (
                    <Link href={`/clinics/${location.slug}`} className="text-brand-primary hover:underline">
                      {[location.name, location.city].filter(Boolean).join(", ")}
                    </Link>
                  ) : (
                    [location.name, location.city].filter(Boolean).join(", ")
                  )}
                </li>
              ))}
            </ul>
          </ProfileSection>
        ) : null}
        {consultationModes.length ? (
          <ProfileSection title="Consultation modes" icon={Building2}>
            <ul className="flex flex-wrap gap-x-3 gap-y-2">
              {consultationModes.map((mode) => {
                const Icon = consultationModeIcons[mode];
                return (
                  <li key={mode} className="inline-flex items-center gap-1.5">
                    <Icon aria-hidden="true" size={15} className="text-brand-primary" />
                    {consultationModeLabels[mode]}
                  </li>
                );
              })}
            </ul>
          </ProfileSection>
        ) : null}
        {registrationParts.length ? (
          <ProfileSection title="Registration" icon={Building2}>
            {registrationParts.join(" · ")}
          </ProfileSection>
        ) : null}

        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
          <Button href={profileHref} variant="outline" className="w-full sm:flex-1">
            View Profile
          </Button>
          <Button href="/book-appointment" className="w-full sm:flex-1">
            Book Appointment
          </Button>
        </div>
      </div>
    </article>
  );
}
