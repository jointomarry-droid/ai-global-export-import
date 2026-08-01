import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;

  const staticPages = [
    "",
    "/products",
    "/suppliers",
    "/rfq",
    "/rfq/new",
    "/products/new",
    "/tools",
    "/tools/calculators",
    "/tools/ai-search",
    "/tools/seo",
    "/incoterms",
    "/logistics",
    "/countries",
    "/knowledge",
    "/insights",
    "/about",
    "/contact",
    "/auth/login",
    "/auth/register",
    "/compare",
  ];

  const entries: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "" ? "daily" : "weekly",
    priority: p === "" ? 1 : 0.8,
  }));

  try {
    const { prisma } = await import("@/lib/prisma");
    const [categories, suppliers, products, rfqs, countries, blogPosts] = await Promise.all([
      prisma.category.findMany(),
      prisma.supplier.findMany(),
      prisma.product.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.rfq.findMany({ select: { slug: true, createdAt: true } }),
      prisma.country.findMany(),
      prisma.blogPost.findMany({ select: { slug: true, publishedAt: true } }),
    ]);

    entries.push(
      ...categories.map((c) => ({
        url: `${base}/products?category=${c.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...suppliers.map((s) => ({
        url: `${base}/suppliers/${s.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
      ...products.map((p) => ({
        url: `${base}/products/${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      })),
      ...rfqs.map((r) => ({
        url: `${base}/rfq/${r.slug}`,
        lastModified: r.createdAt,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...countries.map((c) => ({
        url: `${base}/countries/${c.code.toLowerCase()}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...blogPosts.map((b) => ({
        url: `${base}/knowledge/${b.slug}`,
        lastModified: b.publishedAt,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    );
  } catch {
    // Database not available, return static pages only
  }

  return entries;
}
