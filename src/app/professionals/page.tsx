import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { professionals } from "@/data/professionals";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Healthcare Professionals | Medivue",
  description:
    "Learn about Medivue’s healthcare professionals and explore the services they support.",
};

export default function ProfessionalsPage() {
  return (
    <>
      <section className="bg-brand-soft py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              level="h1"
              align="left"
              subtitle="Our Professionals"
              title="Our Healthcare Professionals"
              description="Healthcare professionals play an important role in delivering healthcare services. Learn more about Medivue’s services while verified professional profiles are being prepared."
            />
          </div>
          <div>
            <Image src={siteImages.womensHealth.src} alt={siteImages.womensHealth.alt} width={4000} height={6000} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[3/2]" />
            <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue professionals.</p>
          </div>
        </Container>
      </section>

      <section className="bg-brand-white py-14 sm:py-16" aria-label="Professional directory">
        <Container>
          {professionals.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {professionals.map((professional) => (
                <li key={professional.slug} className="rounded-2xl border border-brand-border bg-brand-white p-6">
                  {professional.photograph ? (
                    <Image
                      src={professional.photograph}
                      alt={`Photograph of ${professional.name}`}
                      width={480}
                      height={320}
                      className="mb-5 aspect-[3/2] w-full rounded-xl object-cover"
                    />
                  ) : null}
                  <h2 className="text-lg font-semibold text-brand-text">{professional.name}</h2>
                  {professional.qualifications?.length ? (
                    <p className="mt-2 text-sm text-brand-muted">
                      {professional.qualifications.join(" · ")}
                    </p>
                  ) : null}
                  {professional.specialisation ? (
                    <p className="mt-2 text-sm text-brand-muted">{professional.specialisation}</p>
                  ) : null}
                  {professional.experience ? (
                    <p className="mt-2 text-sm text-brand-muted">{professional.experience}</p>
                  ) : null}
                  {professional.languages?.length ? (
                    <p className="mt-2 text-sm text-brand-muted">
                      Languages: {professional.languages.join(", ")}
                    </p>
                  ) : null}
                  {professional.profileDetails ? (
                    <p className="mt-3 text-sm leading-6 text-brand-muted">{professional.profileDetails}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-3xl border border-dashed border-brand-border bg-brand-soft px-6 py-10 text-center sm:py-12">
              <p className="text-xl font-semibold text-brand-text">Professional profiles will be shared here</p>
              <p className="max-w-xl text-sm leading-6 text-brand-muted sm:text-base">
                Medivue’s directory will be updated when verified professional information is available.
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="bg-brand-soft py-14 sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-border bg-brand-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-brand-text sm:text-2xl">
              Explore Medivue healthcare services
            </h2>
            <p className="mt-2 text-sm text-brand-muted sm:text-base">
              Browse the service categories or contact Medivue for more information.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="/services" variant="outline" className="w-full sm:w-auto">
              Explore Services
            </Button>
            <Button href="/contact" className="w-full sm:w-auto">
              Contact Medivue
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

