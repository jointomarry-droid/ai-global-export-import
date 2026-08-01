import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { json, error } from "@/lib/api";
import { searchProducts, parseNaturalQuery, aiSummary, aiSuggestions, SearchableProduct } from "@/lib/search";
import { parseJsonArray } from "@/lib/data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const mode = searchParams.get("mode") ?? "search";

  if (mode === "suggest") {
    return json({ suggestions: aiSuggestions(q) });
  }

  try {
    const products = await prisma.product.findMany({
      include: { category: true, supplier: true, country: true },
    });

    const searchable: SearchableProduct[] = products.map((p) => ({
      ...p,
      tags: parseJsonArray<string>(p.tags),
      certifications: parseJsonArray<string>(p.certifications),
      category: p.category,
      supplier: p.supplier,
      country: p.country,
    }));

    const parsed = parseNaturalQuery(q);
    const { results, total } = searchProducts(searchable, {
      q,
      minPrice: parsed.minPrice,
      maxPrice: parsed.maxPrice,
    });

    const top = results.slice(0, 8).map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      priceMin: p.priceMin,
      priceMax: p.priceMax,
      currency: p.currency,
      unit: p.unit,
      moq: p.moq,
      rating: p.rating,
      verified: p.supplier?.verified ?? false,
      supplier: p.supplier?.name ?? "",
      supplierSlug: p.supplier?.slug ?? "",
      country: p.country?.name ?? "",
      flag: p.country?.flag ?? "",
      category: p.category?.name ?? "",
      tags: p.tags,
    }));

    return json({
      query: q,
      parsed,
      total,
      summary: aiSummary(results, q),
      results: top,
      suggestions: aiSuggestions(q),
    });
  } catch {
    return error("Search failed.", 500);
  }
}
