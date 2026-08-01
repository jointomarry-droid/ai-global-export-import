export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, MapPin, Star, BadgeCheck, Globe, Clock, Factory, Users, Boxes } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJsonArray, ProductDetail } from "@/lib/data";
import { buildMetadata, breadcrumbSchema, renderJsonLd } from "@/lib/seo";
import { ProductCard } from "@/components/cards";
import { Breadcrumbs, Badge } from "@/components/ui";
import { SupplierContact } from "@/components/supplier-contact";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const supplier = await prisma.supplier.findUnique({ where: { slug }, include: { country: true } });
  if (!supplier) return {};
  return buildMetadata({
    title: supplier.name,
    description: `${supplier.description.slice(0, 155)} Learn about this ${supplier.type}, their certifications, main products and how to contact them.`,
    path: `/suppliers/${supplier.slug}`,
    keywords: [supplier.type, supplier.country.name, ...parseJsonArray<string>(supplier.specialties)],
  });
}

export default async function SupplierPage({ params }: PageProps) {
  const { slug } = await params;
  const supplier = await prisma.supplier.findUnique({
    where: { slug },
    include: { country: true, products: { include: { category: true, country: true } } },
  });
  if (!supplier) notFound();

  const specialties = parseJsonArray<string>(supplier.specialties);
  const certifications = parseJsonArray<string>(supplier.certifications);
  const mainProducts = parseJsonArray<string>(supplier.mainProducts);

  const productsDetail: ProductDetail[] = supplier.products.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    description: p.description,
    categoryId: p.categoryId,
    countryId: p.countryId,
    priceMin: p.priceMin,
    priceMax: p.priceMax,
    currency: p.currency,
    unit: p.unit,
    moq: p.moq,
    stock: p.stock,
    rating: p.rating,
    featured: p.featured,
    inStock: p.inStock,
    createdAt: p.createdAt,
    tags: parseJsonArray<string>(p.tags),
    certifications: parseJsonArray<string>(p.certifications),
    keywords: p.keywords,
    category: p.category ? { name: p.category.name, slug: p.category.slug } : null,
    supplier: { name: supplier.name, slug: supplier.slug, verified: supplier.verified, rating: supplier.rating, type: supplier.type, location: supplier.location },
    country: p.country ? { name: p.country.name, code: p.country.code, flag: p.country.flag } : null,
  }));

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Suppliers", url: "/suppliers" },
        { name: supplier.name, url: `/suppliers/${supplier.slug}` },
      ])) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Suppliers", href: "/suppliers" }, { label: supplier.name }]} />

      {/* Header */}
      <div className="card relative overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-brand-700 via-brand-600 to-trade-600" />
        <div className="px-6 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="-mt-10 flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-slate-700 to-slate-900 text-xl font-black text-white shadow-xl dark:border-slate-900">
              {supplier.logo ?? supplier.name.slice(0, 3).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{supplier.name}</h1>
                {supplier.verified && (
                  <Badge variant="success"><ShieldCheck className="h-3.5 w-3.5" /> Verified Supplier</Badge>
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="badge-slate">{supplier.type}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {supplier.location} {supplier.country.flag}</span>
                {supplier.established && <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Est. {supplier.established}</span>}
                {supplier.employees && <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {supplier.employees}</span>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="text-center">
                <p className="flex items-center justify-center gap-1 text-2xl font-extrabold text-accent-600 dark:text-accent-400">
                  <Star className="h-5 w-5 fill-current" /> {supplier.rating.toFixed(1)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{supplier.reviewCount.toLocaleString()} reviews</p>
              </div>
              {supplier.responseTime && (
                <div className="text-center">
                  <p className="text-sm font-bold text-trade-600 dark:text-trade-400">{supplier.responseTime}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">response time</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          {/* About */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Factory className="h-5 w-5 text-brand-600 dark:text-brand-400" /> About the Company
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{supplier.description}</p>
          </section>

          {/* Stats */}
          <section>
            <h2 className="mb-4 font-bold text-slate-900 dark:text-white">Company Snapshot</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Factory, label: "Established", value: supplier.established ? String(supplier.established) : "—" },
                { icon: Users, label: "Employees", value: supplier.employees ?? "—" },
                { icon: Boxes, label: "Products", value: String(supplier.products.length) },
                { icon: Globe, label: "Country", value: supplier.country.name },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="card p-4 text-center">
                  <Icon className="mx-auto mb-2 h-5 w-5 text-brand-600 dark:text-brand-400" />
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{value}</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Specialties & Products */}
          <section className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-bold text-slate-900 dark:text-white">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {specialties.map((s) => (
                  <span key={s} className="badge-primary !px-3 !py-1.5">{s}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 font-bold text-slate-900 dark:text-white">Main Products</h3>
              <div className="flex flex-wrap gap-2">
                {mainProducts.map((m) => (
                  <span key={m} className="badge-slate !px-3 !py-1.5">{m}</span>
                ))}
              </div>
            </div>
          </section>

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                <BadgeCheck className="h-5 w-5 text-trade-600 dark:text-trade-400" /> Certifications &amp; Audits
              </h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <span key={c} className="badge-success !px-3 !py-1.5">{c}</span>
                ))}
              </div>
            </section>
          )}

          {/* Products */}
          {productsDetail.length > 0 && (
            <section>
              <h2 className="mb-4 font-bold text-slate-900 dark:text-white">Products from this Supplier</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {productsDetail.map((p) => (
                  <ProductCard key={p.id} product={p} compact />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
          <SupplierContact supplier={supplier} />
          <div className="card p-5">
            <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">Trade Requirements</h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex justify-between"><span className="text-slate-400">Minimum Order</span><strong>{supplier.minOrder ?? "Negotiable"}</strong></li>
              <li className="flex justify-between"><span className="text-slate-400">Response Time</span><strong>{supplier.responseTime ?? "—"}</strong></li>
              <li className="flex justify-between"><span className="text-slate-400">Location</span><strong>{supplier.location ?? supplier.country.name}</strong></li>
            </ul>
          </div>
          <div className="card bg-gradient-to-br from-brand-50 to-trade-50 p-5 dark:from-slate-900 dark:to-slate-900">
            <p className="text-sm font-bold text-slate-900 dark:text-white">Prefer to negotiate?</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Post a buying request and let suppliers compete for your business with quotes.
            </p>
            <Link href="/rfq/new" className="btn-primary mt-4 w-full !py-2 text-xs">Post a Buying Request</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
