import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PlatformLinks } from "@/components/PlatformLinks";
import { getPromoCode, rowToProduct, type ProductRow } from "@/data/products";
import { routeTree } from "@/routeTree.gen";

const emptyLinks = {
  hacoo_url: null,
  yepexpress_url: null,
  hipobuy_url: null,
  oopbuy_url: null,
  gtbuy_url: null,
  usfans_url: null,
};

function row(overrides: Partial<ProductRow>): ProductRow {
  return {
    slug: "demo",
    title: "Demo",
    category: "",
    summary: "",
    description: "",
    images: ["/foto.jpg"],
    image_alts: [],
    ...emptyLinks,
    ...overrides,
  };
}

const zapatillas = rowToProduct(
  row({
    slug: "zapatillas-varios-modelos",
    hipobuy_url: "https://hipobuy.com/product/weidian/7790155488?inviteCode=D22ASII6V",
    oopbuy_url: "https://oopbuy.com/product/2/7790155488?inviteCode=4VU2L6Z4L",
    gtbuy_url: "https://gtbuy.com/product/WEIDIAN/7790155488?inviteCode=I99QDVTR9",
    usfans_url: "https://www.usfans.com/product/3/7790155488?ref=MZHXVR",
  }),
);

const sudadera = rowToProduct(
  row({ slug: "sudadera-copenhagen", hacoo_url: "https://c.onlyaff.app/eipMC5" }),
);

describe("Agent platforms (Hipobuy, Oopbuy, GTBuy, USFans)", () => {
  it("keeps the full links with their referral codes, one button each", () => {
    expect(zapatillas.links).toEqual([
      { platform: "hipobuy", url: "https://hipobuy.com/product/weidian/7790155488?inviteCode=D22ASII6V" },
      { platform: "oopbuy", url: "https://oopbuy.com/product/2/7790155488?inviteCode=4VU2L6Z4L" },
      { platform: "gtbuy", url: "https://gtbuy.com/product/WEIDIAN/7790155488?inviteCode=I99QDVTR9" },
      { platform: "usfans", url: "https://www.usfans.com/product/3/7790155488?ref=MZHXVR" },
    ]);
  });

  it("does not show DF14 when the product is only on agents", () => {
    expect(getPromoCode(zapatillas)).toBeNull();
  });
});

describe("Hacoo / Yepexpress", () => {
  it("shows DF14 for a Hacoo product", () => {
    expect(sudadera.links).toEqual([{ platform: "hacoo", url: "https://c.onlyaff.app/eipMC5" }]);
    expect(getPromoCode(sudadera)).toBe("DF14");
  });

  it("shows DF14 for a Yepexpress product", () => {
    expect(getPromoCode(rowToProduct(row({ yepexpress_url: "https://yep.example/x" })))).toBe("DF14");
  });

  it("shows the DF14 copy button only once when on both Hacoo and Yepexpress", () => {
    const both = rowToProduct(
      row({ hacoo_url: "https://hacoo.example/x", yepexpress_url: "https://yep.example/x" }),
    );
    render(<PlatformLinks product={both} />);
    expect(screen.getAllByRole("button", { name: "Copiar código DF14" })).toHaveLength(1);
    expect(
      screen.getByText("Válido para la primera compra desde el móvil con una cuenta nueva"),
    ).toBeInTheDocument();
  });
});

describe("Product on both kinds of platform", () => {
  it("shows a button per platform plus the DF14 code on the same page", () => {
    const mixed = rowToProduct(
      row({
        hacoo_url: "https://hacoo.example/x",
        hipobuy_url: "https://hipobuy.com/product/x?inviteCode=D22ASII6V",
      }),
    );
    render(<PlatformLinks product={mixed} />);
    expect(screen.getByRole("link", { name: /Ver en Hacoo/ })).toHaveAttribute(
      "href",
      "https://hacoo.example/x",
    );
    expect(screen.getByRole("link", { name: /Ver en Hipobuy/ })).toHaveAttribute(
      "href",
      "https://hipobuy.com/product/x?inviteCode=D22ASII6V",
    );
    expect(screen.getAllByRole("button", { name: "Copiar código DF14" })).toHaveLength(1);
  });

  it("ignores empty platform cells", () => {
    expect(rowToProduct(row({ hacoo_url: "  ", gtbuy_url: "https://gtbuy.com/x" })).links).toEqual([
      { platform: "gtbuy", url: "https://gtbuy.com/x" },
    ]);
  });
});

describe("Product pages", () => {
  it("conserva la fecha real de incorporación para ordenar novedades", () => {
    expect(rowToProduct(row({ created_at: "2026-12-24T12:00:00Z" })).createdAt).toBe("2026-12-24T12:00:00Z");
  });
  it.each(["zapatillas-varios-modelos", "sudadera-copenhagen"])("/producto/%s has a page", (slug) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(`/producto/${slug}`).at(-1)?.routeId).toBe("/producto/$slug");
  });
});
