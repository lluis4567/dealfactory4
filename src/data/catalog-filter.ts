import type { Product } from "@/data/products";

/** Lowercase and strip accents so "camisón" matches "CAMISON". */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

/** Partial, case- and accent-insensitive name search combined with a category filter. */
export function filterProducts(
  products: Product[],
  { query, category }: { query: string; category: string },
): Product[] {
  const q = normalizeText(query);
  return products.filter(
    (p) => (!category || p.category === category) && (!q || normalizeText(p.title).includes(q)),
  );
}

/** Categories (in catalog order) that already have at least one product. */
export function categoriesWithProducts(categories: string[], products: Product[]): string[] {
  const used = new Set(products.map((p) => p.category));
  return categories.filter((c) => used.has(c));
}
