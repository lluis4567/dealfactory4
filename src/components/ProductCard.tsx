import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PLATFORMS, type Product } from "@/data/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const main = product.images[0];
  return (
    <Link
      to="/producto/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border border-t-4 border-t-primary bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:border-t-primary hover:shadow-lift focus-visible:outline-3 focus-visible:outline-ring"
    >
      <div className="relative aspect-[1/1] overflow-hidden bg-photo">
        {main && (
          <img
            src={main.src}
            alt={main.alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            width={600}
            height={600}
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
        <span className="eyebrow text-primary">{product.category}</span>
        <h3 className="text-lg font-extrabold leading-snug">{product.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="min-w-0 pr-3 text-xs leading-relaxed text-muted-foreground">
            {product.links.length}{" "}
            {product.links.length === 1 ? "plataforma" : "plataformas"} ·{" "}
            {product.links.map((l) => PLATFORMS[l.platform].name).join(", ")}
          </span>
          <ArrowUpRight aria-hidden className="size-9 shrink-0 rounded-full bg-primary p-2 text-primary-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
