import { useEffect, useState, type MouseEvent } from "react";
import { ArrowUpRight, Check, Copy, Ticket } from "lucide-react";
import { AgentRegistration } from "@/components/AgentRegistration";
import {
  COMMISSION_NOTICE,
  PLATFORMS,
  PROMO_NOTE,
  getPromoCode,
  type Product,
} from "@/data/products";

/**
 * Opens a platform link in a new tab. If the browser blocks the new tab
 * (common inside embedded previews), the same tab navigates instead, so the
 * visitor still reaches the platform.
 */
function openPlatformLink(event: MouseEvent<HTMLAnchorElement>, url: string) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  const opened = window.open(url, "_blank");
  if (!opened) {
    window.location.href = url;
    return;
  }
  opened.opener = null;
}

export function PlatformLinks({ product }: { product: Product }) {
  const promo = getPromoCode(product);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyCode() {
    if (!promo) return;
    try {
      await navigator.clipboard.writeText(promo);
    } catch {
      const field = document.createElement("textarea");
      field.value = promo;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
  }

  return (
    <section aria-labelledby="donde-comprar" className="flex flex-col gap-3">
      <h2 id="donde-comprar" className="eyebrow flex items-center gap-2 text-primary">
        <span className="size-2 rounded-full bg-primary" aria-hidden />
        Disponible en
      </h2>
      <ul className="flex flex-col gap-2.5">
        {product.links.map((link) => (
          <li key={link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener sponsored nofollow"
              onClick={(event) => {
                window.__lovableEvents?.track?.("project.platform_link_clicked", {
                  product_slug: product.slug,
                  platform: link.platform,
                });
                openPlatformLink(event, link.url);
              }}
              className="platform-btn"
            >
              <span>Ver en {PLATFORMS[link.platform].name}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight className="size-5" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>

      {promo && (
        <div className="promo-ticket flex flex-col gap-3 p-4">
          <div className="flex items-center gap-3">
            <Ticket className="size-5 shrink-0" aria-hidden />
            <p className="text-sm">
              Usa el código <strong className="font-display text-base tracking-wider">{promo}</strong>{" "}
              en Hacoo o Yepexpress.
            </p>
          </div>

          <button type="button" onClick={copyCode} className="copy-btn">
            {copied ? (
              <Check className="size-4 shrink-0" aria-hidden />
            ) : (
              <Copy className="size-4 shrink-0" aria-hidden />
            )}
            Copiar código {promo}
          </button>

          <p aria-live="polite" className="sr-only">
            {copied ? "Código copiado" : ""}
          </p>

          <p className="text-xs text-muted-foreground">{PROMO_NOTE}</p>
        </div>
      )}

      <p className="text-xs text-muted-foreground">{COMMISSION_NOTICE}</p>
      <AgentRegistration product={product} />
    </section>
  );
}
