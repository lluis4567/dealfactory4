/** Favorites are kept on the visitor's device (no account needed), newest first. */
export const FAVORITES_KEY = "df4:favoritos";

export function parseFavorites(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((v): v is string => typeof v === "string" && v !== ""))];
  } catch {
    return [];
  }
}

/** Saving puts the product first; saving it again removes it. */
export function toggleFavorite(saved: string[], slug: string): string[] {
  return saved.includes(slug) ? saved.filter((s) => s !== slug) : [slug, ...saved];
}

/** Saved products in saved order; products no longer in the catalog are skipped. */
export function favoriteProducts<T extends { slug: string }>(all: T[], saved: string[]): T[] {
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  return saved.flatMap((slug) => {
    const product = bySlug.get(slug);
    return product ? [product] : [];
  });
}
