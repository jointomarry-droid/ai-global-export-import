"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownUp } from "lucide-react";

const SORTS = [
  { value: "relevance", label: "Most Relevant" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
];

export function SearchControls({ total, sort }: { total: number; sort: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const changeSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Showing <strong className="text-slate-900 dark:text-white">{Math.min(total, 12)}</strong> of {total.toLocaleString()} products
      </p>
      <label className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <ArrowDownUp className="h-4 w-4" />
        <select value={sort} onChange={(e) => changeSort(e.target.value)} className="select !w-auto !py-1.5 text-xs">
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
