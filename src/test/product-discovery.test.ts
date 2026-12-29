import { describe, expect, it } from "vitest";
import { catalogDate, samePlatformProducts, similarProducts } from "@/data/product-discovery";
import type { PlatformId, Product } from "@/data/products";

const product = (slug: string, title: string, category: string, platform: PlatformId, createdAt = "2026-12-01T00:00:00Z"): Product => ({
  slug, title, category, createdAt, summary: "", description: "", images: [], links: [{ platform, url: "https://example.com" }],
});
const current = product("current", "Chaqueta negra", "Abrigos", "hacoo");
describe("Descubrir desde una ficha", () => {
  it("muestra solo la misma categoría, prioriza el tipo y después las incorporaciones recientes", () => {
    const items = [current, product("abrigo", "Abrigo largo", "Abrigos", "hacoo", "2026-12-29T00:00:00Z"), product("old", "CHAQUETA azul", "Abrigos", "hipobuy"), product("new", "Chaqueta blanca", "Abrigos", "hacoo", "2026-12-28T00:00:00Z"), product("shoe", "Zapato", "Calzado", "hacoo")];
    expect(similarProducts(items, current).map((p) => p.slug)).toEqual(["new", "old", "abrigo"]);
    expect(similarProducts(items, current, 1).map((p) => p.slug)).toEqual(["new"]);
  });
  it("comparte una plataforma real y no repite la ficha ni recomendaciones anteriores", () => {
    const mixed = { ...current, links: [...current.links, { platform: "gtbuy" as const, url: "https://example.com" }] };
    const same = product("same", "Bolso", "Accesorios", "hacoo");
    const agent = product("agent", "Gorra", "Accesorios", "gtbuy");
    const otherAgent = product("other", "Gorra", "Accesorios", "hipobuy");
    expect(samePlatformProducts([mixed, same, agent, otherAgent], mixed, [same]).map((p) => p.slug)).toEqual(["agent"]);
    expect(samePlatformProducts([current, otherAgent], current, [])).toEqual([]);
  });
  it("no rellena la lista de parecidos con categorías ajenas", () => {
    expect(similarProducts([current, product("shoe", "Zapato", "Calzado", "hacoo")], current)).toEqual([]);
  });
  it("omite fechas ausentes o inválidas y muestra la incorporación en español", () => {
    expect(catalogDate()).toBeNull();
    expect(catalogDate("incorrecta")).toBeNull();
    expect(catalogDate("2026-12-29T23:00:00Z")).toBe("29 de diciembre de 2026");
  });
});