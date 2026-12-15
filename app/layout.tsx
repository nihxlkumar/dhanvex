import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL, SITE_INFO } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "MedicalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_INFO.name,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}/images/logo.jpeg`,
      email: SITE_INFO.email,
      telephone: SITE_INFO.telephone,
      description:
        "B2B pharmaceutical trading and supply company in India offering quality tablets, capsules, injectables, and medicines across Critical Care, Antibiotics, General Medicine, Gastro, Nutraceuticals, Gynecology, and Dermatology.",
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_INFO.locality,
        addressRegion: SITE_INFO.region,
        addressCountry: SITE_INFO.country,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_INFO.telephone,
        email: SITE_INFO.email,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_INFO.name,
      description: SITE_INFO.tagline,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#061E3C",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dhanvex Healthcare | Trusted Partner in Pharma Healthcare",
    template: "%s | Dhanvex Healthcare",
  },
  description:
    "B2B pharmaceutical trading & supply in India offering quality tablets, capsules, injectables, Critical Care, Antibiotics, Gastro, Derma & more.",
  applicationName: SITE_INFO.name,
  keywords: [
    "Dhanvex Healthcare",
    "pharmaceutical supplier India",
    "B2B pharmaceutical trading",
    "pharmaceutical distributor India",
    "tablets and capsules wholesale",
    "injectables supplier India",
    "critical care medicines",
    "antibiotics distributor",
    "general medicine wholesale",
    "gastroenterology medicines",
    "nutraceuticals supplier",
    "gynecology pharmaceuticals",
    "dermatology medicines",
    "WHO-GMP certified pharmaceutical sourcing",
    "Pan-India hospital supply",
    "Gurugram pharmaceutical company",
  ],
  authors: [{ name: SITE_INFO.name, url: SITE_URL }],
  creator: SITE_INFO.name,
  publisher: SITE_INFO.name,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Dhanvex Healthcare | Trusted Partner in Pharma Healthcare",
    description:
      "Delivering quality tablets, capsules, injectables & healthcare formulations across 8 therapeutic segments through trusted manufacturing and supply networks in India.",
    url: "/",
    siteName: SITE_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/logo.jpeg",
        width: 1024,
        height: 1024,
        alt: "Dhanvex Healthcare — Trusted Pharmaceutical Supply Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhanvex Healthcare | Trusted Partner in Pharma Healthcare",
    description:
      "B2B pharmaceutical trading & supply across India — Tablets, Capsules, Injectables, Critical Care, Antibiotics, Gastro, Nutraceuticals, Gynecology & Derma.",
    images: ["/images/logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ ["--announcement-bar-height" as string]: "0px" }} className="lenis">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <link href="/dbc/base.css" rel="stylesheet" />
        <link href="/dbc/header-navigation.css" rel="stylesheet" />
        <link href="/dbc/button.css" rel="stylesheet" />
        <link href="/dbc/section-header.css" rel="stylesheet" />
        <link href="/dbc/footer-cta.css" rel="stylesheet" />
        <link href="/dbc/hero-section.css" rel="stylesheet" />
        <link href="/dbc/article-card.css" rel="stylesheet" />
        <link href="/dbc/carousel-navigation.css" rel="stylesheet" />
        <link href="/dbc/home-page.css" rel="stylesheet" />
        <link href="/dbc/loading.css" rel="stylesheet" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <div style={{ display: "contents" }}>
          <div className="debecker-theme">
            <SmoothScroll />
            <Navbar />
            <main className="main-content svelte-55ppgr">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
