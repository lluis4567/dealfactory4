import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { getProduct, getPromoCode, products } from "@/data/products";
import { routeTree } from "@/routeTree.gen";

describe("Zapatillas · varios modelos", () => {
  const zap = getProduct("zapatillas-varios-modelos")!;

  it("keeps the four full affiliate links with their referral codes", () => {
    expect(zap.links.map((l) => l.url)).toEqual([
      "https://hipobuy.com/product/weidian/7790155488?inviteCode=D22ASII6V",
      "https://oopbuy.com/product/2/7790155488?inviteCode=4VU2L6Z4L",
      "https://gtbuy.com/product/WEIDIAN/7790155488?inviteCode=I99QDVTR9",
      "https://www.usfans.com/product/3/7790155488?ref=MZHXVR",
    ]);
  });

  it("does not show the DF14 code (not on Hacoo or Yepexpress)", () => {
    expect(getPromoCode(zap)).toBeNull();
  });

  it("has a page at /producto/<slug>", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(`/producto/${zap.slug}`).at(-1)?.routeId).toBe("/producto/$slug");
  });
});

describe("SUDADERA COPENHAGEN", () => {
  const sud = getProduct("sudadera-copenhagen")!;

  it("is listed as the second product of the catalog", () => {
    expect(products[1]?.slug).toBe("sudadera-copenhagen");
  });

  it("opens on Hacoo with the exact affiliate link", () => {
    expect(sud.links).toEqual([{ platform: "hacoo", url: "https://c.onlyaff.app/eipMC5" }]);
  });

  it("shows the DF14 code because it is on Hacoo", () => {
    expect(getPromoCode(sud)).toBe("DF14");
  });

  it("has a page at /producto/sudadera-copenhagen", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/producto/sudadera-copenhagen").at(-1)?.routeId).toBe(
      "/producto/$slug",
    );
  });
});

describe("DF14 code", () => {
  it("shows DF14 when the product is on Hacoo", () => {
    expect(getPromoCode({ links: [{ platform: "hacoo", url: "https://hacoo.com/x" }] })).toBe("DF14");
  });
  it("shows DF14 when the product is on Yepexpress", () => {
    expect(getPromoCode({ links: [{ platform: "yepexpress", url: "https://yep.com/x" }] })).toBe(
      "DF14",
    );
  });
  it("product slugs are unique", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });
});
