import { describe, expect, it } from "vitest";
import { categorySlug, collectionProducts, sectionResults } from "@/data/catalog-sections";
import { similarProducts } from "@/data/product-discovery";
import type { Product } from "@/data/products";
const now = Date.parse("2026-12-29T00:00:00Z");
const p = (slug: string, category = "Calzado", createdAt = "2026-12-28T00:00:00Z"): Product => ({ slug, title: slug, category, createdAt, summary: "", description: "", images: [], links: [{ platform: "hacoo", url: "https://example.com/h" }] });
describe("Selecciones del catálogo", () => {
  it("convierte categorías con acentos en enlaces legibles", () => { expect(categorySlug("Jerséis y cárdigans")).toBe("jerseis-y-cardigans"); });
  it("novedades Hacoo exige enlace Hacoo y los últimos siete días", () => {
    const other = { ...p("otro"), links: [{ platform: "yepexpress" as const, url: "https://example.com/y" }] };
    expect(collectionProducts([p("nuevo"), p("viejo", "Calzado", "2026-12-01T00:00:00Z"), other], "novedades-hacoo", now).map((x) => x.slug)).toEqual(["nuevo"]);
  });
  it("capas y abrigo se limita a las categorías indicadas", () => { expect(collectionProducts([p("zapato"), p("sudadera", "Sudaderas"), p("abrigo", "Chaquetas, chalecos y abrigos")], "capas-y-abrigo", now).map((x) => x.slug)).toEqual(["sudadera", "abrigo"]); });
  it("varias plataformas requiere dos plataformas distintas", () => {
    const mixed = { ...p("mixto"), links: [...p("mixto").links, { platform: "gtbuy" as const, url: "https://example.com/g" }] };
    expect(collectionProducts([p("solo"), mixed, { ...p("repetido"), links: [...p("solo").links, ...p("solo").links] }], "varias-plataformas", now).map((x) => x.slug)).toEqual(["mixto"]);
  });
  it("agentes no incluye productos solo Hacoo", () => { const agent = { ...p("agente"), links: [{ platform: "hipobuy" as const, url: "https://example.com/a" }] }; expect(collectionProducts([p("solo"), agent], "agentes-chinos", now).map((x) => x.slug)).toEqual(["agente"]); });
  it("combina búsqueda, categoría y plataforma y ordena sin mutar", () => { const all = [p("Zapatilla azul"), p("Zapatilla negra"), p("Gorra", "Accesorios")]; expect(sectionResults(all, { q: "zapatilla", categoria: "Calzado", plataforma: "hacoo", orden: "nombre-desc" }).map((x) => x.slug)).toEqual(["Zapatilla negra", "Zapatilla azul"]); expect(sectionResults(all, { plataforma: "yepexpress" })).toEqual([]); expect(all[0]?.slug).toBe("Zapatilla azul"); });
  it("prioriza coincidencias reales de título sin usar marcas ocultas", () => { const current = { ...p("actual"), title: "Chaqueta negra" }; const old = { ...p("negra", "Calzado", "2026-12-01T00:00:00Z"), title: "Chaqueta negra corta" }; const recent = { ...p("azul"), title: "Chaqueta azul" }; expect(similarProducts([current, recent, old], current).map((x) => x.slug)).toEqual(["negra", "azul"]); });
});
