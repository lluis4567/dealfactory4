import { describe, expect, it } from "vitest";
import { categoriesWithProducts, filterProducts } from "@/data/catalog-filter";
import type { Product } from "@/data/products";

function product(slug: string, title: string, category: string): Product {
  return { slug, title, category, summary: "", description: "", images: [], links: [] };
}

const zapatillas = product("zapatillas-varios-modelos", "Zapatillas · varios modelos", "Calzado");
const sudadera = product("sudadera-copenhagen", "SUDADERA COPENHAGEN", "Sudaderas");
const jersey = product("jersey-punto", "Jersey de punto acanalado", "Jerséis y cárdigans");
const all = [zapatillas, sudadera, jersey];

const slugs = (list: Product[]) => list.map((p) => p.slug);

describe("Buscar por nombre", () => {
  it("finds the sweatshirt when searching «Copenhagen»", () => {
    expect(slugs(filterProducts(all, { query: "Copenhagen", category: "" }))).toEqual([
      "sudadera-copenhagen",
    ]);
  });

  it("matches partial words typed in lowercase", () => {
    expect(slugs(filterProducts(all, { query: "copen", category: "" }))).toEqual([
      "sudadera-copenhagen",
    ]);
  });

  it("matches without accents in either direction", () => {
    expect(slugs(filterProducts([product("c", "Camisón de algodón", "Pijamas y ropa de casa")], { query: "camison", category: "" }))).toEqual(["c"]);
    expect(slugs(filterProducts(all, { query: "zapatíllas", category: "" }))).toEqual([
      "zapatillas-varios-modelos",
    ]);
  });

  it("returns nothing when no name matches", () => {
    expect(filterProducts(all, { query: "bolso", category: "" })).toEqual([]);
  });
});

describe("Filtro por categoría", () => {
  it("«Calzado» shows the sneakers", () => {
    expect(slugs(filterProducts(all, { query: "", category: "Calzado" }))).toEqual([
      "zapatillas-varios-modelos",
    ]);
  });

  it("works together with the name search", () => {
    expect(filterProducts(all, { query: "copenhagen", category: "Calzado" })).toEqual([]);
    expect(slugs(filterProducts(all, { query: "copenhagen", category: "Sudaderas" }))).toEqual([
      "sudadera-copenhagen",
    ]);
  });

  it("«Todos» (no category) shows every product", () => {
    expect(filterProducts(all, { query: "", category: "" })).toHaveLength(3);
  });

  it("only lists categories that already have products, in catalog order", () => {
    const catalog = ["Camisetas y tops", "Sudaderas", "Jerséis y cárdigans", "Calzado", "Accesorios"];
    expect(categoriesWithProducts(catalog, [zapatillas, sudadera])).toEqual(["Sudaderas", "Calzado"]);
  });
});
