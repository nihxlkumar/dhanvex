import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: {
    default: "Dhanvex Healthcare | Specialized Injectables & Pharmaceutical Supply",
    template: "%s | Dhanvex Healthcare",
  },
  description:
    "Dhanvex Healthcare supplies 51+ hospital-grade injectable molecules across sterile vials, ampoules, prefilled syringes, and IV bottles, plus 8 therapeutic segments Pan-India.",
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "Dhanvex Healthcare | Specialized Injectables & Pharmaceutical Supply",
    description:
      "Partner with Dhanvex Healthcare for reliable Pan-India B2B supply of 51+ injectable molecules and 8 therapeutic segments.",
    siteName: "Dhanvex Healthcare",
    type: "website",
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
