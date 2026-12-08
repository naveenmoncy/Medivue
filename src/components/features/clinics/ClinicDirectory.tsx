"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Clinic } from "@/data/clinics";
import { services } from "@/data/services";
import { ClinicCard } from "@/components/features/clinics/ClinicCard";
import { fieldClassName, FormField } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { reveal } from "@/lib/motion";

interface ClinicDirectoryProps {
  clinics: Clinic[];
  /** Show the search and service filters. Off for a short list, where they add nothing. */
  filters?: boolean;
}

export function ClinicDirectory({ clinics, filters = true }: ClinicDirectoryProps) {
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const filteredClinics = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return clinics.filter((clinic) => {
      const matchesSearch = [clinic.name, clinic.city, clinic.area ?? ""]
        .some((value) => value.toLocaleLowerCase().includes(query));
      const matchesService = !selectedService || clinic.availableServices.includes(selectedService);
      return matchesSearch && matchesService;
    });
  }, [clinics, search, selectedService]);

  return (
    <>
      {filters ? (
        <>
          <div className="mv-card p-5 sm:p-6">
            <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Find a clinic</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormField label="Search clinics" htmlFor="clinic-search">
                <div className="relative">
                  <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" />
                  <input
                    id="clinic-search"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by clinic, city, or area"
                    className={`${fieldClassName} pl-11`}
                  />
                </div>
              </FormField>
              <FormField label="Filter by service" htmlFor="clinic-service">
                <select
                  id="clinic-service"
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  className={fieldClassName}
                >
                  <option value="">All services</option>
                  {services.map((service) => (
                    <option key={service.slug} value={service.name}>{service.name}</option>
                  ))}
                </select>
              </FormField>
            </div>
          </div>
          <p className="mt-6 text-sm text-brand-muted" role="status" aria-live="polite">
            {filteredClinics.length} {filteredClinics.length === 1 ? "clinic" : "clinics"} listed
          </p>
        </>
      ) : null}
      {filteredClinics.length ? (
        // Flex rather than grid so a short last row (or a single clinic) sits centred under the heading.
        <ul className={`${filters ? "mt-4" : ""} flex flex-wrap justify-center gap-6`}>
          {filteredClinics.map((clinic, index) => (
            <li key={clinic.id} {...reveal("up", index % 3)} className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <ClinicCard clinic={clinic} />
            </li>
          ))}
        </ul>
      ) : (
        <Notice surface="white" className="mt-4" title="No clinics match your search">
          Try another clinic name, location, or service.
        </Notice>
      )}
    </>
  );
}
