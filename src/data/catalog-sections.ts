import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { filterProducts, isNewProduct, sortProducts, type CatalogPlatformFilter, type CatalogSort } from "@/data/catalog-filter";
import type { Product } from "@/data/products";

export function categorySlug(name: string): string {
  return name.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
export const collections = [
  { slug: "novedades-hacoo", title: "Novedades de Hacoo", description: "Productos con enlace de Hacoo añadidos a la web en los últimos 7 días." },
  { slug: "capas-y-abrigo", title: "Capas y abrigo", description: "Chaquetas, chalecos, abrigos, sudaderas y jerséis del catálogo. Consulta el material y las medidas en la plataforma." },
  { slug: "varias-plataformas", title: "Más de una plataforma", description: "Productos con al menos dos plataformas de compra. Compara las opciones y las condiciones antes de elegir." },
  { slug: "agentes-chinos", title: "Descubre los agentes chinos", description: "Productos con enlaces de agentes chinos. Consulta la guía de compra y los códigos de registro en cada ficha." },
];
export function collectionProducts(products: Product[], slug: string, now: number): Product[] {
  switch (slug) {
    case "novedades-hacoo": return filterProducts(products, { query: "", category: "", platform: "hacoo" }).filter((p) => isNewProduct(p, now));
    case "capas-y-abrigo": return products.filter((p) => ["Chaquetas, chalecos y abrigos", "Sudaderas", "Jerséis y cárdigans"].includes(p.category));
    case "varias-plataformas": return products.filter((p) => new Set(p.links.map((l) => l.platform)).size >= 2);
    case "agentes-chinos": return filterProducts(products, { query: "", category: "", platform: "agentes" });
    default: return [];
  }
}
export const sectionSearchValidator = zodValidator(z.object({
  q: fallback(z.string(), "").optional(), categoria: fallback(z.string(), "").optional(),
  plataforma: fallback(z.string(), "").optional(), orden: fallback(z.string(), "").optional(), mostrar: fallback(z.number(), 48).optional(),
}));
export type SectionSearch = { q?: string | undefined; categoria?: string | undefined; plataforma?: string | undefined; orden?: string | undefined; mostrar?: number | undefined };
export function sectionResults(products: Product[], search: SectionSearch): Product[] {
  const platform: CatalogPlatformFilter = search.plataforma === "hacoo" || search.plataforma === "yepexpress" || search.plataforma === "agentes" ? search.plataforma : "";
  const order: CatalogSort = search.orden === "nombre-asc" || search.orden === "nombre-desc" ? search.orden : "novedades";
  return sortProducts(filterProducts(products, { query: search.q ?? "", category: search.categoria ?? "", platform }), order);
}
export function catalogHead(title: string, description: string) {
  return { meta: [{ title: `${title} · DealFactory4` }, { name: "description", content: description }, { property: "og:title", content: `${title} · DealFactory4` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
}
