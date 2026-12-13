import type { Metadata, Viewport } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { BookingProvider } from "@/components/features/booking/BookingProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { businessRegion, seoDefaults, siteUrl, siteVerification } from "@/config/seo";
import { organizationSchema, schemaGraph, websiteSchema } from "@/lib/seo/schema";
import "./globals.css";

// Temporary stand-ins for Moirest and Euphemia UCAS until Medivue supplies the licensed files
// (docs/BRAND_GUIDELINES.md). next/font downloads them at build time and serves them from this site,
// so visitors' browsers make no request to Google and the text renders without layout shift.
const headingFont = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seoDefaults.defaultTitle, template: seoDefaults.titleTemplate },
  description: seoDefaults.description,
  applicationName: seoDefaults.siteName,
  keywords: [...seoDefaults.keywords],
  category: "healthcare",
  openGraph: {
    type: "website",
    siteName: seoDefaults.siteName,
    locale: seoDefaults.locale,
    url: "/",
    title: seoDefaults.defaultTitle,
    description: seoDefaults.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seoDefaults.defaultTitle,
    description: seoDefaults.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(siteVerification.google || siteVerification.bing
    ? {
        verification: {
          ...(siteVerification.google ? { google: siteVerification.google } : {}),
          ...(siteVerification.bing ? { other: { "msvalidate.01": siteVerification.bing } } : {}),
        },
      }
    : {}),
  other: {
    "geo.region": "IN-KL",
    "geo.placename": businessRegion.state,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e5285",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior lets Next.js jump straight to the top on route changes despite the smooth scrolling in globals.css.
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Marks motion as available before first paint, so scroll-reveal elements start hidden only when JavaScript will reveal them. */}
        <Script id="mv-motion" strategy="beforeInteractive">
          {"if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}"}
        </Script>
        {/* Who Medivue is, once for the whole site; each page adds what describes it. */}
        <JsonLd data={schemaGraph(organizationSchema(), websiteSchema())} />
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
