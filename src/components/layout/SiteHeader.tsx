"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { brandMessaging } from "@/data/brand";
import { Button } from "@/components/ui/Button";
import { MedivueLogo } from "@/components/layout/MedivueLogo";
import { servicePillars } from "@/data/brand";
import { clinicCities } from "@/data/clinics";
import { services } from "@/data/services";

const navLinks = siteConfig.navigation.links;

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function RoutePathname({ children }: { children: (pathname: string) => React.ReactNode }) {
  const pathname = usePathname();
  return <>{children(pathname)}</>;
}

/** Reads the current route behind a Suspense boundary, rendering with an empty path until it resolves. */
function WithPathname({ children }: { children: (pathname: string) => React.ReactNode }) {
  return (
    <Suspense fallback={<>{children("")}</>}>
      <RoutePathname>{children}</RoutePathname>
    </Suspense>
  );
}

function ServicesMenu() {
  return (
    <div className="invisible absolute left-1/2 top-full z-50 w-[46rem] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-[opacity,transform,visibility] duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
      <div className="grid grid-cols-[1.15fr_0.85fr] gap-8 rounded-3xl bg-brand-white p-7 shadow-[0_28px_70px_-28px_color-mix(in_srgb,var(--color-primary)_50%,transparent)] ring-1 ring-brand-border">
        <div>
          <p className="mv-eyebrow text-[0.62rem] text-brand-primary">Programmes</p>
          <ul className="mt-4 space-y-1">
            {servicePillars.map((pillar, index) => (
              <li key={pillar.slug}>
                <Link
                  href={`/services#${pillar.slug}`}
                  className="flex items-baseline gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <span aria-hidden="true" className="mv-num text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-sm font-bold text-brand-primary">{pillar.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            className="mt-4 inline-flex items-center gap-2 px-3 font-heading text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-primary transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            All services <ArrowRight aria-hidden="true" size={14} />
          </Link>
        </div>
        <div className="border-l border-brand-border pl-8">
          <p className="mv-eyebrow text-[0.62rem] text-brand-primary">Services</p>
          <ul className="mt-4 space-y-0.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={service.href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary"
                >
                  <service.Icon aria-hidden="true" size={16} className="shrink-0 text-brand-secondary" />
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <ul className="flex items-center gap-5 xl:gap-7">
      {navLinks.map((link) => {
        const active = isActive(pathname, link.href);
        const hasMenu = link.href === "/services";
        // The logo already leads home, so the Home link waits for the roomier xl header.
        const isHome = link.href === "/";
        return (
          <li key={link.href} className={[hasMenu ? "group relative" : "", isHome ? "hidden xl:block" : ""].join(" ").trim() || undefined}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex items-center whitespace-nowrap py-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-colors xl:text-[0.72rem] xl:tracking-[0.16em] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-brand-secondary after:transition-transform hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${active ? "text-brand-primary after:scale-x-100" : "text-brand-text after:scale-x-0 hover:after:scale-x-100"}`}
            >
              {link.label}
              {hasMenu ? (
                <ChevronDown aria-hidden="true" size={13} className="ml-1 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              ) : null}
            </Link>
            {hasMenu ? <ServicesMenu /> : null}
          </li>
        );
      })}
    </ul>
  );
}

// Rendered through a portal on document.body: the header's backdrop blur would otherwise contain the fixed drawer.
function MobileDrawer({
  pathname,
  onClose,
  closeButtonRef,
}: {
  pathname: string;
  onClose: () => void;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button type="button" aria-label="Close navigation menu" onClick={onClose} className="mv-backdrop absolute inset-0 bg-brand-primary/50 backdrop-blur-sm" />
      <div className="mv-drawer absolute inset-y-0 right-0 flex w-[min(22rem,100%)] flex-col bg-brand-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
          <MedivueLogo className="w-20" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="grid size-11 place-items-center rounded-full border border-brand-border text-brand-text transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl border-l-4 px-4 py-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary ${active ? "border-brand-secondary bg-brand-soft text-brand-primary" : "border-transparent text-brand-text hover:bg-brand-soft hover:text-brand-primary"}`}
                  >
                    {link.label}
                    <ArrowRight aria-hidden="true" size={14} className="text-brand-secondary" />
                  </Link>
                  {link.href === "/services" ? (
                    <ul className="mb-2 mt-1 space-y-0.5 pl-5">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={service.href}
                            onClick={onClose}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand-muted transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary"
                          >
                            <service.Icon aria-hidden="true" size={15} className="shrink-0 text-brand-secondary" />
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-brand-border px-5 py-5">
          <Button href={siteConfig.navigation.appointment.href} variant="secondary" className="w-full" onClick={onClose}>
            {siteConfig.navigation.appointment.label}
          </Button>
          <a
            href={siteConfig.phoneHref}
            className="flex min-h-11 items-center justify-center gap-2 font-heading text-base font-bold tracking-[0.04em] text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <Phone aria-hidden="true" size={16} className="text-brand-secondary" />
            {siteConfig.phone}
          </a>
          <Link href="/clinics" onClick={onClose} className="flex items-center justify-center gap-1.5 text-xs text-brand-muted transition-colors hover:text-brand-primary">
            <MapPin aria-hidden="true" size={13} className="text-brand-secondary" />
            Clinics in {clinicCities.join(" · ")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`no-print sticky top-0 z-40 bg-brand-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-[0_16px_40px_-28px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]" : "shadow-[0_1px_0_var(--color-border)]"}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-white focus:px-4 focus:py-2 focus:text-brand-primary"
      >
        Skip to content
      </a>

      <div className={`hidden overflow-hidden bg-brand-primary text-brand-white transition-[max-height,opacity] duration-300 sm:block ${scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"}`}>
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="mv-eyebrow hidden text-[0.62rem] text-brand-white/85 lg:block">{brandMessaging.tagline}</p>
          <div className="flex items-center gap-6 text-xs text-brand-white/85">
            <Link
              href="/clinics"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            >
              <MapPin aria-hidden="true" size={14} className="text-brand-secondary" />
              Clinics in {clinicCities.join(" · ")}
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-white transition-colors hover:text-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            >
              <Phone aria-hidden="true" size={14} className="text-brand-secondary" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex min-h-[4.75rem] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          <MedivueLogo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
          <WithPathname>{(pathname) => <DesktopNav pathname={pathname} />}</WithPathname>
          <div className="ml-2 flex items-center gap-3">
            <a
              href={siteConfig.phoneHref}
              aria-label={`Call Medivue on ${siteConfig.phone}`}
              className="hidden size-11 place-items-center rounded-full border border-brand-border text-brand-primary transition-colors hover:border-brand-primary hover:bg-brand-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary xl:grid"
            >
              <Phone aria-hidden="true" size={17} />
            </a>
            <Button href={siteConfig.navigation.appointment.href} variant="secondary" className="whitespace-nowrap px-4 xl:px-5">
              {siteConfig.navigation.appointment.label}
            </Button>
          </div>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-text transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:hidden"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
        >
          <Menu aria-hidden="true" size={20} />
        </button>
      </div>

      {menuOpen
        ? createPortal(
            <WithPathname>{(pathname) => <MobileDrawer pathname={pathname} onClose={closeMenu} closeButtonRef={closeButtonRef} />}</WithPathname>,
            document.body,
          )
        : null}
    </header>
  );
}
