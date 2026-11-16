import zap1 from "@/assets/products/zapatillas-1.jpg.asset.json";
import zap2 from "@/assets/products/zapatillas-2.jpg.asset.json";
import zap3 from "@/assets/products/zapatillas-3.jpg.asset.json";
import zap4 from "@/assets/products/zapatillas-4.jpg.asset.json";
import sudadera1 from "@/assets/products/sudadera-copenhagen-1.jpg.asset.json";

export type PlatformId = "hipobuy" | "oopbuy" | "gtbuy" | "usfans" | "hacoo" | "yepexpress";

export const PLATFORMS: Record<PlatformId, { name: string }> = {
  hipobuy: { name: "Hipobuy" },
  oopbuy: { name: "Oopbuy" },
  gtbuy: { name: "GTBuy" },
  usfans: { name: "USFans" },
  hacoo: { name: "Hacoo" },
  yepexpress: { name: "Yepexpress" },
};

/** Discount code shown only when a product is sold on one of CODE_PLATFORMS. */
export const PROMO_CODE = "DF14";
export const CODE_PLATFORMS: PlatformId[] = ["hacoo", "yepexpress"];

/** Validity note shown under the DF14 copy button. */
export const PROMO_NOTE = "Válido para la primera compra desde el móvil con una cuenta nueva";

export const COMMISSION_NOTICE = "DealFactory4 puede recibir una comisión a través de estos enlaces";

export type ProductImage = { src: string; alt: string };
export type ProductLink = { platform: PlatformId; url: string };

export type Product = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  images: ProductImage[]; // first = main photo, rest = gallery
  links: ProductLink[];
};

export const products: Product[] = [
  {
    slug: "zapatillas-varios-modelos",
    title: "Zapatillas · varios modelos",
    category: "Calzado",
    summary: "Cuatro combinaciones de color: blanco y negro, dorado, negro total y monograma.",
    description:
      "Zapatillas de estilo running con suela gruesa y logotipo lateral. Disponibles en varios modelos y colores; elige el tuyo en la plataforma que prefieras.",
    images: [
      { src: zap1.url, alt: "Zapatillas blancas con detalles negros, vista lateral" },
      { src: zap2.url, alt: "Zapatillas blancas con detalles dorados y plateados" },
      { src: zap3.url, alt: "Zapatillas negras de malla con suela gris" },
      { src: zap4.url, alt: "Zapatillas blancas con monograma y detalles negros" },
    ],
    links: [
      {
        platform: "hipobuy",
        url: "https://hipobuy.com/product/weidian/7790155488?inviteCode=D22ASII6V",
      },
      {
        platform: "oopbuy",
        url: "https://oopbuy.com/product/2/7790155488?inviteCode=4VU2L6Z4L",
      },
      {
        platform: "gtbuy",
        url: "https://gtbuy.com/product/WEIDIAN/7790155488?inviteCode=I99QDVTR9",
      },
      {
        platform: "usfans",
        url: "https://www.usfans.com/product/3/7790155488?ref=MZHXVR",
      },
    ],
  },
  {
    slug: "sudadera-copenhagen",
    title: "SUDADERA COPENHAGEN",
    category: "Ropa",
    summary:
      "Sudadera con capucha color ciruela, corte holgado y estampado «Copenhagen» en la espalda.",
    description:
      "Sudadera de punto grueso con capucha, hombro caído y puños y bajo acanalados. En la parte trasera lleva el nombre de Copenhague en grande, junto a «Nørrebro 2010», «SCANDINAVIAN DEPT.» y el lema «Creativity never asks for permission.».",
    images: [
      {
        src: sudadera1.url,
        alt: "Sudadera color ciruela, vista trasera, con capucha y estampado «Copenhagen» en la espalda",
      },
    ],
    links: [{ platform: "hacoo", url: "https://c.onlyaff.app/eipMC5" }],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getPromoCode(product: Pick<Product, "links">): string | null {
  return product.links.some((l) => CODE_PLATFORMS.includes(l.platform)) ? PROMO_CODE : null;
}
