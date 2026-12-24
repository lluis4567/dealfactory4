import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";

export function FavoriteButton({
  slug,
  title,
  withLabel = false,
  className = "",
}: {
  slug: string;
  title: string;
  withLabel?: boolean;
  className?: string;
}) {
  const { has, toggle } = useFavorites();
  const active = has(slug);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Quitar ${title} de favoritos` : `Guardar ${title} en favoritos`}
      onClick={() => toggle(slug)}
      className={`inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-3 focus-visible:outline-ring ${className}`}
    >
      <Heart aria-hidden className={`size-5 shrink-0 ${active ? "fill-primary text-primary" : ""}`} />
      {withLabel && <span>{active ? "Guardado en favoritos" : "Guardar en favoritos"}</span>}
    </button>
  );
}
