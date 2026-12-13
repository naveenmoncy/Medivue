"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { brandMessaging } from "@/data/brand";
import { BookingTrigger } from "@/components/features/booking/BookingTrigger";
import { MedivueLogo } from "@/components/layout/MedivueLogo";
import { servicePillars } from "@/data/brand";
import { services } from "@/data/services";

const navLinks = siteConfig.navigation.links;
const resourceLinks = siteConfig.navigation.resourceLinks;
const RESOURCES_HREF = "/resources";

/** "Your Partner in Recovery." and "Your Partner in Life.", set either side of a Citrus Green dot. */
const taglineParts = brandMessaging.tagline.split(". ").map((part, index, all) => (index < all.length - 1 ? `${part}.` : part));

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

/** The Resources item covers the blog and events as well as the resources page itself. */
function isNavItemActive(pathname: string, href: string) {
  if (href === RESOURCES_HREF) return [RESOURCES_HREF, ...resourceLinks.map((link) => link.href)].some((item) => isActive(pathname, item));
  return isActive(pathname, href);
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

// The panel opens from the Services item rightwards, offset by its own padding so the Programmes
// heading lines up with the word Services. Centred on the item, the 46rem panel ran off the left edge
// of the screen between 1024px and 1280px, where Services sits close to the logo.
function ServicesMenu({ pathname }: { pathname: string }) {
  return (
    <div className="invisible absolute -left-7 top-full z-50 w-[46rem] translate-y-2 pt-4 opacity-0 transition-[opacity,transform,visibility] duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
      <div className="grid grid-cols-[1.15fr_0.85fr] gap-8 mv-card p-7 shadow-[0_28px_70px_-28px_color-mix(in_srgb,var(--color-primary)_50%,transparent)]">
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
            {services.map((service) => {
              const current = isActive(pathname, service.href);
              return (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    aria-current={current ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary ${current ? "bg-brand-soft text-brand-primary" : "text-brand-text"}`}
                  >
                    <service.Icon aria-hidden="true" size={16} className="shrink-0 text-brand-secondary" />
                    {service.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ResourcesMenu({ pathname }: { pathname: string }) {
  return (
    <div className="invisible absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-[opacity,transform,visibility] duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
      <div className="mv-card p-4 shadow-[0_28px_70px_-28px_color-mix(in_srgb,var(--color-primary)_50%,transparent)]">
        <ul className="space-y-0.5">
          {resourceLinks.map((link) => {
            const current = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-xl px-3.5 py-3 transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand-primary ${current ? "bg-brand-soft" : ""}`}
                >
                  <span className="font-heading text-sm font-bold text-brand-primary">{link.label}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-brand-muted">{link.description}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <ul className="flex items-center gap-2.5 xl:gap-5">
      {navLinks.map((link) => {
        const active = isNavItemActive(pathname, link.href);
        const hasMenu = link.href === "/services" || link.href === RESOURCES_HREF;
        // The logo already leads home, so the Home link waits for the roomier xl header.
        const isHome = link.href === "/";
        return (
          <li key={link.href} className={[hasMenu ? "group relative" : "", isHome ? "hidden xl:block" : ""].join(" ").trim() || undefined}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex items-center whitespace-nowrap py-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.08em] transition-colors xl:text-[0.72rem] xl:tracking-[0.14em] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-brand-secondary after:transition-transform hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${active ? "text-brand-primary after:scale-x-100" : "text-brand-text after:scale-x-0 hover:after:scale-x-100"}`}
            >
              {link.label}
              {hasMenu ? (
                <ChevronDown aria-hidden="true" size={13} className="ml-1 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              ) : null}
            </Link>
            {link.href === "/services" ? <ServicesMenu pathname={pathname} /> : null}
            {link.href === RESOURCES_HREF ? <ResourcesMenu pathname={pathname} /> : null}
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
  menuButtonRef,
}: {
  pathname: string;
  onClose: () => void;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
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
              const active = isNavItemActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-r-md border-l-4 px-4 py-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary ${active ? "border-brand-secondary bg-brand-soft text-brand-primary" : "border-transparent text-brand-text hover:bg-brand-soft hover:text-brand-primary"}`}
                  >
                    {link.label}
                    <ArrowRight aria-hidden="true" size={14} className="text-brand-secondary" />
                  </Link>
                  {link.href === "/services" ? (
                    <ul className="mb-2 mt-1 space-y-0.5 pl-5">
                      {services.map((service) => {
                        // The service page being viewed: soft background, Medivue Blue text and a
                        // Citrus Green bar, echoing the active top-level item above it.
                        const current = isActive(pathname, service.href);
                        return (
                          <li key={service.slug}>
                            <Link
                              href={service.href}
                              onClick={onClose}
                              aria-current={current ? "page" : undefined}
                              className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary ${current ? "bg-brand-soft text-brand-primary before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-brand-secondary" : "text-brand-muted hover:bg-brand-soft hover:text-brand-primary"}`}
                            >
                              <service.Icon aria-hidden="true" size={15} className="shrink-0 text-brand-secondary" />
                              {service.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                  {link.href === RESOURCES_HREF ? (
                    <ul className="mb-2 mt-1 space-y-0.5 pl-5">
                      {resourceLinks
                        .filter((item) => item.href !== RESOURCES_HREF)
                        .map((item) => {
                          const current = isActive(pathname, item.href);
                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={onClose}
                                aria-current={current ? "page" : undefined}
                                className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary ${current ? "bg-brand-soft text-brand-primary before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-brand-secondary" : "text-brand-muted hover:bg-brand-soft hover:text-brand-primary"}`}
                              >
                                {item.label}
                              </Link>
                            </li>
                          );
                        })}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-brand-border px-5 py-5">
          {/* The drawer closes as the booking dialog opens; focus then returns to the menu button. */}
          <BookingTrigger variant="secondary" className="w-full" onOpen={onClose} returnFocusRef={menuButtonRef}>
            {siteConfig.navigation.appointment.label}
          </BookingTrigger>
          <div className="pt-2 text-center">
            <span aria-hidden="true" className="mx-auto mb-2.5 block h-[3px] w-8 rounded-full bg-brand-secondary" />
            <p className="font-heading text-[0.62rem] font-semibold uppercase leading-5 tracking-[0.22em] text-brand-primary">
              {taglineParts.map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
            </p>
          </div>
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

  // Only drives the header shadow, which never changes layout.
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

  // From sm the header sticks at minus the tagline bar's height (h-9), so the bar scrolls away with the page
  // and the navigation row pins to the top. The header's height never changes, so nothing below it moves.
  return (
    <header
      className={`no-print sticky top-0 z-40 bg-brand-white/95 sm:-top-9 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-[0_16px_40px_-28px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]" : "shadow-[0_1px_0_var(--color-border)]"}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 sm:focus:top-13 focus:rounded-lg focus:bg-brand-white focus:px-4 focus:py-2 focus:text-brand-primary"
      >
        Skip to content
      </a>

      {/* Brand tagline bar: the tagline centred between hairlines that fade towards the edges, each closed
          by a short Citrus Green slant from the logo's diagonal. Too long for phones, so it starts at sm;
          the mobile menu carries the tagline instead. Its h-9 must match the header's sm:-top-9. */}
      <div className="hidden bg-[linear-gradient(90deg,var(--color-primary-deep),var(--color-primary)_22%,var(--color-primary)_78%,var(--color-primary-deep))] text-brand-white sm:block">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:gap-5 lg:px-8">
          <span aria-hidden="true" className="h-px min-w-6 flex-1 bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--color-white)_32%,transparent))]" />
          <span aria-hidden="true" className="h-3.5 w-[3px] shrink-0 -skew-x-[18deg] bg-brand-secondary" />
          <p className="whitespace-nowrap font-heading text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-brand-white/90 lg:text-[0.64rem] lg:tracking-[0.3em]">
            {taglineParts.map((part, index) => (
              <Fragment key={part}>
                {index > 0 ? (
                  <>
                    {" "}
                    <span aria-hidden="true" className="mx-2 inline-block size-[5px] -translate-y-px rounded-full bg-brand-secondary align-middle lg:mx-3" />{" "}
                  </>
                ) : null}
                {part}
              </Fragment>
            ))}
          </p>
          <span aria-hidden="true" className="h-3.5 w-[3px] shrink-0 -skew-x-[18deg] bg-brand-secondary" />
          <span aria-hidden="true" className="h-px min-w-6 flex-1 bg-[linear-gradient(270deg,transparent,color-mix(in_srgb,var(--color-white)_32%,transparent))]" />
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

        <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-8">
          <WithPathname>{(pathname) => <DesktopNav pathname={pathname} />}</WithPathname>
          <BookingTrigger variant="secondary" className="lg:max-xl:px-4 lg:max-xl:tracking-[0.12em]">
            {siteConfig.navigation.appointment.label}
          </BookingTrigger>
        </nav>

        {/* Below lg the links live in the menu; Book Appointment stays in view beside it from sm up. */}
        <div className="flex items-center gap-3 lg:hidden">
          <BookingTrigger variant="secondary" className="max-sm:hidden">
            {siteConfig.navigation.appointment.label}
          </BookingTrigger>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-text transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" size={20} />
          </button>
        </div>
      </div>

      {menuOpen
        ? createPortal(
            <WithPathname>{(pathname) => <MobileDrawer pathname={pathname} onClose={closeMenu} closeButtonRef={closeButtonRef} menuButtonRef={menuButtonRef} />}</WithPathname>,
            document.body,
          )
        : null}
    </header>
  );
}
