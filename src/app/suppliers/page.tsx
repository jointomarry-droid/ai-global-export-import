export const dynamic = "force-dynamic";

import Link from "next/link";
import { Building2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJsonArray, SupplierDetail } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { SupplierCard } from "@/components/cards";
import { Breadcrumbs, EmptyState } from "@/components/ui";
import { SupplierFilters } from "@/components/supplier-filters";

export const metadata = buildMetadata({
  title: "Verified Suppliers Directory",
  description:
    "Find and contact verified exporters, manufacturers, distributors and trading companies worldwide. Filter by country, type and verification status.",
  path: "/suppliers",
  keywords: ["suppliers", "manufacturers", "exporters", "verified companies", "B2B"],
});

interface PageProps {
  searchParams: Promise<{ type?: string; country?: string; verified?: string; q?: string }>;
}

const SUPPLIER_TYPES = [
  { value: "manufacturer", label: "Manufacturers", desc: "Direct factory owners" },
  { value: "supplier", label: "Suppliers", desc: "Product specialists" },
  { value: "distributor", label: "Distributors", desc: "Regional stockists" },
  { value: "wholesaler", label: "Wholesalers", desc: "Bulk resellers" },
  { value: "trading company", label: "Trading Companies", desc: "Procurement experts" },
];

export default async function SuppliersPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const type = params.type ?? "";
  const countryId = params.country ?? "";
  const verifiedOnly = params.verified === "true";
  const q = (params.q ?? "").trim().toLowerCase();

  const [suppliers, countries] = await Promise.all([
    prisma.supplier.findMany({
      include: { country: true, _count: { select: { products: true } } },
      orderBy: [{ verified: "desc" }, { rating: "desc" }],
    }),
    prisma.country.findMany({ orderBy: { name: "asc" } }),
  ]);

  const filtered = suppliers.filter((s) => {
    if (type && s.type !== type) return false;
    if (countryId && s.countryId !== countryId) return false;
    if (verifiedOnly && !s.verified) return false;
    if (q && !`${s.name} ${s.description} ${s.specialties}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const detail: SupplierDetail[] = filtered.map((s) => ({
    id: s.id,
    name: s.name,
    slug: s.slug,
    type: s.type,
    verified: s.verified,
    rating: s.rating,
    reviewCount: s.reviewCount,
    established: s.established,
    employees: s.employees,
    logo: s.logo,
    location: s.location,
    description: s.description,
    minOrder: s.minOrder,
    responseTime: s.responseTime,
    specialties: parseJsonArray<string>(s.specialties),
    certifications: parseJsonArray<string>(s.certifications),
    mainProducts: parseJsonArray<string>(s.mainProducts),
    country: s.country ? { name: s.country.name, code: s.country.code, flag: s.country.flag } : null,
  }));

  const verifiedCount = suppliers.filter((s) => s.verified).length;

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Suppliers" }]} />

      <div className="mb-8">
        <h1 className="section-title">Verified Suppliers &amp; Manufacturers</h1>
        <p className="section-subtitle">
          Browse {verifiedCount.toLocaleString()}+ verified companies across {suppliers.length} profiles. Every verified supplier passed our 12-point audit.
        </p>
      </div>

      {/* Type tabs */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SUPPLIER_TYPES.map((t) => {
          const active = type === t.value;
          const count = suppliers.filter((s) => s.type === t.value).length;
          return (
            <Link
              key={t.value}
              href={`/suppliers?${new URLSearchParams(type === t.value ? {} : { type: t.value })}`}
              className={`card-hover p-4 ${active ? "border-brand-400 ring-2 ring-brand-500/20 dark:border-brand-600" : ""}`}
            >
              <div className="flex items-center justify-between">
                <Building2 className={`h-5 w-5 ${active ? "text-brand-600 dark:text-brand-400" : "text-slate-400"}`} />
                <span className="text-xs font-semibold text-slate-400">{count}</span>
              </div>
              <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{t.label}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.desc}</p>
            </Link>
          );
        })}
      </div>

      <div className="mb-6">
        <SupplierFilters
          countries={countries.map((c) => ({ id: c.id, name: c.name, flag: c.flag ?? "" }))}
          current={{ type, country: countryId, verified: params.verified ?? "", q: params.q ?? "" }}
        />
      </div>

      {detail.length === 0 ? (
        <EmptyState
          title="No suppliers found"
          description="Try removing filters or searching with different keywords."
          action={<Link href="/suppliers" className="btn-primary">Clear Filters</Link>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {detail.map((s) => (
            <SupplierCard key={s.id} supplier={s} />
          ))}
        </div>
      )}
    </div>
  );
}
