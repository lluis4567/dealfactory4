import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Send } from "lucide-react";
import poster from "@/assets/telegram/canal-textos-integrados.jpg.asset.json";
import { BeaconsIcon } from "@/components/BeaconsIcon";

export function TelegramCommunity({ prominentBeacons = false }: { prominentBeacons?: boolean }) {
  return (
    <section aria-labelledby="comunidad-telegram" className="relative mt-12 overflow-hidden rounded-2xl bg-ink text-ink-foreground">
      <div className="grid gap-6 p-6 sm:grid-cols-[minmax(0,1fr)_140px] sm:items-center sm:p-8">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-foreground/65"><Send className="size-4" aria-hidden /> La selección continúa</p>
          <h2 id="comunidad-telegram" className="text-2xl font-extrabold sm:text-3xl">Tu próximo descubrimiento.<br /><span className="text-primary">También en Telegram.</span></h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-foreground/70">Fotos y enlaces de Hacoo y Yepexpress, directamente en nuestro canal.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="https://t.me/DealFactory4" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-4 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/85">Unirme al canal de Telegram <ArrowUpRight className="size-4" aria-hidden /></a>
            {!prominentBeacons && <a href="https://beacons.ai/dealfactory4" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-ink-foreground/25 px-5 text-sm font-bold text-ink-foreground hover:border-primary hover:text-primary"><BeaconsIcon className="size-4" />Beacons<ArrowUpRight className="size-4" aria-hidden /></a>}
          </div>
          <Link to="/canal-telegram" className="mt-3 block w-fit py-2 text-xs font-semibold text-ink-foreground/70 underline underline-offset-4 hover:text-ink-foreground">Ver una muestra del canal</Link>
          {prominentBeacons && (
            <a href="https://beacons.ai/dealfactory4" target="_blank" rel="noopener noreferrer" aria-label="Visitar nuestro perfil de Beacons" className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border-l-4 border-primary bg-background p-4 text-foreground transition-colors hover:bg-accent focus-visible:outline-3 focus-visible:outline-ring sm:gap-4 sm:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><BeaconsIcon className="size-6" /></span>
              <span className="min-w-0">
                <span className="block font-display text-xl font-extrabold sm:text-2xl">DealFactory4 en Beacons</span>
                <span className="mt-1 block text-sm text-muted-foreground">Nuestro perfil y enlaces, en un solo lugar.</span>
                <span className="mt-2 block text-xs font-bold text-primary">Visitar Beacons</span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden />
            </a>
          )}
        </div>
        <Link to="/canal-telegram" aria-label="Ver el canal por dentro" className="hidden rotate-3 overflow-hidden rounded-xl border border-ink-foreground/20 sm:block"><img src={poster.url} alt="Muestra del canal con los nombres de marcas ocultos" loading="lazy" width={140} height={280} className="aspect-[1/2] w-full object-cover" /></Link>
      </div>
    </section>
  );
}