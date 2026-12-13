import Link from "next/link";
import { BriefcaseMedical, Building2, Languages } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { consultationModeIcons, ProfessionalAvatar } from "@/components/features/professionals/ProfessionalAvatar";
import type { ConsultationMode, Professional } from "@/lib/professionals/types";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";

const MAX_SPECIALISATIONS = 3;

const shortModeLabels: Record<ConsultationMode, string> = {
  clinic: "Clinic",
  home: "Home visits",
  online: "Online",
};

interface ProfessionalCardProps {
  professional: Professional;
  /** Heading level of the name, so the card fits the page outline it is placed in. */
  headingLevel?: "h2" | "h3";
}

export function experienceLabel(years: number): string {
  return years === 0 ? "Less than a year of experience" : `${years} ${years === 1 ? "year" : "years"} of experience`;
}

// One professional in the directory: who they are, what they focus on, where and how they see
// patients, and the two next steps. Every field is optional apart from the name, so the card
// stays tidy whatever the backend has filled in.
export function ProfessionalCard({ professional, headingLevel: Heading = "h3" }: ProfessionalCardProps) {
  const {
    slug,
    name,
    designation,
    discipline,
    qualifications,
    experienceYears,
    specialisations,
    clinics,
    languages,
    consultationModes,
    summary,
    acceptingAppointments,
    isSample,
  } = professional;
  const profileHref = `/professionals/${slug}`;
  const shownSpecialisations = specialisations.slice(0, MAX_SPECIALISATIONS);
  const hiddenSpecialisations = specialisations.length - shownSpecialisations.length;

  return (
    <article className="mv-card mv-card-hover flex h-full flex-col">
      {isSample ? (
        <span className="absolute right-4 top-4 z-[3] rounded-full bg-brand-secondary-soft px-2.5 py-1 font-heading text-[0.6rem] font-bold uppercase tracking-[0.16em] text-brand-primary">
          Demo
        </span>
      ) : null}

      {/* Below 360px a slightly smaller portrait and gap leave room for the discipline label. */}
      <div className="flex items-start gap-4 px-5 pb-5 pt-8 max-[22.5rem]:gap-3 sm:gap-5 sm:px-6">
        <Link href={profileHref} tabIndex={-1} aria-hidden="true" className="w-20 shrink-0 max-[22.5rem]:w-16 sm:w-[6.5rem]">
          <ProfessionalAvatar professional={professional} sizes="112px" />
        </Link>
        <div className={`min-w-0 flex-1 ${isSample ? "pr-12" : ""}`}>
          {discipline ? <p className="mv-eyebrow text-[0.6rem] text-brand-primary">{discipline}</p> : null}
          <Heading className="mt-2 text-lg font-bold leading-snug text-brand-primary [overflow-wrap:anywhere]">
            <Link
              href={profileHref}
              className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              {name}
            </Link>
          </Heading>
          {designation ? <p className="mt-1 text-sm font-semibold text-brand-text">{designation}</p> : null}
          {qualifications.length ? <p className="mt-1 text-sm text-brand-muted">{qualifications.join(", ")}</p> : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col border-t border-brand-border px-5 pb-6 pt-5 sm:px-6">
        {summary ? <p className="line-clamp-3 text-sm leading-6 text-brand-muted">{summary}</p> : null}

        {shownSpecialisations.length ? (
          <div className={summary ? "mt-4" : ""}>
            <p className="mv-eyebrow text-[0.58rem] text-brand-muted">Specialises in</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {shownSpecialisations.map((item) => (
                <li key={item} className="rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-semibold text-brand-primary">
                  {item}
                </li>
              ))}
              {hiddenSpecialisations > 0 ? (
                <li className="rounded-full border border-brand-border px-3 py-1 text-xs font-semibold text-brand-muted">
                  +{hiddenSpecialisations} more
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}

        <dl className="mt-5 space-y-2 text-sm text-brand-text">
          {experienceYears !== undefined ? (
            <div className="flex items-start gap-2.5">
              <dt className="mt-0.5 shrink-0 text-brand-secondary">
                <BriefcaseMedical aria-hidden="true" size={16} />
                <span className="sr-only">Experience</span>
              </dt>
              <dd>{experienceLabel(experienceYears)}</dd>
            </div>
          ) : null}
          {languages.length ? (
            <div className="flex items-start gap-2.5">
              <dt className="mt-0.5 shrink-0 text-brand-secondary">
                <Languages aria-hidden="true" size={16} />
                <span className="sr-only">Languages</span>
              </dt>
              <dd>{languages.join(", ")}</dd>
            </div>
          ) : null}
          {clinics.length ? (
            <div className="flex items-start gap-2.5">
              <dt className="mt-0.5 shrink-0 text-brand-secondary">
                <Building2 aria-hidden="true" size={16} />
                <span className="sr-only">Clinics</span>
              </dt>
              <dd>{clinics.map((clinic) => clinic.name).join(" · ")}</dd>
            </div>
          ) : null}
        </dl>

        {consultationModes.length ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Ways to see this professional">
            {consultationModes.map((mode) => {
              const Icon = consultationModeIcons[mode];
              return (
                <li
                  key={mode}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-secondary/60 bg-brand-secondary-soft/40 px-3 py-1 text-xs font-semibold text-brand-primary"
                >
                  <Icon aria-hidden="true" size={14} />
                  {shortModeLabels[mode]}
                </li>
              );
            })}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {/* Short labels stay on one line; the row itself wraps if the card is too narrow. */}
          <Button href={profileHref} className="flex-1 whitespace-nowrap px-5" aria-label={`View profile of ${name}`}>
            View profile
          </Button>
          {acceptingAppointments ? (
            <BookingTrigger variant="outline" className="flex-1 whitespace-nowrap px-5" aria-label={`Book an appointment with ${name}`}>
              Book
            </BookingTrigger>
          ) : (
            <p className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-brand-soft px-4 text-center text-xs font-semibold text-brand-muted">
              Not taking new bookings
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
