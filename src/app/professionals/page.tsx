import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProfessionalCard } from "@/components/professionals/ProfessionalCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDevelopmentProfessionalPreview, getPublishedProfessionals } from "@/data/professionals";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Healthcare Professionals | Medivue",
  description:
    "Explore Medivue healthcare professional profiles, services, and consultation options.",
};

interface ProfessionalsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function ProfessionalsPage({ searchParams }: ProfessionalsPageProps) {
  return (
    <>
      <section className="bg-brand-soft py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            level="h1"
            align="left"
            subtitle="Our Professionals"
            title="Our Healthcare Professionals"
            description="Medivue’s multidisciplinary care is delivered by healthcare professionals. Verified profiles will appear here when approved for public display."
          />
          <div>
            <Image
              src={siteImages.about.src}
              alt={siteImages.about.alt}
              width={4000}
              height={6000}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[3/2]"
            />
            <p className="mt-2 text-xs text-brand-muted">
              Illustrative stock photo; pictured people are not identified as Medivue professionals.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-brand-white py-14 sm:py-16" aria-label="Professional directory">
        <Container>
          <Suspense fallback={<DirectoryFallback />}>
            <ProfessionalDirectory searchParams={searchParams} />
          </Suspense>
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
            <Button href="/book-appointment" className="w-full sm:w-auto">
              Book Appointment
            </Button>
            <Button href="/contact" variant="outline" className="w-full sm:w-auto">
              Contact Medivue
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

async function ProfessionalDirectory({
  searchParams,
}: {
  searchParams: ProfessionalsPageProps["searchParams"];
}) {
  const query = await searchParams;
  const isDevelopmentPreview =
    process.env.NODE_ENV === "development" && query.preview === "1";
  const previewVariant = query.minimal === "1" ? "minimal" : "full";
  const demonstrationProfessional = isDevelopmentPreview
    ? getDevelopmentProfessionalPreview(previewVariant)
    : undefined;
  const directory = demonstrationProfessional
    ? [demonstrationProfessional]
    : getPublishedProfessionals();

  return (
    <>
      {demonstrationProfessional ? (
        <div
          role="note"
          className="mb-8 rounded-2xl border border-brand-secondary bg-brand-secondary/25 px-5 py-4 text-center text-sm font-bold tracking-wide text-brand-text"
        >
          DEMONSTRATION PROFILE – NOT A REAL MEDIVUE EMPLOYEE
        </div>
      ) : null}

      {process.env.NODE_ENV === "development" ? (
        <div className="mb-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {demonstrationProfessional ? (
            <>
              <Link href="/professionals" className="font-semibold text-brand-primary hover:underline">
                Return to published directory
              </Link>
              <Link
                href={previewVariant === "minimal" ? "/professionals?preview=1" : "/professionals?preview=1&minimal=1"}
                className="font-semibold text-brand-primary hover:underline"
              >
                {previewVariant === "minimal" ? "View full demonstration profile" : "Preview missing optional information"}
              </Link>
            </>
          ) : (
            <>
              <Link href="/professionals?preview=1" className="font-semibold text-brand-primary hover:underline">
                Open development profile preview
              </Link>
              <Link href="/professionals?preview=1&minimal=1" className="font-semibold text-brand-primary hover:underline">
                Preview missing optional information
              </Link>
            </>
          )}
        </div>
      ) : null}

      {directory.length ? (
        <ul
          className={
            directory.length === 1
              ? "mx-auto max-w-md"
              : "grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          }
        >
          {directory.map((professional) => (
            <li key={professional.id}>
              <ProfessionalCard
                professional={professional}
                isDemonstration={professional.id.startsWith("demonstration-")}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-3xl border border-dashed border-brand-border bg-brand-soft px-6 py-10 text-center sm:py-12">
          <h2 className="text-xl font-semibold text-brand-text">Professional profiles are being prepared</h2>
          <p className="max-w-xl text-sm leading-6 text-brand-muted sm:text-base">
            Verified profiles will be added when professional information is approved for public display.
            In the meantime, explore services or contact Medivue for more information.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button href="/services" variant="outline">Explore Services</Button>
            <Button href="/contact">Contact Medivue</Button>
          </div>
        </div>
      )}
    </>
  );
}

function DirectoryFallback() {
  return (
    <div aria-busy="true" aria-label="Loading professional profiles" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="overflow-hidden rounded-3xl border border-brand-border bg-brand-white">
          <div className="aspect-[4/3] animate-pulse bg-brand-primary-soft" />
          <div className="space-y-3 p-6">
            <div className="h-6 w-2/3 animate-pulse rounded bg-brand-border/60" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-brand-border/60" />
            <div className="h-16 animate-pulse rounded bg-brand-border/40" />
          </div>
        </div>
      ))}
    </div>
  );
}
