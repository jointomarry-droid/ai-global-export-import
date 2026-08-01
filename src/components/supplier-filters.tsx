"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export function SupplierFilters({
  countries,
  current,
}: {
  countries: { id: string; name: string; flag: string }[];
  current: { type: string; country: string; verified: string; q: string };
}) {
  const router = useRouter();
  const [q, setQ] = useState(current.q);

  const apply = (updates: Record<string, string>) => {
    const params = new URLSearchParams();
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    router.push(`/suppliers?${params.toString()}`);
  };

  return (
    <div className="card flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          apply({ ...current, q, country: current.country, type: current.type, verified: current.verified });
        }}
        className="flex-1"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search suppliers, specialties, products…" className="input pl-9" />
        </div>
      </form>
      <div className="flex flex-wrap gap-2">
        <select
          value={current.country}
          onChange={(e) => apply({ ...current, country: e.target.value, q })}
          className="select !w-auto"
        >
          <option value="">All Countries</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
          ))}
        </select>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={current.verified === "true"}
            onChange={(e) => apply({ ...current, verified: e.target.checked ? "true" : "", q })}
            className="h-4 w-4 accent-brand-600"
          />
          Verified only
        </label>
      </div>
    </div>
  );
}
