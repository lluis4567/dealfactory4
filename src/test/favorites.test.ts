import { describe, expect, it } from "vitest";
import { favoriteProducts, parseFavorites, toggleFavorite } from "@/data/favorites";
import { productShareImage } from "@/data/product-sharing";

describe("Favoritos", () => {
  it("guarda el último primero y lo quita al pulsar de nuevo", () => {
    expect(toggleFavorite(["a"], "b")).toEqual(["b", "a"]);
    expect(toggleFavorite(["b", "a"], "b")).toEqual(["a"]);
  });
  it("ignora datos guardados dañados", () => {
    expect(parseFavorites(null)).toEqual([]);
    expect(parseFavorites("{no json")).toEqual([]);
    expect(parseFavorites('["a", 3, "a", ""]')).toEqual(["a"]);
  });
  it("muestra solo los guardados que siguen en el catálogo, en el orden guardado", () => {
    const all = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
    expect(favoriteProducts(all, ["c", "ya-no-existe", "a"]).map((p) => p.slug)).toEqual(["c", "a"]);
  });
});

describe("Imagen al compartir", () => {
  it("usa la foto principal solo si su dirección es completa", () => {
    expect(productShareImage([{ src: "https://cdn.example/a.jpg" }, { src: "https://cdn.example/b.jpg" }])).toBe("https://cdn.example/a.jpg");
    expect(productShareImage([{ src: "/__l5e/assets-v1/x/a.jpg" }])).toBeNull();
    expect(productShareImage([])).toBeNull();
  });
});
