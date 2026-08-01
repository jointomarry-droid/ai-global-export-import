"use client";

import Link from "next/link";
import { Scale, X } from "lucide-react";
import { useCompare } from "@/hooks/use-compare";

export function CompareBar() {
  const { compareList, clearCompare } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2">
      <div className="card flex items-center justify-between gap-3 border-brand-300 px-4 py-3 shadow-2xl dark:border-brand-700">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {compareList.length} item{compareList.length > 1 ? "s" : ""} in compare
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/compare" className="btn-primary !py-1.5 text-xs">
            Compare Now
          </Link>
          <button onClick={clearCompare} className="btn-ghost !p-2 text-xs" aria-label="Clear compare list">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
