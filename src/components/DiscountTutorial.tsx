import tutorialVideo from "@/assets/tutorials/tutorial-descuento.mp4.asset.json";
import tutorialPoster from "@/assets/tutorials/tutorial-descuento.jpg.asset.json";

export function DiscountTutorial() {
  return (
    <section
      aria-labelledby="tutorial-descuento"
      className="mb-10 grid gap-6 overflow-hidden rounded-3xl bg-ink p-6 text-ink-foreground shadow-card sm:mb-12 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10 sm:p-8"
    >
      <div className="max-w-xl">
        <p className="eyebrow mb-3 text-ink-foreground/60">Tutorial · 17 segundos</p>
        <h2 id="tutorial-descuento" className="text-3xl font-extrabold leading-tight sm:text-4xl">
          Cómo conseguir tu descuento
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-foreground/75 sm:text-base">
          Aprende a aplicar el código <strong className="font-bold text-ink-foreground">DF14</strong> en
          Hacoo y ahorra en tu primer pedido.
        </p>
        <p className="mt-4 text-xs leading-relaxed text-ink-foreground/60">
          Válido para la primera compra desde el móvil con una cuenta nueva.
        </p>
      </div>

      <video
        controls
        playsInline
        preload="none"
        poster={tutorialPoster.url}
        aria-label="Tutorial para aplicar el código de descuento DF14 en Hacoo"
        className="mx-auto aspect-[9/16] w-full max-w-[220px] rounded-2xl bg-photo object-cover shadow-lift sm:w-[200px]"
      >
        <source src={tutorialVideo.url} type="video/mp4" />
        Tu navegador no puede reproducir este vídeo.
      </video>
    </section>
  );
}
