"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Sparkles, Bot, BadgeCheck, ArrowRight, X, TrendingUp } from "lucide-react";
import { aiSuggestions } from "@/lib/search";
import { formatMoney } from "@/lib/currency";

interface SearchResult {
  id: string;
  title: string;
  slug: string;
  priceMin: number;
  priceMax: number;
  currency: string;
  unit: string;
  moq: number;
  rating: number;
  verified: boolean;
  supplier: string;
  supplierSlug: string;
  country: string;
  flag: string;
  category: string;
  tags: string[];
}

interface ApiResponse {
  query: string;
  total: number;
  summary: string;
  results: SearchResult[];
  suggestions: string[];
  parsed?: { terms?: string[]; minPrice?: number; maxPrice?: number };
}

const EXAMPLES = [
  "verified solar panel suppliers under $120",
  "organic cotton t-shirts low MOQ",
  "basmati rice from India under $1200",
  "CNC machines from Germany",
  "K-beauty skincare sets wholesale",
];

export default function AiSearchPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  const runSearch = async (q?: string) => {
    const term = (q ?? query).trim();
    if (!term || loading) return;
    setLoading(true);
    setError("");
    setResponse(null);
    setSuggestions(aiSuggestions(term));
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`);
      const data: ApiResponse = await res.json();
      setResponse(data);
    } catch {
      setError("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const runSuggest = async (q: string) => {
    setQuery(q);
    await runSearch(q);
  };

  return (
    <div className="container-x py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-trade-500 text-white">
            <Bot className="h-7 w-7" />
          </span>
          <h1 className="section-title">AI Search Assistant</h1>
          <p className="section-subtitle">
            Describe what you need in plain English. Our AI understands intent, applies trade filters, and ranks the strongest matches.
          </p>
        </div>

        {/* Search box */}
        <div className="card p-2 shadow-lg shadow-brand-500/10">
          <div className="flex items-center gap-2">
            <Search className="ml-3 h-5 w-5 shrink-0 text-brand-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runSearch()}
              placeholder='Try: "verified solar panel suppliers under $120"'
              className="w-full bg-transparent py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
            />
            {query && (
              <button onClick={() => { setQuery(""); setResponse(null); setSuggestions([]); }} className="btn-ghost !p-2" aria-label="Clear">
                <X className="h-4 w-4" />
              </button>
            )}
            <button onClick={() => runSearch()} disabled={loading} className="btn-primary shrink-0">
              <Sparkles className="h-4 w-4" />
              {loading ? "Thinking…" : "AI Search"}
            </button>
          </div>
        </div>

        {/* Example chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Try:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => runSuggest(ex)}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
            >
              {ex}
            </button>
          ))}
        </div>

        {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">{error}</p>}

        {loading && (
          <div className="card mt-6 p-6">
            <div className="flex items-center gap-3">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Analyzing 2.1M+ products, applying filters and ranking matches…</p>
            </div>
          </div>
        )}

        {/* AI summary */}
        {response && (
          <div className="mt-6 rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-trade-50 p-5 dark:border-brand-800 dark:from-slate-900 dark:to-slate-900">
            <div className="mb-2 flex items-center gap-2">
              <Bot className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">AI Analysis</span>
              <span className="badge-success ml-auto">{response.total} matches</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{response.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <TrendingUp className="h-3.5 w-3.5 text-trade-500" />
              Detected intent:
              {response.parsed?.terms && response.parsed.terms.length > 0 && (
                <span className="font-semibold">keywords ({response.parsed.terms.join(", ")})</span>
              )}
              {response.parsed?.maxPrice && <span className="font-semibold">max price ${response.parsed.maxPrice}</span>}
              {response.parsed?.minPrice && <span className="font-semibold">min price ${response.parsed.minPrice}</span>}
            </div>
          </div>
        )}

        {/* Results */}
        {response && response.results.length > 0 && (
          <div className="mt-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Top Matches</h2>
            {response.results.map((r) => (
              <div key={r.id} className="card-hover flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-trade-500 text-sm font-black text-white">
                  {r.flag || r.title.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/products/${r.slug}`} className="font-semibold text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-400">
                    {r.title}
                  </Link>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="badge-slate">{r.category}</span>
                    {r.verified && (
                      <span className="inline-flex items-center gap-0.5 text-trade-600 dark:text-trade-400">
                        <BadgeCheck className="h-3.5 w-3.5" /> Verified supplier
                      </span>
                    )}
                    <span>{r.country}</span>
                    <span>MOQ {r.moq.toLocaleString()} {r.unit}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-extrabold text-brand-600 dark:text-brand-400">
                    {formatMoney(r.priceMin, r.currency)} – {formatMoney(r.priceMax, r.currency)}
                  </p>
                  <Link href={`/products/${r.slug}`} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400">
                    View <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
            <div className="pt-2 text-center">
              <Link href={`/products?q=${encodeURIComponent(response.query)}`} className="btn-outline">
                View all {response.total} results <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {response && response.results.length === 0 && (
          <div className="card mt-6 p-8 text-center">
            <p className="font-semibold text-slate-900 dark:text-white">No strong matches found</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try removing price limits or using broader keywords.</p>
          </div>
        )}

        {/* Suggestions */}
        {!response && suggestions.length > 0 && (
          <div className="card mt-6 p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Suggested refinements</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s} onClick={() => runSuggest(s)} className="badge-primary !px-3 !py-1.5 text-xs hover:!bg-brand-100 dark:hover:!bg-brand-900">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
