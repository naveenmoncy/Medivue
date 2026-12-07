import Image from "next/image";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import type { Clinic } from "@/data/clinics";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

interface ClinicCardProps {
  clinic: Clinic;
}

export function ClinicCard({ clinic }: ClinicCardProps) {
  const serviceNames = new Set(services.map((service) => service.name));
  const availableServices = clinic.availableServices.filter((name) => serviceNames.has(name));

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-brand-white">
      {clinic.image ? (
        <Image
          src={clinic.image}
          alt={clinic.name}
          width={720}
          height={420}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[12/7] w-full object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-xl font-semibold text-brand-text">{clinic.name}</h2>
        <p className="mt-2 flex items-center gap-2 text-sm text-brand-muted">
          <MapPin aria-hidden="true" size={16} className="shrink-0 text-brand-primary" />
          {[clinic.area, clinic.city].filter(Boolean).join(", ")}
        </p>
        {clinic.address ? <p className="mt-3 text-sm leading-6 text-brand-muted">{clinic.address}</p> : null}
        {clinic.description ? <p className="mt-3 text-sm leading-6 text-brand-muted">{clinic.description}</p> : null}
        {availableServices.length ? (
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-brand-text">Available services</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {availableServices.map((service) => (
                <li key={service} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-text">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {clinic.phone ? (
          <a href={siteConfig.phoneHref} className="mt-4 flex items-center gap-2 text-sm text-brand-primary hover:underline">
            <Phone aria-hidden="true" size={16} /> {clinic.phone}
          </a>
        ) : null}
        {clinic.email ? (
          <a href={`mailto:${clinic.email}`} className="mt-2 flex items-center gap-2 break-all text-sm text-brand-primary hover:underline">
            <Mail aria-hidden="true" size={16} className="shrink-0" /> {clinic.email}
          </a>
        ) : null}
        {clinic.openingHours ? (
          <p className="mt-3 flex items-start gap-2 text-sm text-brand-muted">
            <Clock3 aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-brand-primary" />
            {clinic.openingHours}
          </p>
        ) : null}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Button href={`/clinics/${clinic.slug}`} variant="outline">View Details</Button>
          <Button href="/book-appointment">Book Appointment</Button>
          <Button href="/contact" variant="outline">Contact Medivue</Button>
          {clinic.mapUrl ? (
            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-border px-5 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              Directions
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
