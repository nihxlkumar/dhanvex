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

// Complete 51-molecule Injectable Range from Dhanvex Healthcare FY 2026-27 PDF Portfolio
const INJECTABLE_PRODUCTS: InjectableProduct[] = [
  { molecule: "Acetylcysteine 5ml", strength: "200 mg/ml", packing: "Ampoule" },
  { molecule: "Amikacin", strength: "100 / 250 / 500 mg", packing: "Vial" },
  { molecule: "Aztreonam", strength: "500mg / 1 gm", packing: "Vial" },
  { molecule: "Amiodarone", strength: "150 mg/3 ml", packing: "Ampoule" },
  { molecule: "Amphotericin B", strength: "50 mg", packing: "Vial" },
  { molecule: "Anidulafungin", strength: "100 mg", packing: "Vial" },
  { molecule: "Caspofungin", strength: "50 mg / 70 mg", packing: "Vial" },
  { molecule: "Cefepime", strength: "500 mg, 1 g, 2 g", packing: "Vial" },
  { molecule: "Cefepime + Tazobactam", strength: "1.125 g, 2.25 g", packing: "Vial" },
  { molecule: "Cefoperazone", strength: "500 mg, 1 g", packing: "Vial" },
  { molecule: "Cefoperazone + Sulbactam", strength: "1.5 g, 3 g", packing: "Vial" },
  { molecule: "Cefotaxime", strength: "250 mg, 500 mg, 1 g", packing: "Vial" },
  { molecule: "Cefpirome", strength: "1 g", packing: "Vial" },
  { molecule: "Ceftriaxone", strength: "250 mg, 500 mg, 1 g", packing: "Vial" },
  { molecule: "Ceftriaxone + Sulbactam", strength: "750 mg, 1.5 g", packing: "Vial" },
  { molecule: "Cefuroxime", strength: "250 mg, 750 mg, 1.5 g", packing: "Vial" },
  { molecule: "Ceftazidime", strength: "1 g, 2 g", packing: "Vial" },
  { molecule: "Ceftazidime + Avibactam", strength: "2.5 g", packing: "Vial" },
  { molecule: "Clindamycin", strength: "300 mg, 600 mg", packing: "Ampoule/Vial" },
  { molecule: "Colistimethate Sodium", strength: "1 MIU, 2 MIU, 3 MIU, 4.5 MIU", packing: "Vial" },
  { molecule: "Daptomycin", strength: "350 mg / 500 mg", packing: "Vial" },
  { molecule: "Dexamethasone Sodium Phosphate", strength: "4 mg/ml, 8 mg/2 ml", packing: "Ampoule" },
  { molecule: "Diclofenac Sodium", strength: "75 mg/3 ml", packing: "Ampoule" },
  { molecule: "Dobutamine", strength: "250 mg/20 ml", packing: "Vial" },
  { molecule: "Dopamine", strength: "200 mg/5 ml", packing: "Ampoule" },
  { molecule: "Doripenem", strength: "500 mg", packing: "Vial" },
  { molecule: "Doxycycline", strength: "100 mg", packing: "Vial" },
  { molecule: "Edaravone", strength: "30 mg/20 ml", packing: "Ampoule" },
  { molecule: "Enoxaparin Sodium", strength: "20 mg, 40 mg, 60 mg, 80 mg", packing: "Prefilled Syringe" },
  { molecule: "Ertapenem", strength: "1 g", packing: "Vial" },
  { molecule: "Esomeprazole Sodium", strength: "40 mg", packing: "Vial" },
  { molecule: "Ferric Carboxymaltose", strength: "500 mg/10 ml, 1000 mg/20 ml", packing: "Vial" },
  { molecule: "Ganciclovir Sodium", strength: "500 mg", packing: "Vial" },
  { molecule: "Gentamicin", strength: "40 mg/ml, 80 mg/2 ml", packing: "Ampoule" },
  { molecule: "Glutathione", strength: "600 mg, 1200 mg", packing: "Vial" },
  { molecule: "Heparin Sodium", strength: "5000 IU/ml, 25000 IU/5 ml", packing: "Vial" },
  { molecule: "Hydrocortisone Sodium Succinate", strength: "100 mg, 200 mg", packing: "Vial" },
  { molecule: "Imipenem + Cilastatin", strength: "500 mg + 500 mg", packing: "Vial" },
  { molecule: "Iron Sucrose", strength: "100 mg/5 ml", packing: "Ampoule/Vial" },
  { molecule: "Labetalol Hydrochloride", strength: "100 mg/20 ml", packing: "Vial" },
  { molecule: "Levetiracetam", strength: "500 mg/5 ml", packing: "Vial" },
  { molecule: "Meropenem", strength: "500 mg, 1 g, 2 g", packing: "Vial" },
  { molecule: "Meropenem + Sulbactam", strength: "1.5 g", packing: "Vial" },
  { molecule: "Methylcobalamin", strength: "500 mcg, 1500 mcg", packing: "Ampoule" },
  { molecule: "Noradrenaline", strength: "2mg/2ml, 4 mg/4 ml", packing: "Ampoule" },
  { molecule: "Octreotide", strength: "50 mcg/ml, 100 mcg/ml", packing: "Ampoule/Vial" },
  { molecule: "Ondansetron", strength: "2 mg/ml, 4 mg/2 ml", packing: "Ampoule" },
  { molecule: "Pantoprazole Sodium", strength: "40 mg", packing: "Vial" },
  { molecule: "Piperacillin + Tazobactam", strength: "1.125, 2.25 g, 4.5 g", packing: "Vial" },
  { molecule: "Polymyxin B", strength: "5 lakh IU", packing: "Vial" },
  { molecule: "Paracetamol (IV)", strength: "1 g/100 ml", packing: "IV Bottle" },
];

const SEGMENTS = [
  { id: "injectables", label: "Injectables" },
  { id: "critical-care", label: "Critical Care", desc: "ICU, cardiac & emergency life-saving formulations.", image: "/dbc/1eeb6b4e-70d3-452d-9b74-67017b42ac29-offering_one_on_one_featured-optimized.webp" },
  { id: "antibiotics", label: "Antibiotics", desc: "Broad-spectrum cephalosporins, carbapenems & beta-lactamase combinations.", image: "/dbc/f872e5dd-bfb6-4398-b41f-74cf6399e2a0-offering_voyage_featured-optimized.webp" },
  { id: "general-medicine", label: "General Medicine", desc: "Everyday clinical therapeutics for hospitals and clinics.", image: "/dbc/image-1-optimized.webp" },
  { id: "gastro", label: "Gastro", desc: "PPIs, antiemetics & gastrointestinal care.", image: "/dbc/983ac6a6-cf26-4c2a-acf6-b6670b2ce003-image_container_14-optimized.webp" },
  { id: "gynecology", label: "Gynecology", desc: "Maternal care, iron sucrose & women's health.", image: "/dbc/cfe40b58-177b-4182-8c98-1a1f42993311-image_container_10-optimized.webp" },
  { id: "derma", label: "Derma", desc: "Dermatological & glutathione-based specialty care.", image: "/dbc/a73cb701-62d1-4b2a-be36-aca348ebe042-img_3615-optimized.webp" },
  { id: "nutraceuticals", label: "Nutraceuticals", desc: "Vitamins, methylcobalamin & clinical nutrition.", image: "/dbc/33b3a372-032c-4e1c-b4ad-1ba5ea49f1a2-debecker_academy_douglas-optimized.webp" },
];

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
