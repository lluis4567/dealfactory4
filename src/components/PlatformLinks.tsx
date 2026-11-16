import { ArrowUpRight, Ticket } from "lucide-react";
import { COMMISSION_NOTICE, PLATFORMS, getPromoCode, type Product } from "@/data/products";

export function PlatformLinks({ product }: { product: Product }) {
  const promo = getPromoCode(product);

  return (
    <section aria-labelledby="donde-comprar" className="flex flex-col gap-3">
      <h2 id="donde-comprar" className="eyebrow">
        Disponible en
      </h2>
      <ul className="flex flex-col gap-2.5">
        {product.links.map((link) => (
          <li key={link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener sponsored nofollow"
              className="platform-btn"
            >
              <span>Ver en {PLATFORMS[link.platform].name}</span>
              <ArrowUpRight className="size-5 shrink-0" aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      {promo && (
        <div className="promo-ticket flex items-center gap-3 p-4">
          <Ticket className="size-5 shrink-0" aria-hidden />
          <p className="text-sm">
            Usa el código <strong className="font-display text-base tracking-wider">{promo}</strong>{" "}
            en Hacoo o Yepexpress.
          </p>
        </div>
      )}

      <p className="text-xs text-muted-foreground">{COMMISSION_NOTICE}</p>
    </section>
  );
}
