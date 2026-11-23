import type { PlatformId, Product } from "@/data/products";

export type CatalogPlatformFilter = "" | "agentes" | "hacoo";

const AGENT_PLATFORMS: PlatformId[] = ["hipobuy", "oopbuy", "gtbuy", "usfans"];

/** Lowercase and strip accents so "camisón" matches "CAMISON". */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

/** Name search combined with category and platform filters. */
export function filterProducts(
  products: Product[],
  {
    query,
    category,
    platform,
  }: { query: string; category: string; platform: CatalogPlatformFilter },
): Product[] {
  const q = normalizeText(query);
  return products.filter((p) => {
    const matchesPlatform =
      !platform ||
      (platform === "hacoo"
        ? p.links.some((link) => link.platform === "hacoo")
        : p.links.some((link) => AGENT_PLATFORMS.includes(link.platform)));
    return (
      matchesPlatform &&
      (!category || p.category === category) &&
      (!q || normalizeText(p.title).includes(q))
    );
  });
}

/** Categories (in catalog order) that already have at least one product. */
export function categoriesWithProducts(categories: string[], products: Product[]): string[] {
  const used = new Set(products.map((p) => p.category));
  return categories.filter((c) => used.has(c));
}
