"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

export interface InjectableProduct {
  molecule: string;
  strength: string;
  packing: string;
  packingTypes?: string[];
  injectableCategorySlug?: string;
  therapeuticSegmentSlug?: string;
  secondarySegments?: string[];
  therapeuticClass?: string;
}

export interface CategoryFilter {
  slug: string;
  name: string;
  productCount: number;
}

export interface SegmentFilter {
  slug: string;
  name: string;
  note?: string;
}

const PACKING_TYPES = ["All Packing", "Vial", "Ampoule", "Prefilled Syringe", "IV Bottle"];

const PACKING_COLORS: Record<string, string> = {
  Vial: "bg-blue-100 text-blue-800",
  "IV Bottle": "bg-emerald-100 text-emerald-800",
  Ampoule: "bg-teal-100 text-teal-800",
  "Ampoule/Vial": "bg-cyan-100 text-cyan-800",
  "Prefilled Syringe": "bg-indigo-100 text-indigo-800",
};

function slugifySegment(name: string) {
  return name.toLowerCase().trim().replace(/\s+/g, "-");
}

export default function InjectableCatalog({
  products,
  categories = [],
  segments = [],
}: {
  products: InjectableProduct[];
  categories?: CategoryFilter[];
  segments?: SegmentFilter[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [packingFilter, setPackingFilter] = useState("All Packing");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [categoryFilter, setCategoryFilter] = useState<string>(searchParams.get("category") ?? "");
  const [segmentFilter, setSegmentFilter] = useState<string>(searchParams.get("segment") ?? "");

  useEffect(() => {
    setCategoryFilter(searchParams.get("category") ?? "");
    setSegmentFilter(searchParams.get("segment") ?? "");
  }, [searchParams]);

  const updateUrlFilters = (nextCategory: string, nextSegment: string) => {
    const params = new URLSearchParams();
    if (nextCategory) params.set("category", nextCategory);
    if (nextSegment) params.set("segment", nextSegment);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const activeSegmentObj = useMemo(
    () => segments.find((s) => s.slug === segmentFilter),
    [segments, segmentFilter]
  );

  const orderedCategories = useMemo(() => {
    const order = [
      "antibiotic-injectables",
      "specialty-injectables",
      "critical-care-injectables",
      "general-injectables",
    ];
    return [...categories].sort(
      (a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)
    );
  }, [categories]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery =
        p.molecule.toLowerCase().includes(query.toLowerCase()) ||
        p.strength.toLowerCase().includes(query.toLowerCase()) ||
        p.packing.toLowerCase().includes(query.toLowerCase()) ||
        (p.therapeuticClass ?? "").toLowerCase().includes(query.toLowerCase());

      const matchesPacking =
        packingFilter === "All Packing" ||
        p.packing.toLowerCase() === packingFilter.toLowerCase() ||
        (p.packingTypes ?? []).some((pt) => pt.toLowerCase() === packingFilter.toLowerCase());

      const matchesCategory =
        !categoryFilter || p.injectableCategorySlug === categoryFilter;

      const matchesSegment =
        !segmentFilter ||
        segmentFilter === "injectables" ||
        p.therapeuticSegmentSlug === segmentFilter ||
        (p.secondarySegments ?? []).some((s) => slugifySegment(s) === segmentFilter);

      return matchesQuery && matchesPacking && matchesCategory && matchesSegment;
    });
  }, [products, query, packingFilter, categoryFilter, segmentFilter]);

  return (
    <div>
      <style>{`
        .dv-catalog-controls-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 0.875rem;
          align-items: center;
          padding-top: 0.25rem;
        }
        .dv-catalog-view-wrap {
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }
        @media (min-width: 1024px) {
          .dv-catalog-controls-grid {
            grid-template-columns: minmax(0, 5fr) minmax(0, 4fr) minmax(0, 3fr);
          }
          .dv-catalog-view-wrap {
            justify-content: flex-end;
          }
        }
      `}</style>
      {/* Unified Filter Card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[var(--dv-gray-mid)] shadow-sm mb-6 space-y-4">
        {/* Top Row: Category Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => {
              setCategoryFilter("");
              setSegmentFilter("");
              setPackingFilter("All Packing");
              updateUrlFilters("", "");
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
              !categoryFilter && !segmentFilter
                ? "bg-[#061E3C] text-white shadow-sm"
                : "bg-[var(--dv-ivory)] text-[var(--dv-text)] border border-[var(--dv-gray-mid)] hover:border-[#0A3668]"
            }`}
          >
            <span>All</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                !categoryFilter && !segmentFilter
                  ? "bg-[#2E8B3C] text-white"
                  : "bg-white text-[var(--dv-text-light)]"
              }`}
            >
              {products.length}
            </span>
          </button>

          {orderedCategories.map((cat) => {
            const active = categoryFilter === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => {
                  const next = active ? "" : cat.slug;
                  setCategoryFilter(next);
                  setSegmentFilter("");
                  setPackingFilter("All Packing");
                  updateUrlFilters(next, "");
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#061E3C] text-white shadow-sm"
                    : "bg-[var(--dv-ivory)] text-[var(--dv-text)] border border-[var(--dv-gray-mid)] hover:border-[#0A3668]"
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    active ? "bg-[#2E8B3C] text-white" : "bg-white text-[var(--dv-text-light)]"
                  }`}
                >
                  {cat.productCount}
                </span>
              </button>
            );
          })}

          {activeSegmentObj && (
            <button
              onClick={() => {
                setSegmentFilter("");
                updateUrlFilters(categoryFilter, "");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold bg-[#2E8B3C] text-white cursor-pointer"
              title="Clear segment filter"
            >
              <span>Segment: {activeSegmentObj.name}</span>
              <span>×</span>
            </button>
          )}
        </div>

        {/* Middle Row: Search + Packing Pills + Table/Cards Toggle */}
        <div className="dv-catalog-controls-grid">
          <div style={{ position: "relative", width: "100%" }}>
            <svg
              style={{
                position: "absolute",
                left: "0.875rem",
                top: "50%",
                transform: "translateY(-50%)",
                width: "1rem",
                height: "1rem",
                color: "#94a3b8",
                pointerEvents: "none",
              }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search molecule, strength, packing, or class (e.g. Meropenem)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--dv-gray-mid)] bg-[#F2F7FC] text-[15px] text-[var(--dv-text)] placeholder:text-[var(--dv-text-light)] focus:outline-none focus:bg-white focus:border-[var(--dv-teal)] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PACKING_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setPackingFilter(type)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  packingFilter === type
                    ? "bg-[#2E8B3C] text-white shadow-sm"
                    : "bg-white text-[var(--dv-text)] border border-[var(--dv-gray-mid)] hover:bg-[var(--dv-gray)]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="dv-catalog-view-wrap">
            <div className="inline-flex items-center bg-[var(--dv-ivory)] p-1 rounded-xl border border-[var(--dv-gray-mid)]">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#061E3C] text-white shadow-sm"
                    : "text-[var(--dv-text-light)] hover:text-[#061E3C]"
                }`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>
                Table
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#061E3C] text-white shadow-sm"
                    : "text-[var(--dv-text-light)] hover:text-[#061E3C]"
                }`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
                Cards
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row: Results Count */}
        <div className="pt-3 border-t border-[var(--dv-gray)] text-sm text-[var(--dv-text-light)] font-medium">
          Showing <strong className="text-[#061E3C]">{filtered.length}</strong> of{" "}
          <strong className="text-[#061E3C]">{products.length}</strong> injectable molecules
        </div>
      </div>

      {/* B2B Sourcing Note Card for segments like Gynecology / Dermatology */}
      {activeSegmentObj?.note && (
        <div className="mb-4 p-4 rounded-2xl bg-[var(--dv-blue)]/5 border border-[var(--dv-blue)]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--dv-blue)]">
              {activeSegmentObj.name} — B2B Sourcing
            </p>
            <p className="text-sm text-[var(--dv-text)] mt-0.5">{activeSegmentObj.note}</p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center shrink-0 bg-[var(--dv-green)] hover:bg-[var(--dv-green-dark)] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
          >
            Request B2B Quote →
          </Link>
        </div>
      )}

      {viewMode === "cards" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <div
              key={p.molecule}
              className="bg-white rounded-2xl p-5 border border-[var(--dv-gray-mid)] shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-base text-[#061E3C]">{p.molecule}</h3>
                  <span
                    className={`shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      PACKING_COLORS[p.packing] ?? "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {p.packing}
                  </span>
                </div>
                <p className="text-xs font-mono text-[var(--dv-text-light)]">{p.strength}</p>
                {p.therapeuticClass && (
                  <p className="text-xs text-[var(--dv-text-light)] mt-1.5">{p.therapeuticClass}</p>
                )}
              </div>
              <Link
                href="/#contact"
                className="self-start inline-flex items-center gap-1 text-xs bg-[var(--dv-green)] hover:bg-[var(--dv-green-dark)] text-white font-semibold px-3.5 py-1.5 rounded-full transition-colors"
              >
                Enquire →
              </Link>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="sm:col-span-2 lg:col-span-3 bg-white rounded-2xl p-10 text-center text-[var(--dv-text-light)] border border-[var(--dv-gray-mid)]">
              No molecules match your filter.{" "}
              <Link href="/#contact" className="text-[var(--dv-blue)] font-semibold underline">
                Request custom sourcing
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-md overflow-hidden border border-[var(--dv-gray-mid)]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[var(--dv-deep-green)] to-[var(--dv-blue)] text-white">
                  <th className="px-5 py-4 text-left font-bold w-10">#</th>
                  <th className="px-5 py-4 text-left font-bold">Molecule</th>
                  <th className="px-5 py-4 text-left font-bold">Strength</th>
                  <th className="px-5 py-4 text-left font-bold">Packing</th>
                  <th className="px-5 py-4 text-center font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr
                    key={p.molecule}
                    className={`border-b border-gray-100 hover:bg-[var(--dv-gray)] transition-colors ${
                      i % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                    }`}
                  >
                    <td className="px-5 py-3.5 text-[var(--dv-text-light)] font-mono text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[var(--dv-text)]">{p.molecule}</td>
                    <td className="px-5 py-3.5 text-[var(--dv-text-light)] font-mono text-xs">{p.strength}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          PACKING_COLORS[p.packing] ?? "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {p.packing}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <Link
                        href="/#contact"
                        className="inline-flex items-center gap-1 text-xs bg-[var(--dv-green)] hover:bg-[var(--dv-green-dark)] text-white font-semibold px-3.5 py-1.5 rounded-full transition-colors"
                      >
                        Enquire →
                      </Link>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-[var(--dv-text-light)]">
                      No molecules match &ldquo;{query}&rdquo;.{" "}
                      <Link href="/#contact" className="text-[var(--dv-blue)] font-semibold underline">
                        Request custom sourcing
                      </Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
