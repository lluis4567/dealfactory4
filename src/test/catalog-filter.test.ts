import { describe, expect, it } from "vitest";
import { categoriesWithProducts, filterProducts, hasActiveCatalogSearch, sortProducts } from "@/data/catalog-filter";
import type { Product } from "@/data/products";

function product(slug: string, title: string, category: string): Product {
  return { slug, title, category, summary: "", description: "", images: [], links: [] };
}

const zapatillas: Product = {
  ...product("zapatillas-varios-modelos", "Zapatillas · varios modelos", "Calzado"),
  links: [{ platform: "hipobuy", url: "https://hipobuy.com/producto" }],
};
const sudadera: Product = {
  ...product("sudadera-copenhagen", "SUDADERA COPENHAGEN", "Sudaderas"),
  links: [{ platform: "hacoo", url: "https://hacoo.com/producto" }],
};
const jersey = product("jersey-punto", "Jersey de punto acanalado", "Jerséis y cárdigans");
const all = [zapatillas, sudadera, jersey];

const slugs = (list: Product[]) => list.map((p) => p.slug);

describe("Orden del catálogo", () => {
  const older = { ...product("a", "Ábrigo", "Accesorios"), createdAt: "2026-01-01T00:00:00Z" };
  const newer = { ...product("z", "Zapatillas", "Calzado"), createdAt: "2026-12-24T00:00:00Z" };
  it("novedades prioriza la fecha de incorporación, sin cambiar el listado original", () => {
    const original = [older, newer];
    expect(slugs(sortProducts(original, "novedades"))).toEqual(["z", "a"]);
    expect(slugs(original)).toEqual(["a", "z"]);
  });
  it("ordena por nombre A–Z y Z–A", () => {
    expect(slugs(sortProducts([newer, older], "nombre-asc"))).toEqual(["a", "z"]);
    expect(slugs(sortProducts([older, newer], "nombre-desc"))).toEqual(["z", "a"]);
  });
  it("conserva el orden anterior si las fechas coinciden o faltan", () => {
    expect(slugs(sortProducts(all, "novedades"))).toEqual(slugs(all));
    expect(slugs(sortProducts([older, { ...newer, createdAt: older.createdAt }], "novedades"))).toEqual(["a", "z"]);
  });
  it("combina orden, categoría, nombre y plataforma", () => {
    const first = { ...sudadera, slug: "primera", createdAt: "2026-01-01T00:00:00Z" };
    const last = { ...sudadera, slug: "ultima", createdAt: "2026-12-24T00:00:00Z" };
    const filtered = filterProducts([first, zapatillas, last], { query: "copen", category: "Sudaderas", platform: "hacoo" });
    expect(slugs(sortProducts(filtered, "novedades"))).toEqual(["ultima", "primera"]);
  });
});

describe("Resultados en la portada", () => {
  const empty = { query: "", category: "", platform: "" as const, onlyNew: false };

  it("no muestra productos sin búsqueda ni filtros", () => {
    expect(hasActiveCatalogSearch(empty)).toBe(false);
    expect(hasActiveCatalogSearch({ ...empty, query: "   " })).toBe(false);
  });

  it("muestra productos al escribir un nombre o elegir un filtro", () => {
    expect(hasActiveCatalogSearch({ ...empty, query: "gorra" })).toBe(true);
    expect(hasActiveCatalogSearch({ ...empty, category: "Calzado" })).toBe(true);
    expect(hasActiveCatalogSearch({ ...empty, platform: "hacoo" })).toBe(true);
    expect(hasActiveCatalogSearch({ ...empty, onlyNew: true })).toBe(true);
  });
});

describe("Buscar por nombre", () => {
  it("finds the sweatshirt when searching «Copenhagen»", () => {
    expect(
      slugs(filterProducts(all, { query: "Copenhagen", category: "", platform: "" })),
    ).toEqual(["sudadera-copenhagen"]);
  });

  it("matches partial words typed in lowercase", () => {
    expect(slugs(filterProducts(all, { query: "copen", category: "", platform: "" }))).toEqual([
      "sudadera-copenhagen",
    ]);
  });

  it("matches without accents in either direction", () => {
    expect(
      slugs(
        filterProducts([product("c", "Camisón de algodón", "Pijamas y ropa de casa")], {
          query: "camison",
          category: "",
          platform: "",
        }),
      ),
    ).toEqual(["c"]);
    expect(slugs(filterProducts(all, { query: "zapatíllas", category: "", platform: "" }))).toEqual([
      "zapatillas-varios-modelos",
    ]);
  });

  it("returns nothing when no name matches", () => {
    expect(filterProducts(all, { query: "bolso", category: "", platform: "" })).toEqual([]);
  });
});

