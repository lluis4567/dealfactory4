import { describe, expect, it } from "vitest";
import { getAgentRegistrationOffers, type ProductLink } from "@/data/products";

describe("Agent registration codes", () => {
  it("shows all four supplied codes on the homepage", () => {
    expect(getAgentRegistrationOffers().map((offer) => offer.code)).toEqual([
      "D22ASII6V", "4VU2L6Z4L", "I99QDVTR9", "MZHXVR",
    ]);
  });

  it.each([
    ["hipobuy", "D22ASII6V"], ["oopbuy", "4VU2L6Z4L"],
    ["gtbuy", "I99QDVTR9"], ["usfans", "MZHXVR"],
  ] as const)("shows the corresponding code on any current or future %s product", (platform, code) => {
    expect(getAgentRegistrationOffers({ links: [{ platform, url: "https://example.com/new-product" }] }).map((offer) => offer.code)).toEqual([code]);
  });

  it("does not show agent codes on Hacoo or Yepexpress-only products", () => {
    const links: ProductLink[] = [
      { platform: "hacoo", url: "https://example.com/hacoo" },
      { platform: "yepexpress", url: "https://example.com/yep" },
    ];
    expect(getAgentRegistrationOffers({ links })).toEqual([]);
  });

  it("shows only the available agents on mixed products without duplicate codes", () => {
    const links: ProductLink[] = [
      { platform: "hacoo", url: "https://example.com/hacoo" },
      { platform: "usfans", url: "https://example.com/usfans" },
      { platform: "hipobuy", url: "https://example.com/hipobuy" },
      { platform: "hipobuy", url: "https://example.com/other" },
    ];
    expect(getAgentRegistrationOffers({ links }).map((offer) => offer.code)).toEqual(["D22ASII6V", "MZHXVR"]);
  });
});