import { useState } from "react";
import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      <Dialog>
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-photo">
          <DialogTrigger asChild><button type="button" aria-label="Ampliar foto del producto" className="size-full cursor-zoom-in focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring"><img src={current.src} alt={current.alt} fetchPriority="high" width={800} height={800} className="size-full object-contain" /><span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-background/95 px-3 py-2 text-xs font-bold shadow-sm"><Maximize2 className="size-4" aria-hidden />Ampliar foto</span></button></DialogTrigger>
          <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-2 text-xs font-semibold" aria-live="polite">Foto {active + 1} de {images.length}</span>
        </div>
        <DialogContent className="max-w-5xl rounded-xl p-4 sm:p-6">
          <DialogTitle>Fotos del producto</DialogTitle>
          <DialogDescription>Foto {active + 1} de {images.length}. Amplía la vista para revisar los detalles.</DialogDescription>
          <img src={current.src} alt={current.alt} width={1000} height={1000} className="h-[65dvh] w-full rounded-lg bg-photo object-contain" />
          {images.length > 1 && <div className="flex items-center justify-between gap-3"><button type="button" onClick={() => setActive((active + images.length - 1) % images.length)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold hover:text-primary"><ChevronLeft className="size-4" aria-hidden />Foto anterior</button><button type="button" onClick={() => setActive((active + 1) % images.length)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold hover:text-primary">Foto siguiente<ChevronRight className="size-4" aria-hidden /></button></div>}
        </DialogContent>
      </Dialog>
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
