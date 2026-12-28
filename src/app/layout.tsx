import type { Metadata, Viewport } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FestivalCursor } from "@/components/ui/FestivalCursor";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const fontVariables = {
  "--font-space-grotesk": '"Space Grotesk", system-ui',
  "--font-outfit": '"Outfit", system-ui',
  "--font-inter": '"Inter", system-ui',
} as React.CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "JUBILATION 2K27 | National Technical, Cultural & Sports Fest — NEC",
    template: "%s | JUBILATION 2K27",
  },
  description:
    "Official digital platform for JUBILATION 2K27 — A National Level Technical, Cultural & Inter-Collegiate Sports Fest at Narasaraopeta Engineering College (Autonomous), 7–9 January 2027. Sports: 6–7 January 2027.",
  keywords: [
    "JUBILATION 2K27",
    "Narasaraopeta Engineering College",
    "NEC Narasaraopet",
    "NIPS",
    "National Level Technical Fest",
    "Cultural Fest Andhra Pradesh",
    "Inter-Collegiate Sports Fest",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: "JUBILATION 2K27",
    title: "JUBILATION 2K27 — Beyond the Ordinary. Into the Extraordinary.",
    description:
      "7–9 January 2027 (Sports: 6–7 Jan 2027) at Narasaraopeta Engineering College (Autonomous), Palnadu District, A.P.",
    images: [
      {
        url: "/images/showcase-arena.jpg",
        width: 1200,
        height: 675,
        alt: "JUBILATION 2K27 Festival Arena",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JUBILATION 2K27 — National Fest | NEC",
    description:
      "7–9 January 2027 at Narasaraopeta Engineering College (Autonomous). Explore events & register now.",
    images: ["/images/showcase-arena.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#17091F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="dark"
      style={fontVariables}
    >
      <head>
        {/* Browser-loaded fonts with system fallbacks avoid build-time network dependence. */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" />
      </head>
      <body className="min-h-screen bg-bg-primary font-sans text-ink-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-gold focus:px-5 focus:py-2.5 focus:font-display focus:text-xs focus:font-bold focus:text-[#17091F]"
        >
          Skip to main content
        </a>
        <FestivalCursor />
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
