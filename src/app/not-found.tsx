import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-soft">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container className="grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-2xl">
          <span aria-hidden="true" className="mv-rule mb-5" />
          <p className="mv-eyebrow mb-3 text-brand-primary">Page not found</p>
          <h1 className="text-4xl font-bold leading-[1.1] text-brand-primary sm:text-5xl">We couldn’t find that page.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
            The link may be out of date, or the page may have moved. Start again from the homepage, browse our services, or call{" "}
            {siteConfig.name} at{" "}
            <a href={siteConfig.phoneHref} className="font-semibold text-brand-primary underline-offset-4 hover:underline">
              {siteConfig.phone}
            </a>
            .
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/">Back to Homepage</Button>
            <Button href="/services" variant="outline">
              Explore Services
            </Button>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
        <p aria-hidden="true" className="select-none font-heading text-[7rem] font-bold leading-none text-brand-primary/10 sm:text-[10rem] lg:text-[12rem]">
          404
        </p>
      </Container>
      <div aria-hidden="true" className="flex h-1.5">
        <span className="w-2/3 bg-brand-primary" />
        <span className="w-1/3 bg-brand-secondary" />
      </div>
    </section>
  );
}
