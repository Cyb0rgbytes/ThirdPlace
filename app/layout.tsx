import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Inter,
  IBM_Plex_Sans_Arabic,
  DM_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE, openingHoursSpecification } from "@/lib/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressCup } from "@/components/layout/ScrollProgressCup";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-plex-arabic",
  weight: ["300", "400", "500"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}, Abu Dhabi`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  keywords: [
    "café Abu Dhabi",
    "Corniche café",
    "specialty coffee Abu Dhabi",
    "community café",
    "The Third Place",
    "breakfast Abu Dhabi",
  ],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

/**
 * Local-business structured data. For a café this is the highest-ROI markup on
 * the site — it feeds the Google knowledge panel with the address, phone and
 * hours. Note the hours are still placeholder; see lib/site.ts.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: SITE.name,
  alternateName: SITE.nameAr,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone.href.replace("tel:", ""),
  servesCuisine: ["Coffee", "Breakfast", "Middle Eastern", "International"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.villa}, ${SITE.address.street}`,
    addressLocality: SITE.address.city,
    addressCountry: "AE",
  },
  hasMap: SITE.maps.google,
  openingHoursSpecification: openingHoursSpecification(),
  sameAs: [SITE.social.instagram, SITE.social.facebook],
  hasMenu: `${SITE.url}/#menu`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* No data-scroll-behavior="smooth" and no scroll-behavior in CSS —
     * Lenis owns scrolling. Next 16 no longer overrides it, which is what
     * we want here. */
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${plexArabic.variable} ${dmMono.variable}`}
    >
      <body className="bg-ink text-cream-dim antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* First focusable element: most visitors want the menu. */}
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-sm focus:bg-neon focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to the menu
        </a>

        <SmoothScroll>
          <Header />
          <ScrollProgressCup />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
