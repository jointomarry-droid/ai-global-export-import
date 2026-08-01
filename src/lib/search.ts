import type { Category, Country, Supplier } from "@prisma/client";

export interface SearchableProduct {
  id: string;
  title: string;
  slug: string;
  description: string;
  priceMin: number;
  priceMax: number;
  currency: string;
  unit: string;
  moq: number;
  stock: number | null;
  rating: number;
  inStock: boolean;
  featured: boolean;
  tags: string[];
  keywords: string;
  categoryId: string;
  countryId: string;
  certifications: string[];
  createdAt: Date;
  category?: Pick<Category, "name" | "slug"> | null;
  supplier?: Pick<Supplier, "name" | "slug" | "verified" | "rating"> | null;
  country?: Pick<Country, "name" | "code" | "flag"> | null;
}

export interface SearchFilters {
  q?: string;
  category?: string;
  country?: string;
  minPrice?: number;
  maxPrice?: number;
  minMoq?: number;
  maxMoq?: number;
  verifiedOnly?: boolean;
  inStockOnly?: boolean;
  featuredOnly?: boolean;
  certification?: string;
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "newest";
}

const SYNONYMS: Record<string, string[]> = {
  earbuds: ["headphones", "earphones", "audio", "earbud"],
  phone: ["smartphone", "mobile", "cellphone", "handset"],
  car: ["automobile", "vehicle", "auto", "truck"],
  laptop: ["computer", "notebook", "pc", "macbook"],
  garments: ["apparel", "clothing", "clothes", "wear"],
  fabric: ["textile", "cloth", "material"],
  power: ["energy", "electric", "electricity"],
  solar: ["photovoltaic", "pv", "sun energy"],
  food: ["produce", "agriculture", "agri", "ingredients"],
  rice: ["grain", "basmati", "cereal"],
  packaging: ["box", "boxes", "carton", "container"],
  lighting: ["lamp", "bulb", "led", "light"],
  furniture: ["chair", "table", "desk", "sofa", "furnishing"],
  cosmetics: ["beauty", "skincare", "makeup", "cosmetic"],
  mask: ["facemask", "protective", "ppe"],
  machine: ["machinery", "equipment", "industrial"],
  steel: ["metal", "metallurgy", "alloy", "stainless"],
};

export function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1)
    .filter((t) => !["buy", "sell", "the", "and", "for", "from", "with", "want", "need", "please", "looking", "best", "price", "china"].includes(t));
}

function expandTokens(query: string): string[] {
  const tokens = tokenize(query);
  const expanded = new Set<string>(tokens);
  for (const t of tokens) {
    const syns = SYNONYMS[t];
    if (syns) syns.forEach((s) => expanded.add(s));
  }
  return Array.from(expanded);
}

export function parseNaturalQuery(query: string): { terms: string[]; priceHint?: number; minPrice?: number; maxPrice?: number } {
  const terms = expandTokens(query);
  const priceMatch = query.match(/(?:under|below|less than|max)\s*\$?\s*([\d,]+)/i);
  const minMatch = query.match(/(?:over|above|more than|min)\s*\$?\s*([\d,]+)/i);
  const rangeMatch = query.match(/\$?\s*([\d,]+)\s*(?:-|to)\s*\$?\s*([\d,]+)/i);
  const res: { terms: string[]; priceHint?: number; minPrice?: number; maxPrice?: number } = { terms };
  if (rangeMatch) {
    res.minPrice = parseFloat(rangeMatch[1]!.replace(/,/g, ""));
    res.maxPrice = parseFloat(rangeMatch[2]!.replace(/,/g, ""));
  } else if (priceMatch) {
    res.maxPrice = parseFloat(priceMatch[1]!.replace(/,/g, ""));
  } else if (minMatch) {
    res.minPrice = parseFloat(minMatch[1]!.replace(/,/g, ""));
  }
  return res;
}

function scoreProduct(p: SearchableProduct, terms: string[]): number {
  if (terms.length === 0) return 0.5;
  const haystack =
    `${p.title} ${p.keywords} ${p.tags} ${p.category?.name ?? ""} ${p.supplier?.name ?? ""} ${p.country?.name ?? ""} ${p.description}`.toLowerCase();
  let score = 0;
  for (const term of terms) {
    const idx = haystack.indexOf(term);
    if (idx === -1) continue;
    score += term.length >= 6 ? 2.5 : term.length >= 4 ? 2 : 1.5;
    if (p.title.toLowerCase().includes(term)) score += 3;
    if ((p.keywords || "").toLowerCase().includes(term)) score += 2;
  }
  return score;
}

