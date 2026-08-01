"use client";

import Link from "next/link";
import { X, Star, BadgeCheck, MapPin } from "lucide-react";
import { useCompare } from "@/hooks/use-compare";
import { useCurrency } from "@/hooks/use-currency";
import { formatMoney, convertCurrency } from "@/lib/currency";
import { EmptyState } from "@/components/ui";

interface CompareItem {
  id: string;
  title: string;
  slug: string;
  priceMin: number;
  priceMax: number;
  currency: string;
  unit: string;
  moq: number;
  rating: number;
  inStock: boolean;
  verified: boolean;
  supplier: string;
  country: string;
  flag: string;
  category: string;
}

export function CompareClient({ products }: { products: CompareItem[] }) {
  const { compareList, removeCompare, clearCompare } = useCompare();
  const { currency } = useCurrency();

  const selected = products.filter((p) => compareList.includes(p.id));

  const rows: { label: string; render: (p: CompareItem) => React.ReactNode }[] = [
    { label: "Price (FOB)", render: (p) => <span className="font-extrabold text-brand-600 dark:text-brand-400">{formatMoney(convertCurrency(p.priceMin, p.currency, currency), currency)} – {formatMoney(convertCurrency(p.priceMax, p.currency, currency), currency)}</span> },
    { label: "Unit", render: (p) => p.unit },
    { label: "MOQ", render: (p) => p.moq.toLocaleString() },
    { label: "Rating", render: (p) => <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-accent-500 text-accent-500" />{p.rating.toFixed(1)}</span> },
    { label: "Supplier", render: (p) => <span className="inline-flex items-center gap-1">{p.verified && <BadgeCheck className="h-4 w-4 text-trade-500" />}{p.supplier}</span> },
    { label: "Origin", render: (p) => <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{p.flag} {p.country}</span> },
    { label: "Category", render: (p) => p.category },
    { label: "Availability", render: (p) => <span className={p.inStock ? "text-trade-600 dark:text-trade-400" : "text-red-500"}>{p.inStock ? "In stock" : "Out of stock"}</span> },
  ];

  return (
    <div>
      {selected.length === 0 ? (
        <EmptyState
          title="Nothing to compare yet"
          description="Browse products and click the compare (scale) button to add items here. Add up to 4 products for side-by-side analysis."
          action={<Link href="/products" className="btn-primary">Browse Products</Link>}
        />
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Comparing <strong className="text-slate-900 dark:text-white">{selected.length}</strong> products
            </p>
            <button onClick={clearCompare} className="btn-ghost !text-xs">Clear all</button>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[720px] border-collapse bg-white text-sm dark:bg-slate-900">
              <thead>
                <tr>
                  <th className="w-32 border-b border-slate-200 p-3 text-left text-xs font-bold uppercase tracking-wider text-slate-400 dark:border-slate-800">
                    Feature
                  </th>
                  {selected.map((p) => (
                    <th key={p.id} className="border-b border-slate-200 p-3 text-left align-top dark:border-slate-800">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link href={`/products/${p.slug}`} className="font-semibold leading-snug text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-400">
                            {p.title}
                          </Link>
                          <Link href={`/products/${p.slug}`} className="btn-outline mt-2 !px-3 !py-1.5 text-xs">View</Link>
                        </div>
                        <button onClick={() => removeCompare(p.id)} className="btn-ghost !p-1.5" aria-label="Remove">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? "bg-slate-50 dark:bg-slate-800/40" : ""}>
                    <td className="border-t border-slate-200 p-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:border-slate-800">
                      {row.label}
                    </td>
                    {selected.map((p) => (
                      <td key={p.id} className="border-t border-slate-200 p-3 text-slate-700 dark:border-slate-800 dark:text-slate-200">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
