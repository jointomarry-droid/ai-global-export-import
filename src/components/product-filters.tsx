"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface FiltersProps {
  categories: { slug: string; name: string }[];
  countries: { id: string; name: string; flag: string }[];
  current: {
    q: string;
    category: string;
    country: string;
    minPrice: string;
    maxPrice: string;
    minMoq: string;
    verified: string;
    inStock: string;
    featured: string;
  };
  verifiedCount: number;
}

export function ProductFilters({ categories, countries, current, verifiedCount }: FiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState(current.q);

  const buildUrl = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    params.delete("page");
    return `/products?${params.toString()}`;
  };

  const apply = (updates: Record<string, string>) => router.push(buildUrl(updates));

  const clearAll = () => router.push("/products");

  const hasFilters = Object.entries(current).some(([k, v]) => v && k !== "q");

  const filterPanel = (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <SlidersHorizontal className="h-4 w-4 text-brand-600 dark:text-brand-400" /> Filter Products
        </h3>
        {hasFilters && (
          <button onClick={clearAll} className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600">
            <X className="h-3 w-3" /> Clear
          </button>
        )}
      </div>

      {/* Search */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q });
        }}
        className="mb-5"
      >
        <label className="label">AI Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. organic cotton" className="input pl-9" />
        </div>
      </form>

      {/* Category */}
      <div className="mb-5">
        <label className="label">Category</label>
        <select value={current.category} onChange={(e) => apply({ category: e.target.value })} className="select">
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Country */}
      <div className="mb-5">
        <label className="label">Origin Country</label>
        <select value={current.country} onChange={(e) => apply({ country: e.target.value })} className="select">
          <option value="">All Countries</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div className="mb-5">
        <label className="label">Price Range (USD)</label>
        <div className="flex items-center gap-2">
          <input type="number" min="0" placeholder="Min" value={current.minPrice} onChange={(e) => apply({ minPrice: e.target.value })} className="input" />
          <span className="text-slate-400">–</span>
          <input type="number" min="0" placeholder="Max" value={current.maxPrice} onChange={(e) => apply({ maxPrice: e.target.value })} className="input" />
        </div>
      </div>

      {/* MOQ */}
      <div className="mb-5">
        <label className="label">Max MOQ</label>
        <input type="number" min="0" placeholder="e.g. 500" value={current.minMoq} onChange={(e) => apply({ minMoq: e.target.value })} className="input" />
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-700">
        <label className="flex cursor-pointer items-center justify-between text-sm text-slate-700 dark:text-slate-300">
          Verified suppliers only
          <input type="checkbox" checked={current.verified === "true"} onChange={(e) => apply({ verified: e.target.checked ? "true" : "" })} className="h-4 w-4 accent-brand-600" />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-sm text-slate-700 dark:text-slate-300">
          In stock only
          <input type="checkbox" checked={current.inStock === "true"} onChange={(e) => apply({ inStock: e.target.checked ? "true" : "" })} className="h-4 w-4 accent-brand-600" />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-sm text-slate-700 dark:text-slate-300">
          Featured products
          <input type="checkbox" checked={current.featured === "true"} onChange={(e) => apply({ featured: e.target.checked ? "true" : "" })} className="h-4 w-4 accent-brand-600" />
        </label>
      </div>

      <div className="mt-4 rounded-lg bg-trade-50 p-3 text-xs text-trade-700 dark:bg-trade-950 dark:text-trade-300">
        <strong>{verifiedCount.toLocaleString()}+</strong> verified suppliers across the platform
      </div>
    </div>
  );

  return (
    <>
      <button onClick={() => setMobileOpen(true)} className="btn-outline mb-4 w-full lg:hidden">
        <SlidersHorizontal className="h-4 w-4" /> Filters {hasFilters && "(active)"}
      </button>
      <div className="hidden lg:block">{filterPanel}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="w-80 max-w-[85vw] overflow-y-auto bg-white p-5 dark:bg-slate-950">
            <button onClick={() => setMobileOpen(false)} className="btn-ghost mb-4 !p-2" aria-label="Close filters">
              <X className="h-5 w-5" />
            </button>
            {filterPanel}
          </div>
        </div>
      )}
    </>
  );
}
