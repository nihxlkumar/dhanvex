import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import DbcInteractions from "@/components/DbcInteractions";
import { SITE_URL, SITE_INFO } from "@/lib/site";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
  description:
    "Dhanvex Healthcare is a B2B pharmaceutical trading and supply company delivering tablets, capsules, injectables, and multi-segment healthcare products across India.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};

export const metadata: Metadata = {
  title: "Dhanvex Healthcare | Trusted Partner in Pharma Healthcare",
  description:
    "B2B pharmaceutical trading & supply in India offering quality tablets, capsules, injectables, Critical Care, Antibiotics, Gastro, Derma & more.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const htmlPath = path.join(process.cwd(), "data", "dbc-home.html");
  const dbcMainHtml = fs.readFileSync(htmlPath, "utf-8");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <DbcInteractions />
      <div dangerouslySetInnerHTML={{ __html: dbcMainHtml }} />
    </>
  );
}
