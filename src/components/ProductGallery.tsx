import { useState } from "react";
import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square overflow-hidden rounded-2xl border bg-photo shadow-card">
        <img src={current.src} alt={current.alt} fetchPriority="high" width={800} height={800} className="size-full object-contain" />
      </div>
      {images.length > 1 && (
        <div>
          <p className="eyebrow mb-2">Galería</p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ver foto ${i + 1}: ${img.alt}`}
                aria-pressed={i === active}
                className={cn(
                  "aspect-square overflow-hidden rounded-xl border-2 bg-photo transition-all focus-visible:outline-3 focus-visible:outline-ring",
                  i === active ? "border-primary" : "border-transparent opacity-75 hover:opacity-100",
                )}
              >
                <img src={img.src} alt="" loading="lazy" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
