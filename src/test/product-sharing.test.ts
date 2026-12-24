import { describe, expect, it } from "vitest";
import { productShareLinks } from "@/data/product-sharing";

describe("Compartir producto", () => {
  const links = productShareLinks("https://example.com", "gorra-negra", "Gorra negra ⭐");
  it("WhatsApp comparte el título y la ficha, no un enlace de compra", () => {
    const url = new URL(links.whatsapp);
    expect(url.origin).toBe("https://wa.me");
    expect(url.searchParams.get("text")).toBe("Gorra negra ⭐ · DealFactory4\nhttps://example.com/producto/gorra-negra");
  });
  it("Telegram comparte la ficha y conserva el título", () => {
    const url = new URL(links.telegram);
    expect(url.origin).toBe("https://t.me");
    expect(url.pathname).toBe("/share/url");
    expect(url.searchParams.get("url")).toBe(links.url);
    expect(url.searchParams.get("text")).toBe("Gorra negra ⭐ · DealFactory4");
  });
  it("usa el dominio actual y omite filtros o fragmentos de la página", () => {
    const shared = productShareLinks("https://preview.example/?q=privado#productos", "gorra negra", "Gorra");
    expect(shared.url).toBe("https://preview.example/producto/gorra%20negra");
  });
});