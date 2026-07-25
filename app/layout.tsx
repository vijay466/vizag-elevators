import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloorIndicator from "@/components/FloorIndicator";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/data/company";

// Fonts are loaded via a standard <link> tag (see <head> below) rather than
// next/font, so the font CSS is fetched by the browser at runtime. This keeps
// the fonts fully swappable and avoids a Google Fonts fetch at build time.

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vizagelevators.com"),
  title: {
    default: "Vizag Elevators | Premium Elevators, Visakhapatnam",
    template: "%s | Vizag Elevators",
  },
  description:
    "Vizag Elevators designs, manufactures, installs, and maintains premium elevators for residential, commercial, industrial and institutional buildings in Visakhapatnam. Established 2008.",
  keywords: [
    "elevators Visakhapatnam",
    "lift company Vizag",
    "home elevators Vizag",
    "elevator AMC Visakhapatnam",
    "MRL elevators",
    "hospital elevators",
  ],
  openGraph: {
    title: "Vizag Elevators | Premium Elevators, Visakhapatnam",
    description:
      "Designing, installing, and maintaining premium elevators across Visakhapatnam since 2008.",
    url: "https://www.vizagelevators.com",
    siteName: "Vizag Elevators",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vizag Elevators | Premium Elevators, Visakhapatnam",
    description:
      "Designing, installing, and maintaining premium elevators across Visakhapatnam since 2008.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    image: "https://www.vizagelevators.com/og.jpg",
    "@id": "https://www.vizagelevators.com",
    url: "https://www.vizagelevators.com",
    telephone: company.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: "Visakhapatnam",
      addressRegion: "Andhra Pradesh",
      postalCode: "530016",
      addressCountry: "IN",
    },
    foundingDate: "2008",
    priceRange: "₹₹₹",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-shaft text-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brass focus:text-shaft focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Nav />
        <FloorIndicator />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
