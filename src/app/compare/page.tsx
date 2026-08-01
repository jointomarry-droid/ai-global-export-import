export const dynamic = "force-dynamic";

import { Scale } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";
import { CompareClient } from "@/components/compare-client";

export const metadata = buildMetadata({
  title: "Compare Products",
  description: "Compare products side-by-side across price, MOQ, rating, supplier verification and country of origin.",
  path: "/compare",
  keywords: ["compare products", "product comparison", "quote comparison"],
});

export default async function ComparePage() {
  const products = await prisma.product.findMany({
    include: { category: true, supplier: true, country: true },
  });

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Compare Products" }]} />

      <div className="mb-8">
        <h1 className="section-title flex items-center gap-3">
          <Scale className="h-8 w-8 text-brand-600 dark:text-brand-400" /> Compare Products
        </h1>
        <p className="section-subtitle">
          Add products using the compare button on any product card, then review them side-by-side here.
        </p>
      </div>

      <CompareClient products={products.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        priceMin: p.priceMin,
        priceMax: p.priceMax,
        currency: p.currency,
        unit: p.unit,
        moq: p.moq,
        rating: p.rating,
        inStock: p.inStock,
        verified: p.supplier.verified,
        supplier: p.supplier.name,
        country: p.country.name,
        flag: p.country.flag ?? "",
        category: p.category.name,
      }))} />
    </div>
  );
}
