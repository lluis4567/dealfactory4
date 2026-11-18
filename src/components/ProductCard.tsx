import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PLATFORMS, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const main = product.images[0];
  return (
    <Link
      to="/producto/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-ring"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-photo">
        {main && (
          <img
            src={main.src}
            alt={main.alt}
            loading="lazy"
            className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        {product.images.length > 1 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold">
            {product.images.length} fotos
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <span className="eyebrow">{product.category}</span>
        <h3 className="text-lg font-bold leading-snug">{product.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xs text-muted-foreground">
            {product.links.length}{" "}
            {product.links.length === 1 ? "plataforma" : "plataformas"} ·{" "}
            {product.links.map((l) => PLATFORMS[l.platform].name).join(", ")}
          </span>
          <ArrowUpRight className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
