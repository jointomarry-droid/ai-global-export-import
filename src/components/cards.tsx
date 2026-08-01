"use client";

import Link from "next/link";
import { BadgeCheck, MapPin, ShieldCheck, Scale, Star } from "lucide-react";
import { ProductDetail, SupplierDetail } from "@/lib/data";
import { formatMoney, convertCurrency } from "@/lib/currency";
import { useCurrency } from "@/hooks/use-currency";
import { cn } from "@/lib/utils";
import { useCompare } from "@/hooks/use-compare";

const GRADIENTS = [
  "from-brand-500 to-trade-500",
  "from-accent-500 to-rose-500",
  "from-sky-500 to-brand-500",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-fuchsia-500",
  "from-orange-500 to-red-500",
];

function gradientFor(id: string) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return GRADIENTS[hash % GRADIENTS.length];
}

export function ProductCard({ product, compact }: { product: ProductDetail; compact?: boolean }) {
  const { currency } = useCurrency();
  const { isInCompare, toggleCompare } = useCompare();
  const priceMin = convertCurrency(product.priceMin, product.currency, currency);
  const priceMax = convertCurrency(product.priceMax, product.currency, currency);
  const firstTag = product.tags[0];
  const comparing = isInCompare(product.id);

  return (
    <div className={cn("card-hover group flex flex-col overflow-hidden")}>
      <Link href={`/products/${product.slug}`} className="block">
        <div className={cn("relative flex h-44 items-center justify-center bg-gradient-to-br p-6 text-white", gradientFor(product.id))}>
          <span className="text-5xl font-black tracking-tight opacity-90 drop-shadow-sm">
            {product.title.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
          </span>
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold backdrop-blur-sm">
            {product.country?.flag ?? ""}
          </span>
          {product.featured && (
            <span className="badge-accent absolute left-3 top-3">
              <Star className="h-3 w-3 fill-current" /> Featured
            </span>
          )}
          {firstTag && (
            <span className="absolute bottom-3 left-3 rounded-full bg-black/25 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm">
              {firstTag}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <MapPin className="h-3 w-3" />
          <span>{product.country?.name ?? "Global"}</span>
          {product.supplier?.verified && (
            <span className="ml-auto inline-flex items-center gap-0.5 text-trade-600 dark:text-trade-400">
              <BadgeCheck className="h-3.5 w-3.5" /> Verified
            </span>
          )}
        </div>
        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 font-semibold leading-snug text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
            {product.title}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
          {product.category?.name} · MOQ {product.moq.toLocaleString()} {product.unit}
        </p>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">FOB Price</p>
            <p className="text-base font-bold text-brand-600 dark:text-brand-400">
              {formatMoney(priceMin, currency)} – {formatMoney(priceMax, currency)}
            </p>
          </div>
          <div className="flex items-center gap-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Star className="h-3.5 w-3.5 fill-accent-500 text-accent-500" />
            {product.rating}
          </div>
        </div>

        {!compact && (
          <div className="mt-4 flex gap-2">
            <Link href={`/products/${product.slug}`} className="btn-primary flex-1 !py-2 text-xs">
              View Details
            </Link>
            <button
              onClick={() => toggleCompare(product.id)}
              title={comparing ? "Remove from compare" : "Add to compare"}
              className={cn(
                "btn !rounded-lg !px-2.5 !py-2",
                comparing
                  ? "bg-brand-600 text-white"
                  : "btn-outline !border !py-2 text-xs",
              )}
            >
              <Scale className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SupplierCard({ supplier }: { supplier: SupplierDetail }) {
  const { currency } = useCurrency();
  void currency;
  return (
    <div className="card-hover group flex flex-col p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-sm font-black text-white dark:from-slate-600 dark:to-slate-800">
          {supplier.logo ?? supplier.name.slice(0, 3).toUpperCase()}
        </div>
        <div className="min-w-0">
          <Link href={`/suppliers/${supplier.slug}`}>
            <h3 className="truncate font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
              {supplier.name}
            </h3>
          </Link>
          <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <MapPin className="h-3 w-3" /> {supplier.location ?? supplier.country?.name}
            <span className="ml-1">{supplier.country?.flag}</span>
          </div>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className="badge-slate">{supplier.type}</span>
        {supplier.verified ? (
          <span className="badge-success">
            <ShieldCheck className="h-3 w-3" /> Verified
          </span>
        ) : (
          <span className="badge-slate">Unverified</span>
        )}
        {supplier.established && <span className="badge-slate">Since {supplier.established}</span>}
      </div>

      <p className="mb-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{supplier.description}</p>

      <div className="mb-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-0.5 font-semibold text-accent-600 dark:text-accent-400">
          <Star className="h-3.5 w-3.5 fill-current" /> {supplier.rating.toFixed(1)}
        </span>
        <span>·</span>
        <span>{supplier.reviewCount.toLocaleString()} reviews</span>
        {supplier.responseTime && (
          <>
            <span>·</span>
            <span className="text-trade-600 dark:text-trade-400">Responds {supplier.responseTime}</span>
          </>
        )}
      </div>

      <div className="mt-auto">
        <Link href={`/suppliers/${supplier.slug}`} className="btn-outline w-full !py-2 text-xs">
          View Company Profile
        </Link>
      </div>
    </div>
  );
}
