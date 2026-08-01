export const dynamic = "force-dynamic";

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseJsonArray, ProductDetail } from "@/lib/data";
import { searchProducts } from "@/lib/search";
import { buildMetadata } from "@/lib/seo";
import { ProductCard } from "@/components/cards";
import { Breadcrumbs, EmptyState } from "@/components/ui";
import { ProductFilters } from "@/components/product-filters";
import { SearchControls } from "@/components/search-controls";
import { Sparkles } from "lucide-react";

export const metadata = buildMetadata({
  title: "Products Directory",
  description:
    "Browse 2M+ verified products from global suppliers. Filter by category, country, MOQ, price, certifications and supplier status with AI-powered search.",
  path: "/products",
  keywords: ["B2B products", "wholesale", "suppliers", "verified products", "global sourcing"],
});

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    country?: string;
    minPrice?: string;
    maxPrice?: string;
    minMoq?: string;
    verified?: string;
    inStock?: string;
    featured?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = params.q ?? "";
  const category = params.category ?? "";
  const country = params.country ?? "";
  const minPrice = params.minPrice ? parseFloat(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? parseFloat(params.maxPrice) : undefined;
  const minMoq = params.minMoq ? parseInt(params.minMoq) : undefined;
  const verifiedOnly = params.verified === "true";
  const inStockOnly = params.inStock === "true";
  const featuredOnly = params.featured === "true";
  const sort = (params.sort ?? "relevance") as "relevance" | "price_asc" | "price_desc" | "rating" | "newest";
  const page = Math.max(1, parseInt(params.page ?? "1") || 1);
  const perPage = 12;

  const [products, categories, countries, suppliers] = await Promise.all([
    prisma.product.findMany({ include: { category: true, supplier: true, country: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.country.findMany({ orderBy: { name: "asc" } }),
    prisma.supplier.findMany({ where: { verified: true }, select: { name: true, slug: true } }),
  ]);

  const detail: ProductDetail[] = products.map((p) => ({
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
    supplier: p.supplier
      ? { name: p.supplier.name, slug: p.supplier.slug, verified: p.supplier.verified, rating: p.supplier.rating, type: p.supplier.type, location: p.supplier.location }
      : null,
    country: p.country ? { name: p.country.name, code: p.country.code, flag: p.country.flag } : null,
  }));

  const { results, total } = searchProducts(detail, {
    q,
    category: category || undefined,
    country: country || undefined,
    minPrice,
    maxPrice,
    minMoq,
    verifiedOnly,
    inStockOnly,
    featuredOnly,
    sort,
  });

  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const pageProducts = results.slice((page - 1) * perPage, page * perPage);

  const selectedCategory = categories.find((c) => c.slug === category);
  const selectedCountry = countries.find((c) => c.id === country);

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">
            {q ? <>Results for &quot;{q}&quot;</> : selectedCategory ? selectedCategory.name : "Products Directory"}
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            {total.toLocaleString()} matching products
            {selectedCategory ? ` in ${selectedCategory.name}` : ""}
            {selectedCountry ? ` from ${selectedCountry.name}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/tools/ai-search" className="btn-accent !rounded-full !py-2 text-xs">
            <Sparkles className="h-4 w-4" /> Ask AI
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <ProductFilters
            categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
            countries={countries.map((c) => ({ id: c.id, name: c.name, flag: c.flag ?? "" }))}
            current={{
              q,
              category,
              country,
              minPrice: minPrice?.toString() ?? "",
              maxPrice: maxPrice?.toString() ?? "",
              minMoq: minMoq?.toString() ?? "",
              verified: params.verified ?? "",
              inStock: params.inStock ?? "",
              featured: params.featured ?? "",
            }}
            verifiedCount={suppliers.length}
          />
        </aside>

        <div>
          <SearchControls total={total} sort={sort} />

          {pageProducts.length === 0 ? (
            <EmptyState
              title="No products found"
              description="Try adjusting your filters, removing keywords, or broadening your search."
              action={<Link href="/products" className="btn-primary">Clear All Filters</Link>}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {pageProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1;
                const active = n === page;
                return (
                  <Link
                    key={n}
                    href={`/products?${new URLSearchParams({
                      ...(q && { q }),
                      ...(category && { category }),
                      ...(country && { country }),
                      ...(minPrice && { minPrice: String(minPrice) }),
                      ...(maxPrice && { maxPrice: String(maxPrice) }),
                      sort,
                      page: String(n),
                    })}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                      active
                        ? "bg-brand-600 text-white"
                        : "bg-white text-slate-600 hover:bg-brand-50 hover:text-brand-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {n}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
