import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Send } from "lucide-react";
import channelVideo from "@/assets/telegram/canal-textos-integrados.mp4.asset.json";
import channelPoster from "@/assets/telegram/canal-textos-integrados.jpg.asset.json";

export const Route = createFileRoute("/canal-telegram")({
  head: () => ({ meta: [
    { title: "Canal de Telegram · DealFactory4" },
    { name: "description", content: "Mira una muestra del canal de DealFactory4 y únete en Telegram para descubrir productos de Hacoo y Yepexpress." },
    { property: "og:title", content: "Canal de Telegram · DealFactory4" },
    { property: "og:description", content: "Productos y enlaces en nuestro canal. Mira el vídeo y únete a DealFactory4." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TelegramPage,
});

function TelegramPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="catalog-intro my-6 grid gap-8 rounded-2xl bg-ink p-6 text-ink-foreground sm:p-10 lg:grid-cols-[1fr_320px] lg:items-center">
        <div>
          <p className="eyebrow mb-5 flex items-center gap-2 text-primary"><Send className="size-4" aria-hidden /> Comunidad DealFactory4</p>
          <h1 className="text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-6xl">Tu próxima selección.<br /><span className="text-primary">En Telegram.</span></h1>
          <p className="mt-6 max-w-xl leading-relaxed text-ink-foreground/75">Compartimos productos de Hacoo y Yepexpress con fotos y enlaces para que puedas verlos y abrirlos en la plataforma. Este vídeo es una muestra de nuestro canal.</p>
          <a href="https://t.me/DealFactory4" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-14 items-center justify-center gap-4 rounded-lg bg-primary px-6 font-bold text-primary-foreground transition-colors hover:bg-primary/85">Unirme al canal de Telegram <ArrowUpRight className="size-5 shrink-0" aria-hidden /></a>
          <p className="mt-3 text-sm text-ink-foreground/60">@DealFactory4 · Se abre en Telegram</p>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-ink-foreground/60">Las compras se realizan en las plataformas externas, no en el canal ni en esta web.</p>
        </div>
        <div className="mx-auto w-full max-w-[300px]">
          <video controls playsInline preload="none" poster={channelPoster.url} aria-label="Muestra del canal de Telegram de DealFactory4" className="aspect-[1/2] w-full rounded-2xl bg-photo object-contain shadow-lift">
            <source src={channelVideo.url} type="video/mp4" />Tu navegador no puede reproducir este vídeo.
          </video>
          <p className="mt-3 text-center text-xs text-ink-foreground/60">Dale al play para ver el canal por dentro.</p>
        </div>
      </section>
      <div className="flex flex-wrap gap-x-6 gap-y-3 py-4 text-sm font-bold text-primary">
        <Link to="/hacoo">Cómo comprar en Hacoo</Link>
        <Link to="/">Explorar catálogo</Link>
      </div>
    </main>
  );
}