export function searchProducts<T extends SearchableProduct>(
  products: T[],
  filters: SearchFilters,
): { results: T[]; total: number } {
  const query = filters.q?.trim() ?? "";
  const parsed = query ? parseNaturalQuery(query) : { terms: [] as string[] };
  const terms = parsed.terms;

  const filtered = products.filter((p) => {
    if (filters.category && p.categoryId !== filters.category) return false;
    if (filters.country && p.countryId !== filters.country) return false;
    if (filters.minPrice !== undefined && (p.priceMax ?? p.priceMin) < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && (p.priceMin ?? p.priceMax) > filters.maxPrice) return false;
    if (filters.minMoq !== undefined && p.moq < filters.minMoq) return false;
    if (filters.maxMoq !== undefined && p.moq > filters.maxMoq) return false;
    if (filters.verifiedOnly && !p.supplier?.verified) return false;
    if (filters.inStockOnly && !p.inStock) return false;
    if (filters.featuredOnly && !p.featured) return false;
    if (filters.certification && !p.certifications.includes(filters.certification)) return false;
    if (parsed.minPrice !== undefined && (p.priceMin ?? p.priceMax) < parsed.minPrice) return false;
    if (parsed.maxPrice !== undefined && (p.priceMin ?? p.priceMax) > parsed.maxPrice) return false;
    if (terms.length && scoreProduct(p, terms) === 0) return false;
    return true;
  });

  const scored = filtered.map((p) => ({ p, score: scoreProduct(p, terms) }));
  const sort = filters.sort ?? "relevance";
  switch (sort) {
    case "price_asc":
      scored.sort((a, b) => a.p.priceMin - b.p.priceMin);
      break;
    case "price_desc":
      scored.sort((a, b) => b.p.priceMax - a.p.priceMax);
      break;
    case "rating":
      scored.sort((a, b) => b.p.rating - a.p.rating);
      break;
    case "newest":
      scored.sort((a, b) => b.p.createdAt.getTime() - a.p.createdAt.getTime());
      break;
    default:
      if (terms.length) {
        scored.sort((a, b) => b.score - a.score);
      } else {
        scored.sort((a, b) => Number(b.p.featured) - Number(a.p.featured) || b.p.rating - a.p.rating);
      }
  }

  return { results: scored.map((s) => s.p), total: scored.length };
}

export function aiSuggestions(query: string): string[] {
  const base = tokenize(query);
  if (base.length === 0) {
    return [
      "verified suppliers",
      "solar panels under $120",
      "organic cotton t-shirts",
      "basmati rice bulk",
      "CNC machines from Germany",
      "K-beauty skincare sets",
    ];
  }
  const last = base[base.length - 1]!;
  const suggestions = new Set<string>();
  if (last.startsWith("s")) suggestions.add(`${base.slice(0, -1).join(" ")} solar panels`);
  if (last.startsWith("r") || last.includes("ric")) suggestions.add(`${base.slice(0, -1).join(" ")} rice`);
  if (last.startsWith("c")) suggestions.add(`${base.slice(0, -1).join(" ")} cotton`);
  if (last.startsWith("m")) suggestions.add(`${base.slice(0, -1).join(" ")} machinery`);
  if (last.startsWith("e")) suggestions.add(`${base.slice(0, -1).join(" ")} electronics`);
  if (last.startsWith("b")) suggestions.add(`${base.slice(0, -1).join(" ")} beauty`);
  if (last.startsWith("t")) suggestions.add(`${base.slice(0, -1).join(" ")} textile`);
  suggestions.add(`${query} from verified suppliers`);
  suggestions.add(`${query} with low MOQ`);
  suggestions.add(`${query} under $50`);
  return Array.from(suggestions).slice(0, 4);
}

export function aiSummary(results: SearchableProduct[], query: string): string {
  const q = query.trim();
  if (!results.length) return "No exact matches found. Try fewer keywords, broaden your category, or increase your budget.";
  const verified = results.filter((p) => p.supplier?.verified).length;
  const avgPrice =
    results.reduce((sum, p) => sum + (p.priceMin + p.priceMax) / 2, 0) / results.length;
  const top = results[0]!;
  const note = q
    ? `Based on your request, I found ${results.length} matching products. `
    : `Here are ${results.length} top products. `;
  return `${note}${verified} are from verified suppliers, average price is $${avgPrice.toFixed(1)}. Strongest match: ${top.title} by ${top.supplier?.name ?? "our supplier"} ($${top.priceMin}-$${top.priceMax}). ${
    avgPrice < 30 ? "This range is ideal for low-cost sourcing and high-margin resale." : avgPrice < 500 ? "A solid mid-range option balancing quality and cost." : "Premium equipment requiring careful landed-cost planning."
  }`;
}
