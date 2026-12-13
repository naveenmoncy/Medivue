import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { MedivueLogo } from "@/components/layout/MedivueLogo";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";
import { InstagramIcon } from "@/components/features/instagram/InstagramIcon";

// Only profiles Medivue has confirmed are listed (src/config/site.ts). Those without a glyph show their name.
const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: undefined },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: undefined },
].filter((link): link is typeof link & { href: string } => Boolean(link.href));

const footerLinkClassName =
  "text-sm text-white/70 transition-colors hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary";

function FooterLinkGroup({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <section aria-label={title}>
      <h2 className="mv-eyebrow mb-5 text-[0.72rem] text-brand-secondary">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((link, index) => (
          <li key={`${link.href}-${link.label}-${index}`}>
            {/* The appointment link opens the same booking dialog as every other entry point. */}
            {link.href === siteConfig.navigation.appointment.href ? (
              <BookingTrigger appearance="link" className={footerLinkClassName}>
                {link.label}
              </BookingTrigger>
            ) : (
              <Link href={link.href} className={footerLinkClassName}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="no-print relative isolate overflow-hidden bg-brand-primary-deep text-brand-white">
      <div aria-hidden="true" className="mv-watermark-light absolute inset-0 -z-10" />
      <div aria-hidden="true" className="h-1.5 w-full bg-[linear-gradient(90deg,var(--color-secondary),var(--color-bridge)_55%,var(--color-primary))]" />
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-flex rounded-md bg-brand-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-secondary">
              <MedivueLogo className="w-24 sm:w-28" />
            </Link>
            <p className="mt-5 max-w-xs font-heading text-lg font-semibold leading-snug text-brand-white">{siteConfig.description}</p>
            {/* Tighter tracking between lg and xl (as in the header button) keeps the one-line tagline inside its narrow column. */}
            <p className="mv-eyebrow mt-3 whitespace-nowrap text-[0.62rem] tracking-[0.2em] text-brand-secondary lg:max-xl:tracking-[0.1em]">Every step back to life.</p>
            {socialLinks.length > 0 ? (
              <ul className="mt-5 flex items-center gap-3" aria-label="Social media">
                {socialLinks.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Medivue on ${label} (opens in a new tab)`}
                      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-brand-secondary hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary ${Icon ? "" : "px-4 text-xs font-semibold"}`}
                    >
                      {Icon ? <Icon size={20} /> : label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <FooterLinkGroup title="Company" links={siteConfig.footer.companyLinks} />
          <FooterLinkGroup title="Services" links={siteConfig.footer.serviceLinks} />
          <FooterLinkGroup title="Explore" links={siteConfig.footer.quickLinks} />

          {/* Company-level channels only: clinic locations and phone numbers live on the Contact and clinic pages. */}
          <section aria-label="Get in touch">
            <h2 className="mv-eyebrow mb-5 text-[0.72rem] text-brand-secondary">Get in touch</h2>
            <p className="text-sm leading-6 text-white/70">Questions about services, clinics or appointments? Contact the Medivue team.</p>
            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-2 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-white transition-colors hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            >
              Contact Medivue <ArrowRight aria-hidden="true" size={14} className="text-brand-secondary transition-transform group-hover:translate-x-1" />
            </Link>
            {siteConfig.contact.email || siteConfig.contact.whatsappUrl ? (
              <ul className="mt-4 space-y-2.5">
                {siteConfig.contact.email ? <li><a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-2.5 text-sm text-white/70 transition-colors hover:text-brand-white"><Mail aria-hidden="true" className="mt-0.5 shrink-0" size={16} /><span className="break-all">{siteConfig.contact.email}</span></a></li> : null}
                {siteConfig.contact.whatsappUrl ? <li><a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noreferrer" className="text-sm text-white/70 transition-colors hover:text-brand-white">WhatsApp</a></li> : null}
              </ul>
            ) : null}
            <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-5 text-white/70">Managed by {siteConfig.managedBy}</p>
          </section>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          {/* The company name already ends in "Ltd.", so no second full stop is added after it. */}
          <p>© {siteConfig.company.replace(/\.$/, "")}. All rights reserved.</p>
          <nav aria-label="Legal links" className="flex flex-wrap gap-x-5 gap-y-2">
            {siteConfig.footer.legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
