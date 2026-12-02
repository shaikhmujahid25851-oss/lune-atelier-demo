"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORY_LIST } from "@/data/content";
import { ALL_COLORS, ALL_SIZES, PRICE_BUCKETS, SORT_OPTIONS, applyFilters, type Filters } from "@/lib/search";
import ProductGrid from "./ProductGrid";
import { btnOutline, btnPrimary, inputClass } from "@/components/ui/styles";
import { cn } from "@/lib/utils";

export interface FixedScope {
  category?: string;
  gender?: "women" | "men";
  onlyNew?: boolean;
}

const chip = (active: boolean) =>
  cn("min-h-10 border px-3 text-sm transition-colors", active ? "border-midnight bg-midnight text-ivory" : "border-midnight/25 bg-white hover:border-midnight");

export default function ShopBrowser({ fixed = {} }: { fixed?: FixedScope }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [drawer, setDrawer] = useState(false);

  const filters: Filters = {
    q: sp.get("q") ?? "",
    category: fixed.category ?? sp.get("category") ?? "",
    gender: fixed.gender ?? "",
    price: sp.get("price") ?? "",
    size: sp.get("size") ?? "",
    color: sp.get("color") ?? "",
    onlyNew: fixed.onlyNew || sp.get("new") === "1",
    onlyBest: sp.get("best") === "1",
    sort: sp.get("sort") ?? "featured",
  };

  const base = useMemo(
    () => PRODUCTS.filter((p) => (fixed.category ? p.categorySlug === fixed.category : true)),
    [fixed.category],
  );
  const results = useMemo(() => applyFilters(base, filters), [base, filters.q, filters.category, filters.gender, filters.price, filters.size, filters.color, filters.onlyNew, filters.onlyBest, filters.sort]); // eslint-disable-line react-hooks/exhaustive-deps

  function setParam(key: string, value: string | null) {
    const params = new URLSearchParams(sp.toString());
    if (!value || (key === "sort" && value === "featured")) params.delete(key);
    else params.set(key, value);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }
  const toggleParam = (key: string, value: string) => setParam(key, sp.get(key) === value ? null : value);

  const activeCount =
    [filters.q, !fixed.category && filters.category, filters.price, filters.size, filters.color].filter(Boolean).length +
    (!fixed.onlyNew && filters.onlyNew ? 1 : 0) + (filters.onlyBest ? 1 : 0);

  function clearAll() {
    router.replace(pathname, { scroll: false });
  }

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [drawer]);

  const heading = "mb-3 text-xs font-semibold uppercase tracking-[0.2em]";

  const panel = (
    <div className="space-y-8">
      {!fixed.category && (
        <fieldset>
          <legend className={heading}>Category</legend>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_LIST.map((c) => (
              <button key={c.slug} type="button" aria-pressed={filters.category === c.slug} onClick={() => toggleParam("category", c.slug)} className={chip(filters.category === c.slug)}>{c.name}</button>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className={heading}>Price</legend>
        <div className="flex flex-wrap gap-2">
          {PRICE_BUCKETS.map((b) => (
            <button key={b.id} type="button" aria-pressed={filters.price === b.id} onClick={() => toggleParam("price", b.id)} className={chip(filters.price === b.id)}>{b.label}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={heading}>Size</legend>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((s) => (
            <button key={s} type="button" aria-pressed={filters.size === s} onClick={() => toggleParam("size", s)} className={cn(chip(filters.size === s), "min-w-11")}>{s}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={heading}>Colour</legend>
        <div className="flex flex-wrap gap-2.5">
          {ALL_COLORS.map((c) => (
            <button key={c.name} type="button" title={c.name} aria-label={c.name} aria-pressed={filters.color === c.name} onClick={() => toggleParam("color", c.name)} className={cn("flex h-10 w-10 items-center justify-center rounded-full border", filters.color === c.name ? "border-midnight ring-1 ring-midnight ring-offset-2 ring-offset-ivory" : "border-midnight/20")}>
              <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: c.hex }} />
            </button>
          ))}
        </div>
        {filters.color && <p className="mt-2 text-xs text-muted">Selected: {filters.color}</p>}
      </fieldset>
      <fieldset>
        <legend className={heading}>Highlights</legend>
        <div className="flex flex-wrap gap-2">
          {!fixed.onlyNew && <button type="button" aria-pressed={filters.onlyNew} onClick={() => toggleParam("new", "1")} className={chip(filters.onlyNew)}>New Arrivals</button>}
          <button type="button" aria-pressed={filters.onlyBest} onClick={() => toggleParam("best", "1")} className={chip(filters.onlyBest)}>Best Sellers</button>
        </div>
      </fieldset>
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 border-b border-midnight/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="status" aria-live="polite" className="text-sm text-muted">
          <span className="font-semibold text-midnight">{results.length}</span> {results.length === 1 ? "product" : "products"}
          {filters.q && <> for “<span className="text-midnight">{filters.q}</span>”</>}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setDrawer(true)} className="flex min-h-11 flex-1 items-center justify-center gap-2 border border-midnight/25 px-4 text-sm lg:hidden" aria-haspopup="dialog">
            <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters{activeCount > 0 && ` (${activeCount})`}
          </button>
          <div className="flex flex-1 items-center gap-2 sm:flex-none">
            <label htmlFor="sort" className="hidden text-sm text-muted sm:block">Sort by</label>
            <select id="sort" value={filters.sort} onChange={(e) => setParam("sort", e.target.value)} className={`${inputClass} min-h-11 py-2 sm:w-52`}>
              {SORT_OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      {activeCount > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
          {filters.q && <button type="button" onClick={() => setParam("q", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">Search: {filters.q} <X className="h-3 w-3" aria-label="remove" /></button>}
          {!fixed.category && filters.category && <button type="button" onClick={() => setParam("category", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">{CATEGORY_LIST.find((c) => c.slug === filters.category)?.name} <X className="h-3 w-3" aria-label="remove" /></button>}
          {filters.price && <button type="button" onClick={() => setParam("price", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">{PRICE_BUCKETS.find((b) => b.id === filters.price)?.label} <X className="h-3 w-3" aria-label="remove" /></button>}
          {filters.size && <button type="button" onClick={() => setParam("size", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">Size {filters.size} <X className="h-3 w-3" aria-label="remove" /></button>}
          {filters.color && <button type="button" onClick={() => setParam("color", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">{filters.color} <X className="h-3 w-3" aria-label="remove" /></button>}
          {!fixed.onlyNew && filters.onlyNew && <button type="button" onClick={() => setParam("new", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">New Arrivals <X className="h-3 w-3" aria-label="remove" /></button>}
          {filters.onlyBest && <button type="button" onClick={() => setParam("best", null)} className="inline-flex min-h-9 items-center gap-1.5 bg-beige px-3 text-xs">Best Sellers <X className="h-3 w-3" aria-label="remove" /></button>}
          <button type="button" onClick={clearAll} className="min-h-9 px-2 text-xs underline underline-offset-4">Clear all</button>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">{panel}</div>
        </aside>
        <div className="min-w-0">
          {results.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <SearchX className="mb-5 h-12 w-12 text-champagne-dark" aria-hidden />
              <h2 className="text-3xl">No products found</h2>
              <p className="mt-3 max-w-sm text-muted">We couldn’t find anything matching your search or filters. Try a different keyword or clear your filters.</p>
              <button type="button" onClick={clearAll} className={`${btnPrimary} mt-7`}>Clear Search &amp; Filters</button>
            </div>
          ) : (
            <ProductGrid products={results} columns={3} />
          )}
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" className="absolute inset-0 bg-midnight/60" onClick={() => setDrawer(false)} aria-label="Close filters" tabIndex={-1} />
          <div className="absolute inset-y-0 right-0 flex w-[90%] max-w-sm animate-fade-in flex-col bg-ivory">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-midnight/10 px-4">
              <h2 className="text-2xl">Filters</h2>
              <button type="button" onClick={() => setDrawer(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Close filters"><X className="h-6 w-6" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{panel}</div>
            <div className="flex shrink-0 gap-3 border-t border-midnight/10 p-4">
              <button type="button" onClick={clearAll} className={`${btnOutline} flex-1 px-3`}>Clear</button>
              <button type="button" onClick={() => setDrawer(false)} className={`${btnPrimary} flex-1 px-3`}>Show {results.length}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
