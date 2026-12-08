"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProfessionalCard } from "@/components/features/professionals/ProfessionalCard";
import { Button } from "@/components/ui/Button";
import { fieldClassName, FormField } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { consultationModeLabels, type ConsultationMode, type Professional } from "@/lib/professionals/types";
import { reveal } from "@/lib/motion";

const PAGE_SIZE = 9;
const MODE_ORDER: ConsultationMode[] = ["clinic", "home", "online"];
const filterColumns: Record<number, string> = { 1: "", 2: "md:grid-cols-[1.4fr_1fr]", 3: "md:grid-cols-[1.4fr_1fr_1fr]" };

interface ProfessionalDirectoryProps {
  professionals: Professional[];
  /** Show search and filters; worth it only once the list is long. Defaults to true. */
  filters?: boolean;
}

function searchableText(professional: Professional): string {
  return [
    professional.name,
    professional.designation,
    professional.discipline,
    ...professional.qualifications,
    ...professional.specialisations,
    ...professional.conditionsTreated,
    ...professional.services.map((service) => service.name),
    ...professional.languages,
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

function uniqueSorted(values: (string | undefined)[]): string[] {
  return [...new Set(values.filter((value): value is string => Boolean(value)))].sort((a, b) => a.localeCompare(b));
}

// Search and filters for the directory. Filtering runs in the browser over the list the server
// already rendered, so it stays instant however many profiles the backend publishes; cards are
// shown a page at a time to keep long lists light.
export function ProfessionalDirectory({ professionals, filters = true }: ProfessionalDirectoryProps) {
  const [query, setQuery] = useState("");
  const [discipline, setDiscipline] = useState("");
  const [clinic, setClinic] = useState("");
  const [mode, setMode] = useState<ConsultationMode | "">("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const index = useMemo(() => professionals.map((professional) => ({ professional, text: searchableText(professional) })), [professionals]);
  const disciplines = useMemo(() => uniqueSorted(professionals.map((professional) => professional.discipline)), [professionals]);
  const clinicNames = useMemo(() => uniqueSorted(professionals.flatMap((professional) => professional.clinics.map((item) => item.name))), [professionals]);
  const modes = useMemo(() => MODE_ORDER.filter((item) => professionals.some((professional) => professional.consultationModes.includes(item))), [professionals]);

  const filtered = useMemo(() => {
    const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return index
      .filter(({ professional, text }) =>
        words.every((word) => text.includes(word)) &&
        (!discipline || professional.discipline === discipline) &&
        (!clinic || professional.clinics.some((item) => item.name === clinic)) &&
        (!mode || professional.consultationModes.includes(mode)),
      )
      .map(({ professional }) => professional);
  }, [index, query, discipline, clinic, mode]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;
  const hasFilters = Boolean(query || discipline || clinic || mode);

  // Any change to the filters starts the list again from the first page.
  function update<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setVisibleCount(PAGE_SIZE);
    };
  }
  const changeQuery = update(setQuery);
  const changeDiscipline = update(setDiscipline);
  const changeClinic = update(setClinic);
  const changeMode = update(setMode);

  function clearFilters() {
    setQuery("");
    setDiscipline("");
    setClinic("");
    setMode("");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      {filters ? (
        <>
          <div className="mv-card p-5 pt-7 sm:p-6 sm:pt-8">
            <div className={`grid gap-4 ${filterColumns[1 + (clinicNames.length ? 1 : 0) + (modes.length > 1 ? 1 : 0)]}`}>
              <FormField label="Search professionals" htmlFor="professional-search">
                <div className="relative">
                  <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" />
                  <input
                    id="professional-search"
                    type="search"
                    value={query}
                    onChange={(event) => changeQuery(event.target.value)}
                    placeholder="Name, specialisation or condition"
                    className={`${fieldClassName} pl-11`}
                  />
                </div>
              </FormField>
              {clinicNames.length ? (
                <FormField label="Clinic" htmlFor="professional-clinic">
                  <select id="professional-clinic" value={clinic} onChange={(event) => changeClinic(event.target.value)} className={fieldClassName}>
                    <option value="">All clinics</option>
                    {clinicNames.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </FormField>
              ) : null}
              {modes.length > 1 ? (
                <FormField label="Type of visit" htmlFor="professional-mode">
                  <select
                    id="professional-mode"
                    value={mode}
                    onChange={(event) => changeMode(event.target.value as ConsultationMode | "")}
                    className={fieldClassName}
                  >
                    <option value="">Any type of visit</option>
                    {modes.map((item) => (
                      <option key={item} value={item}>{consultationModeLabels[item]}</option>
                    ))}
                  </select>
                </FormField>
              ) : null}
            </div>

            {disciplines.length > 1 ? (
              <div className="mt-5 border-t border-brand-border pt-5">
                <p id="professional-discipline-label" className="mv-eyebrow text-[0.62rem] text-brand-muted">Discipline</p>
                <div role="group" aria-labelledby="professional-discipline-label" className="mt-3 flex flex-wrap gap-2">
                  {["", ...disciplines].map((item) => {
                    const active = discipline === item;
                    return (
                      <button
                        key={item || "all"}
                        type="button"
                        aria-pressed={active}
                        onClick={() => changeDiscipline(item)}
                        className={`min-h-10 rounded-full border-2 px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
                          active
                            ? "border-brand-primary bg-brand-primary text-brand-white"
                            : "border-brand-border bg-brand-white text-brand-primary hover:border-brand-primary"
                        }`}
                      >
                        {item || "All"}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-brand-muted" role="status" aria-live="polite">
              {hasFilters
                ? `${filtered.length} of ${professionals.length} ${professionals.length === 1 ? "professional" : "professionals"}`
                : `${professionals.length} ${professionals.length === 1 ? "professional" : "professionals"}`}
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-brand-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </>
      ) : null}

      {visible.length ? (
        <ul className={`grid gap-6 md:grid-cols-2 xl:grid-cols-3 ${filters ? "mt-4" : ""}`}>
          {visible.map((professional, position) => (
            <li key={professional.slug} {...reveal("up", position % 3)} className="min-w-0">
              <ProfessionalCard professional={professional} />
            </li>
          ))}
        </ul>
      ) : (
        <Notice surface="white" className="mt-4" title="No professionals match your search">
          Try a different name, specialisation or condition, or clear the filters.
        </Notice>
      )}

      {remaining > 0 ? (
        <div className="mt-10 flex justify-center">
          <Button variant="outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
            Show more ({remaining})
          </Button>
        </div>
      ) : null}
    </>
  );
}
