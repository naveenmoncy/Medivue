import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { Building2 } from "lucide-react";
import { ClinicDirectory } from "@/components/features/clinics/ClinicDirectory";
import { HomecareAvailabilityChecker } from "@/components/features/clinics/HomecareAvailabilityChecker";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clinicReference, clinics, hasMultipleClinics } from "@/data/clinics";
import { siteImages } from "@/data/images";
import { PageHero } from "@/components/ui/PageHero";

/** Search and service filters only help once there are several clinics to choose between. */
const MIN_CLINICS_FOR_FILTERS = 4;

export const metadata: Metadata = pageMetadata({
  title: "Our Physiotherapy Clinics in Kerala",
  description:
    "Medivue Physiotherapy clinics in Kerala, run by Medivue International: clinic locations, contact details and the services each clinic offers.",
  path: "/clinics",
});

export default function ClinicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Clinics"
        title="Find a Medivue Clinic"
        description={`${hasMultipleClinics ? "Medivue Physiotherapy clinics share one personalised, multidisciplinary approach." : "Personalised, multidisciplinary care at the Medivue Physiotherapy clinic."} Each clinic’s page lists its location and contact details; contact ${clinicReference} to confirm services and timings.`}
        image={{ ...siteImages.clinicTreatmentRoom, caption: "Illustrative stock photos; not photographs of a Medivue clinic." }}
        secondaryImage={siteImages.clinicNeckAssessment}
      />

      <section id="clinic-directory" className="relative isolate scroll-mt-24 overflow-hidden bg-brand-white py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10 opacity-60" />
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Clinic Directory"
            title={hasMultipleClinics ? "Explore our locations" : "Visit our clinic"}
            description={`${hasMultipleClinics ? "Choose the clinic nearest you. " : ""}Call ahead to confirm services and opening hours.`}
          />
          {clinics.length ? (
            <div className="mt-10">
              <ClinicDirectory clinics={clinics} filters={clinics.length >= MIN_CLINICS_FOR_FILTERS} />
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-3xl mv-card mv-card-soft px-6 py-10 text-center sm:py-12">
              <IconTile Icon={Building2} tone="primary" size="lg" className="mx-auto" />
              <h3 className="mt-4 text-xl font-bold text-brand-primary">Clinic locations will be available here soon.</h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-brand-muted sm:text-base">
                Medivue clinic information will be added when verified location and service details are available.
              </p>
              <Button href="/contact" variant="outline" className="mt-6">Contact Medivue</Button>
            </div>
          )}
        </Container>
      </section>

      <HomecareAvailabilityChecker />
    </>
  );
}

