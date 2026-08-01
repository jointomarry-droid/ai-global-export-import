"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export function RfqSearch({
  categories,
  current,
}: {
  categories: { slug: string; name: string }[];
  current: { q: string; category: string };
}) {
  const router = useRouter();
  const [q, setQ] = useState(current.q);

  const apply = (updates: Record<string, string>) => {
    const params = new URLSearchParams();
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    router.push(`/rfq?${params.toString()}`);
  };

  return (
    <div className="card flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q, category: current.category });
        }}
        className="flex-1"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search RFQs, products, companies…" className="input pl-9" />
        </div>
      </form>
      <select value={current.category} onChange={(e) => apply({ q, category: e.target.value })} className="select md:w-64">
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>{c.name}</option>
        ))}
      </select>
    </div>
  );
}
