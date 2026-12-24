import tutorialVideo from "@/assets/tutorials/tutorial-descuento.mp4.asset.json";
import tutorialPoster from "@/assets/tutorials/tutorial-descuento.jpg.asset.json";

export function DiscountTutorial() {
  return (
    <section
      aria-labelledby="tutorial-descuento"
      className="mb-7 grid grid-cols-[minmax(0,1fr)_104px] items-center gap-3 overflow-hidden rounded-2xl border bg-card p-4 sm:grid-cols-[1fr_130px] sm:gap-8 sm:px-7 sm:py-5"
    >
      <div className="max-w-xl">
        <p className="eyebrow mb-2 text-primary">Tutorial · 17 segundos</p>
        <h2 id="tutorial-descuento" className="text-lg font-bold leading-tight sm:text-2xl">
          Cómo conseguir tu descuento
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Aprende a aplicar el código <strong className="font-bold text-foreground">DF14</strong> en
          Hacoo y ahorra en tu primer pedido.
        </p>
        <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground sm:text-xs">
          Válido para la primera compra desde el móvil con una cuenta nueva.
        </p>
      </div>

      <video
        controls
        playsInline
        preload="none"
        poster={tutorialPoster.url}
        aria-label="Tutorial para aplicar el código de descuento DF14 en Hacoo"
        className="aspect-[9/16] w-full rounded-xl bg-photo object-contain"
      >
        <source src={tutorialVideo.url} type="video/mp4" />
        Tu navegador no puede reproducir este vídeo.
      </video>
    </section>
  );
}
