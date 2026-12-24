import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FavoriteButton } from "@/components/FavoriteButton";
import { type Product } from "@/data/products";

export function ProductCard({
  product,
  priority = false,
  isNew = false,
}: {
  product: Product;
  priority?: boolean;
  isNew?: boolean;
}) {
  const main = product.images[0];
  const platforms = [
    ...(product.links.some((l) => l.platform === "hacoo") ? ["Hacoo"] : []),
    ...(product.links.some((l) => l.platform === "yepexpress") ? ["Yepexpress"] : []),
    ...(product.links.some((l) => ["hipobuy", "oopbuy", "gtbuy", "usfans"].includes(l.platform)) ? ["Agentes chinos"] : []),
  ];
  return (
    <div className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card">
      <Link
        to="/producto/$slug"
        params={{ slug: product.slug }}
        className="flex min-w-0 flex-1 flex-col rounded-xl focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-photo">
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
          {isNew && (
            <span className="absolute left-2 top-2 rounded-md bg-primary px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground sm:left-3 sm:top-3 sm:text-xs">
              Nuevo
            </span>
          )}
          {product.images.length > 1 && (
            <span className="absolute bottom-2 left-2 rounded-full bg-background/90 px-2 py-1 text-[10px] font-semibold sm:bottom-3 sm:left-3 sm:text-xs">
              {product.images.length} fotos
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
          <span className="truncate text-[10px] font-semibold text-muted-foreground sm:text-xs">{product.category}</span>
          <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-5 sm:min-h-12 sm:text-lg sm:leading-6">{product.title}</h3>
          <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-1 pt-2">
            <span className="flex min-w-0 flex-wrap gap-1">
              {platforms.map((name) => <span key={name} className="rounded-md bg-secondary px-2 py-1 text-[10px] font-semibold text-secondary-foreground sm:text-xs">{name}</span>)}
            </span>
            <ArrowUpRight aria-hidden className="size-7 shrink-0 rounded-full bg-secondary p-1.5 text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:size-8" />
          </div>
        </div>
      </Link>
      <FavoriteButton
        slug={product.slug}
        title={product.title}
        className="absolute right-2 top-2 size-11 rounded-full bg-background/90 text-foreground shadow-sm hover:text-primary sm:right-3 sm:top-3"
      />
    </div>
  );
}
