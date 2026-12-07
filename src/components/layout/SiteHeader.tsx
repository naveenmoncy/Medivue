"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig, type SiteLink } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { MedivueLogo } from "@/components/layout/MedivueLogo";

interface NavigationLinksProps {
  links: readonly SiteLink[];
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}

function NavigationLinks({ links, pathname, mobile = false, onNavigate }: NavigationLinksProps) {
  return (
    <>
      {links.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(`${link.href}/`));

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={
              mobile
                ? `rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-brand-soft hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary ${isActive ? "bg-brand-soft text-brand-primary" : "text-brand-text"}`
                : `whitespace-nowrap text-sm font-medium transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${isActive ? "text-brand-primary" : "text-brand-text"}`
            }
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}

type RouteAwareNavigationLinksProps = Omit<NavigationLinksProps, "pathname">;

function RouteAwareNavigationLinks({ links, mobile, onNavigate }: RouteAwareNavigationLinksProps) {
  const pathname = usePathname();
  return <NavigationLinks links={links} pathname={pathname} mobile={mobile} onNavigate={onNavigate} />;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-brand-border bg-brand-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-white focus:px-4 focus:py-2 focus:text-brand-primary"
      >
        Skip to content
      </a>
      <div className="mx-auto flex min-h-[4.5rem] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          <MedivueLogo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          <Suspense fallback={<NavigationLinks links={siteConfig.navigation.links} pathname="" />}>
            <RouteAwareNavigationLinks links={siteConfig.navigation.links} />
          </Suspense>
          <Button href={siteConfig.navigation.appointment.href} className="ml-1 whitespace-nowrap px-4">
            {siteConfig.navigation.appointment.label}
          </Button>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-text transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="border-t border-brand-border bg-brand-white px-4 py-4 sm:px-6 xl:hidden"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-1">
          <Suspense
            fallback={
              <NavigationLinks
                links={siteConfig.navigation.links}
                pathname=""
                mobile
                onNavigate={() => setMenuOpen(false)}
              />
            }
          >
            <RouteAwareNavigationLinks
              links={siteConfig.navigation.links}
              mobile
              onNavigate={() => setMenuOpen(false)}
            />
          </Suspense>
          <Button
            href={siteConfig.navigation.appointment.href}
            className="mt-3 w-full"
            onClick={() => setMenuOpen(false)}
          >
            {siteConfig.navigation.appointment.label}
          </Button>
        </div>
      </nav>
    </header>
  );
}
