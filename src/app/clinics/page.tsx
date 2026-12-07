import type { Metadata } from "next";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { ClinicDirectory } from "@/components/features/clinics/ClinicDirectory";
import { HomecareAvailabilityChecker } from "@/components/features/clinics/HomecareAvailabilityChecker";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clinics } from "@/data/clinics";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Clinics | Medivue Healthcare & Wellness",
  description:
    "Explore Medivue clinic locations and learn about the healthcare services offered through our clinics.",
};

export default function ClinicsPage() {
  return (
    <>
      <section className="bg-brand-soft py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            level="h1"
            align="left"
            subtitle="Our Clinics"
            title="Find a Medivue Clinic"
            description="Visit Medivue Physiotherapy in Pallikkal, Kerala. Contact Medivue to confirm service availability."
          />
          <div>
            <Image src={siteImages.clinic.src} alt={siteImages.clinic.alt} width={4000} height={3000} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover" />
            <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; not a photograph of Medivue’s Pallikkal clinic.</p>
          </div>
        </Container>
      </section>

      <section id="clinic-directory" className="scroll-mt-24 bg-brand-white py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading
            level="h2"
            subtitle="Clinic Directory"
            title="Explore our locations"
            description="Our verified clinic location and contact details are listed below."
          />
          {clinics.length ? (
            <div className="mt-10">
              <ClinicDirectory clinics={clinics} />
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-dashed border-brand-border bg-brand-soft px-6 py-10 text-center sm:py-12">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-white text-brand-primary">
                <Building2 aria-hidden="true" size={26} />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-brand-text">Clinic locations will be available here soon.</h3>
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

