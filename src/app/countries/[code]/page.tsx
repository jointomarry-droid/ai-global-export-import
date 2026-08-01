export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Users, Banknote, Factory, Package, ShieldCheck, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJsonArray, SupplierDetail } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";
import { SupplierCard } from "@/components/cards";

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { code } = await params;
  const country = await prisma.country.findUnique({ where: { code: code.toUpperCase() } });
  if (!country) return {};
  return buildMetadata({
    title: `${country.name} — Trade Profile`,
    description: `${country.name} trade profile: ${country.description} Population ${country.population}, currency ${country.currency}. Find suppliers and products from ${country.name} on AIGlobal.`,
    path: `/countries/${code.toLowerCase()}`,
    keywords: [country.name, "trade", "sourcing"],
  });
}

export default async function CountryPage({ params }: PageProps) {
  const { code } = await params;
  const country = await prisma.country.findUnique({
    where: { code: code.toUpperCase() },
    include: { suppliers: true, products: { include: { category: true, supplier: true, country: true } } },
  });
  if (!country) notFound();

  const suppliersDetail: SupplierDetail[] = country.suppliers.map((s) => ({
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
    country: { name: country.name, code: country.code, flag: country.flag },
  }));

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Countries", href: "/countries" }, { label: country.name }]} />

      <div className="card mb-8 overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-brand-700 via-brand-600 to-trade-600" />
        <div className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="-mt-12 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-white text-5xl shadow-xl dark:border-slate-900 dark:bg-slate-800">
              {country.flag}
            </span>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{country.name}</h1>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{country.region}</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="card p-4 text-center">
              <Users className="mx-auto mb-1.5 h-5 w-5 text-brand-600 dark:text-brand-400" />
              <p className="font-bold text-slate-900 dark:text-white">{country.population}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Population</p>
            </div>
            <div className="card p-4 text-center">
              <Banknote className="mx-auto mb-1.5 h-5 w-5 text-brand-600 dark:text-brand-400" />
              <p className="font-bold text-slate-900 dark:text-white">{country.currency}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Currency</p>
            </div>
            <div className="card p-4 text-center">
              <Factory className="mx-auto mb-1.5 h-5 w-5 text-brand-600 dark:text-brand-400" />
              <p className="font-bold text-slate-900 dark:text-white">{country.suppliers.length}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Suppliers</p>
            </div>
            <div className="card p-4 text-center">
              <Package className="mx-auto mb-1.5 h-5 w-5 text-brand-600 dark:text-brand-400" />
              <p className="font-bold text-slate-900 dark:text-white">{country.products.length}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Products</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{country.description}</p>
        </div>
      </div>

      {country.suppliers.length > 0 && (
        <div className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
            Suppliers from {country.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {suppliersDetail.slice(0, 4).map((s) => (
              <SupplierCard key={s.id} supplier={s} />
            ))}
          </div>
        </div>
      )}

      {country.products.length > 0 && (
        <div>
          <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
            Products from {country.name}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {country.products.slice(0, 6).map((p) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="card-hover group p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="badge">{p.category.name}</span>
                  {p.supplier.verified && (
                    <span className="inline-flex items-center gap-0.5 text-xs text-trade-600 dark:text-trade-400">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  )}
                </div>
                <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm font-bold text-brand-600 dark:text-brand-400">
                  ${p.priceMin.toLocaleString()} – ${p.priceMax.toLocaleString()}
                </p>
              </Link>
            ))}
          </div>
          <Link href={`/products?country=${country.id}`} className="btn-outline mt-6">
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
