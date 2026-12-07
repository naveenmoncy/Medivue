import type { Metadata } from "next";
import Image from "next/image";
import { aboutContent } from "@/data/about";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { siteImages } from "@/data/images";

export const metadata: Metadata = {
  title: "About Medivue | Your Partner in Recovery",
  description: aboutContent.introduction,
};

export default function AboutPage() {
  return (
    <>
      <section className="home-hero-background text-brand-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand-secondary">About Medivue</p>
          <h1 className="max-w-4xl text-4xl font-semibold text-brand-white sm:text-5xl">{aboutContent.tagline}</h1>
          <p className="mt-4 text-xl font-semibold text-brand-secondary">{aboutContent.secondaryTagline}</p>
          <p className="mt-6 max-w-3xl text-base leading-7 text-brand-white/85 sm:text-lg">{aboutContent.introduction}</p>
        </Container>
      </section>
      <section className="bg-brand-white py-14 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Image src={siteImages.about.src} alt={siteImages.about.alt} width={900} height={600} sizes="(max-width: 1024px) 100vw, 50vw" priority className="aspect-[3/2] w-full rounded-3xl object-cover object-[center_35%]" />
            <p className="mt-2 text-xs text-brand-muted">Illustrative stock photo; pictured people are not identified as Medivue patients or staff.</p>
          </div>
          <div>
            <SectionHeading level="h2" align="left" subtitle="Our philosophy" title={aboutContent.positioning} description="Patient-centred care and personalised multidisciplinary rehabilitation are at the heart of our approach." />
            <p className="mt-6 text-lg font-semibold leading-7 text-brand-primary">{aboutContent.promise}</p>
          </div>
        </Container>
      </section>
      <section className="bg-brand-soft py-14 sm:py-20">
        <Container>
          <SectionHeading level="h2" subtitle="The Medivue Approach" title="Care shaped around the person" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutContent.approach.map((item) => (
              <article key={item.title} className="rounded-2xl border border-brand-border bg-brand-white p-6">
                <h3 className="text-xl font-semibold text-brand-primary">{item.title}</h3>
                <p className="mt-3 leading-6 text-brand-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-brand-white py-12">
        <Container className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand-primary p-6 text-brand-white sm:flex-row sm:items-center sm:p-9">
          <div><h2 className="text-2xl font-semibold">Every Step Back to Life.</h2><p className="mt-2 text-white/85">Explore Medivue services or contact us to learn more.</p></div>
          <div className="flex flex-wrap gap-3"><Button href="/services">Explore Services</Button><Button href={siteConfig.phoneHref} variant="outline" className="border-brand-white text-brand-white">Contact Medivue</Button></div>
        </Container>
      </section>
    </>
  );
}
