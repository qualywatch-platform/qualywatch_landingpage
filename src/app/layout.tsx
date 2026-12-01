import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Fonts are shipped with the site: a build never depends on Google Fonts.
const display = localFont({
  src: "../fonts/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "../fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
  display: "swap",
});

const mono = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

const marker = localFont({
  src: "../fonts/permanent-marker-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-marker",
  display: "swap",
});

const SITE_URL = "https://www.qualywatch.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Qualywatch — Pilotez la qualité de votre établissement",
    template: "%s · Qualywatch",
  },
  description:
    "Transformez le ressenti de vos clients en données claires et en actions concrètes. Un système de pilotage continu de la qualité perçue.",
  applicationName: "Qualywatch",
  authors: [{ name: "Qualywatch" }],
  keywords: [
    "feedback client",
    "satisfaction client",
    "NPS",
    "CSAT",
    "QR code feedback",
    "expérience client SaaS",
    "Qualywatch",
    "pilotage qualité",
    "Sénégal",
    "Afrique de l'Ouest",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/icon.png?v=2", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico?v=2", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: { url: "/apple-icon.png?v=2", type: "image/png", sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    siteName: "Qualywatch",
    locale: "fr_FR",
    url: SITE_URL,
    title: "Qualywatch — Pilotez la qualité de votre établissement",
    description:
      "Avis, réclamations, demandes et suggestions au même endroit : chacun est confié à la bonne personne, traité dans les délais et suivi jusqu'au bout.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Qualywatch — Pilotez la qualité de votre établissement",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qualywatch — Pilotez la qualité de votre établissement",
    description:
      "Avis, réclamations, demandes : tout est confié, traité et suivi jusqu'au bout.",
    site: "@qualywatch",
    creator: "@qualywatch",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "TvyG8LhavwTlwvc0IpQrGbBGi3EgeMQ4gjxuNiBk60Y",
  },
};

const noFlashScript = `(function(){try{document.documentElement.setAttribute('data-theme','light');localStorage.setItem('qw-theme','light');}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}#organization`,
      name: "Qualywatch",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      sameAs: [
        "https://www.facebook.com/profile.php?id=61589270003634",
        "https://x.com/qualywatch",
        "https://www.instagram.com/qualywatch",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "aishaseye@qualywatch.com",
        telephone: "+221 70 407 26 68",
        contactType: "customer support",
        areaServed: ["SN", "FR", "CI", "MA", "ML", "BJ", "TG", "GN"],
        availableLanguage: ["French", "English"],
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dakar",
        addressCountry: "SN",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}#software`,
      name: "Qualywatch",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      url: SITE_URL,
      description:
        "Plateforme SaaS de pilotage de la satisfaction client : collecte multi-canal (QR code, lien, email), alertes temps réel, IA d'analyse, SLA, gamification.",
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Pro", price: "69", priceCurrency: "USD" },
        { "@type": "Offer", name: "Business", price: "139", priceCurrency: "USD" },
        { "@type": "Offer", name: "Enterprise", price: "190", priceCurrency: "USD" },
      ],
      provider: { "@id": `${SITE_URL}#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${body.variable} ${mono.variable} ${marker.variable} h-full`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className="min-h-full text-text antialiased" style={{ background: "#FFFFFF" }} suppressHydrationWarning>
        <Script id="qw-theme-init" strategy="beforeInteractive">
          {noFlashScript}
        </Script>
        <Script
          id="qw-structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
