import { useEffect, useState } from "react";
import { Copy, MessageCircle, Send } from "lucide-react";
import { productShareLinks } from "@/data/product-sharing";
import type { Product } from "@/data/products";

export function ProductShare({ product }: { product: Product }) {
  const [links, setLinks] = useState<ReturnType<typeof productShareLinks> | null>(null);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    setLinks(productShareLinks(window.location.origin, product.slug, product.title));
    setNotice("");
  }, [product.slug, product.title]);

  const copy = async () => {
    if (!links) return;
    try {
      await navigator.clipboard.writeText(links.url);
      setNotice("Enlace copiado");
    } catch {
      setNotice("No se pudo copiar. Usa WhatsApp o Telegram para compartir.");
    }
  };
  const style = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border bg-card px-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary focus-visible:outline-3 focus-visible:outline-ring";
  return (
    <section aria-label="Compartir producto" className="border-t pt-5">
      <p className="eyebrow mb-3 text-primary">Comparte tu selección</p>
      <div className="flex flex-wrap gap-2">
        {links ? <>
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={style}><MessageCircle className="size-4" aria-hidden />WhatsApp</a>
          <a href={links.telegram} target="_blank" rel="noopener noreferrer" className={style}><Send className="size-4" aria-hidden />Telegram</a>
        </> : <span className="text-sm text-muted-foreground">Preparando enlaces para compartir…</span>}
        <button type="button" disabled={!links} onClick={copy} className={style}><Copy className="size-4" aria-hidden />Copiar enlace</button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-xs text-muted-foreground">{notice}</p>
    </section>
  );
}