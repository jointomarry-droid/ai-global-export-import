export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, MapPin, BadgeCheck, Star, Package, Truck, FileText, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJsonArray, ProductDetail } from "@/lib/data";
import { buildMetadata, productSchema, breadcrumbSchema, renderJsonLd } from "@/lib/seo";
import { formatMoney, convertCurrency } from "@/lib/currency";
import { ProductCard } from "@/components/cards";
import { Breadcrumbs, Badge, Section } from "@/components/ui";
import { InquiryForm } from "@/components/inquiry-form";
import { ProductActions } from "@/components/product-actions";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true, supplier: true, country: true },
  });
  if (!product) return {};
  return buildMetadata({
    title: product.title,
    description: `${product.title} from ${product.supplier.name}. FOB ${formatMoney(product.priceMin)} – ${formatMoney(product.priceMax)}, MOQ ${product.moq}. ${product.category.name}, origin ${product.country.name}. Contact verified suppliers on AIGlobal.`,
    path: `/products/${product.slug}`,
    keywords: [product.category.name, product.country.name, ...parseJsonArray<string>(product.tags)],
    type: "product",
  });
}

const GRADIENTS = [
  "from-brand-500 to-trade-500",
  "from-accent-500 to-rose-500",
  "from-sky-500 to-brand-500",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-fuchsia-500",
];

function gradientFor(id: string) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return GRADIENTS[hash % GRADIENTS.length];
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true, supplier: true, country: true },
  });
  if (!product) notFound();

  const [related, supplierProducts] = await Promise.all([
    prisma.product.findMany({
      where: { categoryId: product.categoryId, id: { not: product.id } },
      take: 4,
      include: { category: true, supplier: true, country: true },
    }),
    prisma.product.findMany({
      where: { supplierId: product.supplierId, id: { not: product.id } },
      take: 4,
      include: { category: true, supplier: true, country: true },
    }),
  ]);

  const toDetail = (p: (typeof related)[number]): ProductDetail => ({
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
    supplier: p.supplier ? { name: p.supplier.name, slug: p.supplier.slug, verified: p.supplier.verified, rating: p.supplier.rating, type: p.supplier.type, location: p.supplier.location } : null,
    country: p.country ? { name: p.country.name, code: p.country.code, flag: p.country.flag } : null,
  });

  const tags = parseJsonArray<string>(product.tags);
  const certifications = parseJsonArray<string>(product.certifications);

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd([
        productSchema({
          title: product.title,
          description: product.description,
          slug: product.slug,
          priceMin: product.priceMin,
          priceMax: product.priceMax,
          currency: product.currency,
          rating: product.rating,
        }),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: product.title, url: `/products/${product.slug}` },
        ]),
      ]) }} />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.category.name, href: `/products?category=${product.category.slug}` },
          { label: product.title },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image area */}
        <div className="space-y-4">
          <div className={`card relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br ${gradientFor(product.id)}`}>
            <span className="text-8xl font-black text-white/90 drop-shadow-lg">
              {product.title.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
            </span>
            <div className="absolute right-4 top-4 flex gap-2">
              {product.inStock ? <Badge variant="success">In Stock</Badge> : <Badge variant="danger">Out of Stock</Badge>}
              {product.featured && <Badge variant="accent">Featured</Badge>}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className={`card flex h-24 items-center justify-center bg-gradient-to-br ${gradientFor(product.id)}`}>
              <span className="text-2xl font-black text-white/80">{product.country?.flag}</span>
            </div>
            <div className="card flex flex-col items-center justify-center text-center text-xs text-slate-500 dark:text-slate-400">
              <Package className="mb-1 h-5 w-5 text-brand-600 dark:text-brand-400" />
              MOQ {product.moq.toLocaleString()}
            </div>
            <div className="card flex flex-col items-center justify-center text-center text-xs text-slate-500 dark:text-slate-400">
              <Truck className="mb-1 h-5 w-5 text-brand-600 dark:text-brand-400" />
              {product.stock?.toLocaleString() ?? "N/A"} in stock
            </div>
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge>{product.category.name}</Badge>
            <span className="badge-slate">
              <MapPin className="h-3 w-3" /> {product.country.name} {product.country.flag}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{product.title}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-accent-600 dark:text-accent-400">
              <Star className="h-4 w-4 fill-current" /> {product.rating.toFixed(1)}
            </span>
            <span className="text-slate-400">·</span>
            <Link href={`/suppliers/${product.supplier.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:underline dark:text-brand-400">
              {product.supplier.name}
              {product.supplier.verified && <BadgeCheck className="h-4 w-4 text-trade-500" />}
            </Link>
          </div>

          <div className="mt-6 rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-trade-50 p-6 dark:border-brand-800 dark:from-brand-950/50 dark:to-trade-950/50">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">FOB Price Range</p>
            <p className="mt-1 text-3xl font-extrabold text-brand-700 dark:text-brand-300">
              {formatMoney(convertCurrency(product.priceMin, product.currency, "USD"), "USD")}
              <span className="text-slate-400"> – </span>
              {formatMoney(convertCurrency(product.priceMax, product.currency, "USD"), "USD")}
              <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">/ {product.unit}</span>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Package className="h-4 w-4 text-brand-600 dark:text-brand-400" /> MOQ {product.moq.toLocaleString()}
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Truck className="h-4 w-4 text-brand-600 dark:text-brand-400" /> {product.stock?.toLocaleString()} in stock
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Clock className="h-4 w-4 text-brand-600 dark:text-brand-400" /> 15–25 days
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="h-4 w-4 text-brand-600 dark:text-brand-400" /> Export docs
              </div>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span key={t} className="badge-slate !px-3 !py-1">{t}</span>
              ))}
            </div>
          )}

          <ProductActions productId={product.id} />

          <div className="mt-6">
            <h2 className="mb-2 font-bold text-slate-900 dark:text-white">Product Description</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{product.description}</p>
          </div>

          {certifications.length > 0 && (
            <div className="mt-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <FileText className="h-4 w-4 text-brand-600 dark:text-brand-400" /> Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <span key={c} className="badge-primary">{c}</span>
                ))}
              </div>
            </div>
          )}

          {/* Supplier box */}
          <div className="card mt-6 p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-base font-black text-white">
                {product.supplier.logo ?? product.supplier.name.slice(0, 3).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/suppliers/${product.supplier.slug}`} className="font-bold text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-400">
                  {product.supplier.name}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="badge-slate">{product.supplier.type}</span>
                  {product.supplier.verified && <span className="badge-success"><ShieldCheck className="h-3 w-3" /> Verified Supplier</span>}
                  <span>{product.supplier.location}</span>
                </div>
                <Link href={`/suppliers/${product.supplier.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
                  View Company Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry form */}
      <div className="mt-12">
        <InquiryForm productId={product.id} productTitle={product.title} supplierName={product.supplier.name} />
      </div>

      {/* Related */}
      {(related.length > 0 || supplierProducts.length > 0) && (
        <>
          <Section className="!px-0">
            <h2 className="section-title mb-8">Related Products</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[...related, ...supplierProducts].slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={toDetail(p)} />
              ))}
            </div>
          </Section>
        </>
      )}
    </div>
  );
}
