import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

/*
 * The fonts are kept in the repository (app/fonts, the Latin files Google
 * Fonts serves, all under the SIL Open Font License) rather than fetched from
 * Google at build time: on 27 November 2026 Google answered Vercel's build
 * with font addresses next/font/google could not read, and every build
 * failed. Visitors get the same files from our own domain as before.
 */

// Wordmark and monograms only — never a heading, never a sentence.
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin-400-500.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-cormorant",
  adjustFontFallback: "Times New Roman",
});

// Headings and body. Chosen for legibility for non-native English readers.
const publicSans = localFont({
  src: "./fonts/public-sans-latin-100-900.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-public-sans",
});

// Eyebrows, step numbers, footers, the licence line. Never body copy.
const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500.woff2", weight: "500" },
  ],
  display: "swap",
  variable: "--font-plex-mono",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  themeColor: "#f6f5f0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  generator: undefined,
  keywords: [
    "AI consultancy Dubai",
    "business process automation UAE",
    "DIFC AI consultancy",
    "SME automation Dubai",
    "AI implementation partner",
    "process mapping consultancy",
    "workflow automation Gulf",
    "custom software Dubai",
  ],
  category: "Business Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-AE"
      className={`${publicSans.variable} ${plexMono.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
