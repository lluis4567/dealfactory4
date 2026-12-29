import { normalizeText, sortProducts } from "@/data/catalog-filter";
import type { Product } from "@/data/products";

/** Prefer the same product type within its category; never infer brand or features. */
export function similarProducts(all: Product[], current: Product, limit = 4): Product[] {
  const firstWord = (p: Product) => normalizeText(p.title).split(/\s+/)[0] ?? "";
  const type = firstWord(current);
  const words = (p: Product) => new Set(normalizeText(p.title).split(/\s+/).filter((w) => w.length > 2 && !w.includes("⭐") && !["para", "con", "los", "las", "varios", "modelos"].includes(w)));
  const currentWords = words(current);
  const overlap = (p: Product) => [...words(p)].filter((w) => currentWords.has(w)).length;
  return sortProducts(all.filter((p) => p.slug !== current.slug && p.category === current.category), "novedades")
    .sort((a, b) => Number(firstWord(b) === type) - Number(firstWord(a) === type) || overlap(b) - overlap(a))
    .slice(0, limit);
}

/** Only actual shared purchase platforms qualify; omit cards already shown above. */
export function samePlatformProducts(all: Product[], current: Product, excluded: Product[], limit = 4): Product[] {
  const omit = new Set([current.slug, ...excluded.map((p) => p.slug)]);
  const platforms = new Set(current.links.map((link) => link.platform));
  return sortProducts(all.filter((p) => !omit.has(p.slug) && p.links.some((link) => platforms.has(link.platform))), "novedades")
    .slice(0, limit);
}

/** This is the website addition date, not a release date or Telegram post date. */
export function catalogDate(value?: string): string | null {
  if (!value || Number.isNaN(Date.parse(value))) return null;
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}