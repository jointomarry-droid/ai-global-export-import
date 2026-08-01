export const dynamic = "force-dynamic";

import { Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";
import { ProductForm } from "@/components/product-form";

export const metadata = buildMetadata({
  title: "Post a Product to Sell",
  description: "List your products on AIGlobal and reach millions of global buyers. Free supplier listing with optional premium visibility.",
  path: "/products/new",
  keywords: ["sell products", "list products", "export products"],
});

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  const countries = await prisma.country.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Post Product" }]} />

      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-orange-500 text-white">
            <Sparkles className="h-7 w-7" />
          </span>
          <h1 className="section-title">Post Your Product</h1>
          <p className="section-subtitle">List a product for free and get discovered by buyers in 120+ countries.</p>
        </div>
        <ProductForm categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))} countries={countries.map((c) => ({ id: c.id, name: c.name, flag: c.flag ?? "" }))} />
      </div>
    </div>
  );
}
