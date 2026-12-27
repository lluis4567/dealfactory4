import type { PlatformId, Product } from "@/data/products";

export type CatalogPlatformFilter = "" | "agentes" | "hacoo" | "yepexpress";

const AGENT_PLATFORMS: PlatformId[] = ["hipobuy", "oopbuy", "gtbuy", "usfans"];

export type CatalogSort = "novedades" | "nombre-asc" | "nombre-desc";

/** La portada solo enseña productos después de buscar o elegir un filtro. */
export function hasActiveCatalogSearch({
  query,
  category,
  platform,
  onlyNew,
}: { query: string; category: string; platform: CatalogPlatformFilter; onlyNew: boolean }): boolean {
  return query.trim() !== "" || category !== "" || platform !== "" || onlyNew;
}

/** Stable ordering; novedades means recently added to this website, not release date. */
export function sortProducts(products: Product[], order: CatalogSort): Product[] {
  const timestamp = (p: Product) => {
    const value = Date.parse(p.createdAt ?? "");
    return Number.isNaN(value) ? 0 : value;
  };
  return [...products].sort((a, b) => {
    if (order === "novedades") return timestamp(b) - timestamp(a);
    const compared = a.title.localeCompare(b.title, "es", { sensitivity: "base", numeric: true });
    return order === "nombre-desc" ? -compared : compared;
  });
}

/** A product counts as «Nuevo» while it was added to the website within this many days. */
export const NEW_PRODUCT_DAYS = 7;
const DAY_MS = 86_400_000;

/** Start of the current UTC day, so server and browser renders agree on what is new. */
export function today(): number {
  return Math.floor(Date.now() / DAY_MS) * DAY_MS;
}

export function isNewProduct(product: Pick<Product, "createdAt">, now: number): boolean {
  const added = Date.parse(product.createdAt ?? "");
  return !Number.isNaN(added) && now - added < NEW_PRODUCT_DAYS * DAY_MS;
}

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
      (platform === "hacoo" || platform === "yepexpress"
        ? p.links.some((link) => link.platform === platform)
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

/** Up to `limit` other products: same category first, then same platform type. */
export function relatedProducts(all: Product[], current: Product, limit = 3): Product[] {
  const isAgent = (p: Product) => p.links.some((l) => AGENT_PLATFORMS.includes(l.platform));
  const score = (p: Product) =>
    (p.category === current.category ? 2 : 0) + (isAgent(p) === isAgent(current) ? 1 : 0);
  return all
    .filter((p) => p.slug !== current.slug)
    .map((p, i) => ({ p, s: score(p), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map((x) => x.p);
}
