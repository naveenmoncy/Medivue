import Image from "next/image";
import { ArrowUpRight, Building2, Clock3, Mail, MapPin, Phone } from "lucide-react";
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
    <article className="flex h-full flex-col overflow-hidden mv-card mv-card-hover">
      <div className="relative aspect-[16/9] overflow-hidden mv-slant-edge">
        {clinic.image ? (
          <Image
            src={clinic.image}
            alt={clinic.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="mv-gradient-cta relative isolate grid h-full place-items-center text-brand-white">
            <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
            <span className="mv-icon h-16 w-[4.5rem] bg-brand-white/10 ring-1 ring-white/25">
              <Building2 aria-hidden="true" size={30} strokeWidth={1.6} />
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="mv-eyebrow text-[0.68rem] text-brand-primary">Medivue clinic</p>
        <h2 className="mt-2 text-2xl font-bold text-brand-primary">{clinic.name}</h2>
        <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-brand-text">
          <MapPin aria-hidden="true" size={16} className="shrink-0 text-brand-secondary" />
          {[clinic.area, clinic.city].filter(Boolean).join(", ")}
        </p>
        {clinic.address ? <p className="mt-3 text-sm leading-6 text-brand-muted">{clinic.address}</p> : null}
        {clinic.description ? <p className="mt-3 text-sm leading-6 text-brand-muted">{clinic.description}</p> : null}
        {availableServices.length ? (
          <div className="mt-4">
            <h3 className="mv-eyebrow text-[0.62rem] text-brand-muted">Available services</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {availableServices.map((service) => (
                <li key={service} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-primary">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <ul className="mt-5 space-y-2 border-t border-brand-border pt-5 text-sm">
          {clinic.phone ? (
            <li>
              <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 font-semibold text-brand-primary hover:text-brand-primary-deep">
                <Phone aria-hidden="true" size={16} className="text-brand-secondary" /> {clinic.phone}
              </a>
            </li>
          ) : null}
          {clinic.email ? (
            <li>
              <a href={`mailto:${clinic.email}`} className="inline-flex items-center gap-2 break-all font-semibold text-brand-primary hover:text-brand-primary-deep">
                <Mail aria-hidden="true" size={16} className="shrink-0 text-brand-secondary" /> {clinic.email}
              </a>
            </li>
          ) : null}
          {clinic.openingHours ? (
            <li className="flex items-start gap-2 text-brand-muted">
              <Clock3 aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-brand-secondary" />
              {clinic.openingHours}
            </li>
          ) : null}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <Button href={`/clinics/${clinic.slug}`}>View Details</Button>
          <Button href="/book-appointment" variant="outline">
            Book Appointment
          </Button>
          {clinic.mapUrl ? (
            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-1.5 px-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              Directions <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
