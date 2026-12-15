import { Suspense } from "react";
import type { Metadata } from "next";
import InjectableCatalog, { type InjectableProduct } from "@/components/InjectableCatalog";
import catalog from "@/dhanvex_product_catalog.json";
import { SITE_URL, SITE_INFO } from "@/lib/site";

const productsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: `${SITE_URL}/products`,
        },
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/products#webpage`,
      url: `${SITE_URL}/products`,
      name: `Pharmaceutical Product Catalog & Therapeutic Segments | ${SITE_INFO.name}`,
      description:
        "Browse Dhanvex Healthcare's pharmaceutical catalog covering Tablets, Capsules, Vials, Ampoules, Prefilled Syringes, and IV Bottles across 8 therapeutic segments.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "ItemList",
      name: "Dhanvex Healthcare Therapeutic Segments",
      numberOfItems: catalog.filters.therapeuticSegments.length,
      itemListElement: catalog.filters.therapeuticSegments.map((segment, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: segment.name,
        url: `${SITE_URL}/products?segment=${segment.slug}`,
      })),
    },
  ],
};

const CATALOG_PRODUCTS: InjectableProduct[] = catalog.products.map((p) => ({
  molecule: p.displayName,
  strength: p.strengthDisplay,
  packing: p.packing,
  packingTypes: p.packingTypes,
  injectableCategorySlug: p.injectableCategorySlug,
  therapeuticSegmentSlug: p.therapeuticSegmentSlug,
  secondarySegments: p.secondarySegments,
  therapeuticClass: p.therapeuticClass,
}));

export const metadata: Metadata = {
  title: "Pharmaceutical Product Catalog",
  description:
    "Explore Dhanvex Healthcare's B2B catalog: Tablets, Capsules, Vials, Ampoules, PFS & IV Bottles across Critical Care, Antibiotics, Gastro, Derma & more.",
  keywords: [
    "Dhanvex Healthcare product catalog",
    "injectable molecules India",
    "tablets capsules supplier",
    "critical care injectables",
    "antibiotic injectables B2B",
    "general medicine wholesale",
    "gastro pharmaceuticals",
    "nutraceuticals distributor",
    "gynecology medicines",
    "dermatology products India",
  ],
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Pharmaceutical Product Catalog | Dhanvex Healthcare",
    description:
      "Search and enquire across Dhanvex Healthcare's multi-segment pharmaceutical range — Tablets, Capsules, Vials, Ampoules, Prefilled Syringes & IV Bottles.",
    url: "/products",
    siteName: SITE_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/logo.jpeg",
        width: 1024,
        height: 1024,
        alt: "Dhanvex Healthcare Product Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmaceutical Product Catalog | Dhanvex Healthcare",
    description:
      "Browse B2B pharmaceutical formulations across Critical Care, Antibiotics, General Medicine, Gastro, Injectables, Nutraceuticals, Gynecology & Derma.",
    images: ["/images/logo.jpeg"],
  },
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
      {/* Hero with Full-Page Product Closeup Backdrop */}
      <section
        id="products-hero"
        className="relative overflow-hidden bg-[#061E3C] text-white min-h-[100dvh] flex items-center justify-center pt-32 pb-20"
      >
        <img
          src="/images/product_closeup.png"
          alt="Dhanvex Healthcare Pharmaceutical Product Portfolio"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,30,60,0.62) 0%, rgba(6,30,60,0.44) 50%, rgba(6,30,60,0.82) 100%)",
          }}
        />
        <div className="section-container relative z-10 text-center">
          <h1
            className="font-bold text-white mb-6 leading-[1.05]"
            style={{
              fontSize: "clamp(3rem, 6.5vw, 6.25rem)",
              letterSpacing: "-0.04em",
            }}
          >
            Our Product Range
          </h1>
          <p
            className="text-blue-50/95 max-w-[46rem] mx-auto leading-[1.3]"
            style={{
              fontSize: "clamp(1.125rem, 1.8vw, 1.625rem)",
              letterSpacing: "-0.0325rem",
            }}
          >
            Some injectable molecules across{" "}
            <span className="text-[#56D968] font-semibold">Vials, Ampoules, Prefilled Syringes &amp; IV Bottles</span>
          </p>
        </div>
      </section>

      {/* Complete Injectable Product Catalog */}
      <section id="injectables" className="section-pad bg-[var(--dv-ivory)]">
        <div className="section-container">
          <div className="mb-8">
            <h2
              className="mb-3"
              style={{
                fontWeight: 400,
                color: "#595959",
                fontSize: "clamp(1.5rem, 2.8vw, 2.5rem)",
                lineHeight: 1.2,
                letterSpacing: "-0.075rem",
              }}
            >
              Complete Injectable Product{" "}  Catalog
            </h2>
            <p
              className="text-[var(--dv-text-light)] max-w-3xl"
              style={{
                fontSize: "clamp(1.125rem, 1.4vw, 1.25rem)",
                lineHeight: 1.4,
                letterSpacing: "-0.025rem",
              }}
            >
              Search, filter, and shortlist from all <strong className="text-gradient">injectable formulations</strong>. Add multiple molecules to your Quote List for instant bulk pricing or institutional sourcing enquiries.
            </p>
          </div>

          <Suspense fallback={<div className="py-12 text-center text-sm text-[var(--dv-text-light)]">Loading catalog...</div>}>
            <InjectableCatalog
              products={CATALOG_PRODUCTS}
              categories={catalog.filters.injectableCategories}
              segments={catalog.filters.therapeuticSegments}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}
