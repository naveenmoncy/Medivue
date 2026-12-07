"use client";

import { useMemo, useState } from "react";
import type { Clinic } from "@/data/clinics";
import { services } from "@/data/services";
import { ClinicCard } from "@/components/features/clinics/ClinicCard";

interface ClinicDirectoryProps {
  clinics: Clinic[];
}

export function ClinicDirectory({ clinics }: ClinicDirectoryProps) {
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
      <div className="grid gap-4 rounded-3xl border border-brand-border bg-brand-soft p-5 sm:grid-cols-2 sm:p-6">
        <div>
          <label htmlFor="clinic-search" className="mb-2 block text-sm font-semibold text-brand-text">
            Search clinics
          </label>
          <input
            id="clinic-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by clinic, city, or area"
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          />
        </div>
        <div>
          <label htmlFor="clinic-service" className="mb-2 block text-sm font-semibold text-brand-text">
            Filter by service
          </label>
          <select
            id="clinic-service"
            value={selectedService}
            onChange={(event) => setSelectedService(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          >
            <option value="">All services</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>{service.name}</option>
            ))}
          </select>
        </div>
      </div>
      {filteredClinics.length ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClinics.map((clinic) => (
            <li key={clinic.id}>
              <ClinicCard clinic={clinic} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-brand-border px-6 py-10 text-center text-brand-muted">
          No clinics match your search. Try another clinic name, location, or service.
        </p>
      )}
    </>
  );
}
