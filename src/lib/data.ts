export function parseJsonArray<T>(value: string | null | undefined, fallback: T[] = []): T[] {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export interface ProductDetail {
  id: string;
  title: string;
  slug: string;
  description: string;
  categoryId: string;
  countryId: string;
  priceMin: number;
  priceMax: number;
  currency: string;
  unit: string;
  moq: number;
  stock: number | null;
  rating: number;
  featured: boolean;
  inStock: boolean;
  createdAt: Date;
  tags: string[];
  certifications: string[];
  keywords: string;
  category: { name: string; slug: string } | null;
  supplier: { name: string; slug: string; verified: boolean; rating: number; type: string; location?: string | null } | null;
  country: { name: string; code: string; flag: string | null } | null;
}

export interface SupplierDetail {
  id: string;
  name: string;
  slug: string;
  type: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  established: number | null;
  employees: string | null;
  logo: string | null;
  location: string | null;
  description: string;
  minOrder: string | null;
  responseTime: string | null;
  specialties: string[];
  certifications: string[];
  mainProducts: string[];
  country: { name: string; code: string; flag: string | null } | null;
}