describe("Filtro por categoría", () => {
  it("«Calzado» shows the sneakers", () => {
    expect(slugs(filterProducts(all, { query: "", category: "Calzado", platform: "" }))).toEqual([
      "zapatillas-varios-modelos",
    ]);
  });

  it("works together with the name search", () => {
    expect(
      filterProducts(all, { query: "copenhagen", category: "Calzado", platform: "" }),
    ).toEqual([]);
    expect(
      slugs(filterProducts(all, { query: "copenhagen", category: "Sudaderas", platform: "" })),
    ).toEqual(["sudadera-copenhagen"]);
  });

  it("«Todos» (no category) shows every product", () => {
    expect(filterProducts(all, { query: "", category: "", platform: "" })).toHaveLength(3);
  });

  it("only lists categories that already have products, in catalog order", () => {
    const catalog = ["Camisetas y tops", "Sudaderas", "Jerséis y cárdigans", "Calzado", "Accesorios"];
    expect(categoriesWithProducts(catalog, [zapatillas, sudadera])).toEqual(["Sudaderas", "Calzado"]);
  });
});

describe("Filtro por plataforma", () => {
  it("«Agentes chinos» shows products available on an agent and excludes Hacoo-only products", () => {
    expect(
      slugs(filterProducts([zapatillas, sudadera], { query: "", category: "", platform: "agentes" })),
    ).toEqual(["zapatillas-varios-modelos"]);
  });

  it("«Hacoo» shows only products with a Hacoo link", () => {
    const yepexpress: Product = {
      ...product("producto-yepexpress", "Producto Yepexpress", "Accesorios"),
      links: [{ platform: "yepexpress", url: "https://yepexpress.com/producto" }],
    };
    expect(
      slugs(
        filterProducts([zapatillas, sudadera, yepexpress], {
          query: "",
          category: "",
          platform: "hacoo",
        }),
      ),
    ).toEqual(["sudadera-copenhagen"]);
    expect(
      slugs(
        filterProducts([zapatillas, sudadera, yepexpress], {
          query: "",
          category: "",
          platform: "yepexpress",
        }),
      ),
    ).toEqual(["producto-yepexpress"]);
  });

  it("a mixed product appears in both platform filters", () => {
    const mixed: Product = {
      ...product("producto-mixto", "Producto mixto", "Accesorios"),
      links: [
        { platform: "hacoo", url: "https://hacoo.com/producto" },
        { platform: "gtbuy", url: "https://gtbuy.com/producto" },
      ],
    };
    expect(slugs(filterProducts([mixed], { query: "", category: "", platform: "agentes" }))).toEqual([
      "producto-mixto",
    ]);
    expect(slugs(filterProducts([mixed], { query: "", category: "", platform: "hacoo" }))).toEqual([
      "producto-mixto",
    ]);
  });

  it("works together with the name and category filters", () => {
    expect(
      filterProducts(all, { query: "copenhagen", category: "Sudaderas", platform: "agentes" }),
    ).toEqual([]);
    expect(
      slugs(
        filterProducts(all, { query: "copenhagen", category: "Sudaderas", platform: "hacoo" }),
      ),
    ).toEqual(["sudadera-copenhagen"]);
  });
});

import { relatedProducts } from "@/data/catalog-filter";
describe("Productos relacionados", () => {
  const mk = (slug: string, category: string, platform: "hacoo" | "hipobuy") => ({
    slug, title: slug, category, summary: "", description: "", images: [],
    links: [{ platform, url: "https://x" }],
  });
  const cur = mk("a", "Sudaderas", "hacoo");
  const all = [cur, mk("b", "Calzado", "hipobuy"), mk("c", "Calzado", "hacoo"), mk("d", "Sudaderas", "hipobuy"), mk("e", "Accesorios", "hipobuy")];
  it("excluye el actual, prioriza categoría y devuelve como máximo 3", () => {
    expect(relatedProducts(all, cur).map((p) => p.slug)).toEqual(["d", "c", "b"]);
  });
});

describe("Novedades", () => {
  const now = Date.parse("2026-12-24T00:00:00Z");
  it("marca como nuevo lo añadido en los últimos 7 días", async () => {
    const { isNewProduct } = await import("@/data/catalog-filter");
    expect(isNewProduct({ createdAt: "2026-12-22T10:00:00Z" }, now)).toBe(true);
    expect(isNewProduct({ createdAt: "2026-12-24T18:00:00Z" }, now)).toBe(true);
    expect(isNewProduct({ createdAt: "2026-12-17T00:00:00Z" }, now)).toBe(false);
    expect(isNewProduct({ createdAt: "2026-11-18T00:00:00Z" }, now)).toBe(false);
    expect(isNewProduct({}, now)).toBe(false);
  });
});
