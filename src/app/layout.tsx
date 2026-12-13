import type { Metadata } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { BookingProvider } from "@/components/features/booking/BookingProvider";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  // Set from MEDIVUE_SITE_URL once the production domain is confirmed (src/lib/seo.ts).
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: "Medivue | Your Partner in Recovery. Your Partner in Life.",
  description: "Your Partner in Recovery. Your Partner in Life.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior lets Next.js jump straight to the top on route changes despite the smooth scrolling in globals.css.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Temporary stand-ins for Moirest and Euphemia UCAS until Medivue supplies the licensed files (docs/BRAND_GUIDELINES.md). */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Marks motion as available before first paint, so scroll-reveal elements start hidden only when JavaScript will reveal them. */}
        <Script id="mv-motion" strategy="beforeInteractive">
          {"if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}"}
        </Script>
        <MotionProvider />
        <BookingProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </BookingProvider>
      </body>
    </html>
  );
}
