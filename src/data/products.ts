/**
 * Catalog types and rules. Product rows live in the Supabase `products` table
 * (one row per product page, one link column per platform); `rowToProduct`
 * turns a row into what the pages render.
 */

export type PlatformId = "hacoo" | "yepexpress" | "hipobuy" | "oopbuy" | "gtbuy" | "usfans";

export const PLATFORMS: Record<PlatformId, { name: string }> = {
  hacoo: { name: "Hacoo" },
  yepexpress: { name: "Yepexpress" },
  hipobuy: { name: "Hipobuy" },
  oopbuy: { name: "Oopbuy" },
  gtbuy: { name: "GTBuy" },
  usfans: { name: "USFans" },
};

/** Button order on a product page. */
export const PLATFORM_ORDER: PlatformId[] = [
  "hacoo",
  "yepexpress",
  "hipobuy",
  "oopbuy",
  "gtbuy",
  "usfans",
];

/** Discount code shown (once) only when a product is sold on one of CODE_PLATFORMS. */
export const PROMO_CODE = "DF14";
export const CODE_PLATFORMS: PlatformId[] = ["hacoo", "yepexpress"];

/** Validity note shown under the DF14 copy button. */
export const PROMO_NOTE = "Válido para la primera compra desde el móvil con una cuenta nueva";

export const COMMISSION_NOTICE = "DealFactory4 puede recibir una comisión a través de estos enlaces";

export type ProductImage = { src: string; alt: string };
export type ProductLink = { platform: PlatformId; url: string };

export const AGENT_REGISTRATION_OFFERS = [
  { platform: "hipobuy", code: "D22ASII6V", benefit: "25% de descuento", detail: "En todas las líneas de envío." },
  { platform: "oopbuy", code: "4VU2L6Z4L", benefit: "Hasta $500 en cupones", detail: "+ 15% de descuento en cupones de envío." },
  { platform: "gtbuy", code: "I99QDVTR9", benefit: "50% de cashback", detail: "En tu primer pedido, hasta $10." },
  { platform: "usfans", code: "MZHXVR", benefit: "Cupones gratis", detail: "Al registrarte con nuestro código de invitación." },
] as const;

/** Omit the product on the homepage; product pages show only available agents. */
export function getAgentRegistrationOffers(product?: Pick<Product, "links">) {
  return AGENT_REGISTRATION_OFFERS.filter(
    (offer) => !product || product.links.some((link) => link.platform === offer.platform),
  );
}

export type Product = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  images: ProductImage[]; // first = main photo, rest = gallery
  links: ProductLink[];
  featured?: boolean;
};

/** Columns read from the `products` table. */
export const PRODUCT_COLUMNS =
  "slug, title, category, summary, description, images, image_alts, hacoo_url, yepexpress_url, hipobuy_url, oopbuy_url, gtbuy_url, usfans_url, featured";

export type ProductRow = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  images: string[];
  image_alts: string[];
  featured?: boolean | null;
} & { [P in PlatformId as `${P}_url`]: string | null };

export function rowToProduct(row: ProductRow): Product {
  const photos = row.images.filter((src) => src.trim() !== "");
  return {
    slug: row.slug,
    title: row.title,
    category: row.category,
    summary: row.summary,
    description: row.description,
    featured: row.featured ?? false,
    images: photos.map((src, i) => ({
      src,
      alt: row.image_alts[i]?.trim() || `${row.title}, foto ${i + 1}`,
    })),
    links: PLATFORM_ORDER.flatMap((platform) => {
      const url = row[`${platform}_url`]?.trim();
      return url ? [{ platform, url }] : [];
    }),
  };
}

export function getPromoCode(product: Pick<Product, "links">): string | null {
  return product.links.some((l) => CODE_PLATFORMS.includes(l.platform)) ? PROMO_CODE : null;
}
