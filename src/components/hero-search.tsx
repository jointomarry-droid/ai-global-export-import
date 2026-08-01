"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Sparkles } from "lucide-react";

const POPULAR = [
  "solar panels",
  "organic cotton",
  "basmati rice",
  "CNC machines",
  "K-beauty",
  "LED lighting",
];

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const submit = (e: React.FormEvent, q?: string) => {
    e.preventDefault();
    const term = (q ?? query).trim();
    if (term) router.push(`/products?q=${encodeURIComponent(term)}`);
  };

  return (
    <div className="card !rounded-2xl p-2 shadow-lg shadow-brand-500/10">
      <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: verified solar panel suppliers under $120"
            className="w-full rounded-xl border-0 bg-transparent py-3 pl-11 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
        </div>
        <button type="submit" className="btn-primary !rounded-xl !px-6 !py-3">
          <Sparkles className="h-4 w-4" /> AI Search
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-2 px-3 pb-2 pt-1">
        <span className="text-xs text-slate-400">Popular:</span>
        {POPULAR.map((term) => (
          <button
            key={term}
            onClick={(e) => submit(e, term)}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
