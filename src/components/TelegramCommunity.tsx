import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Send } from "lucide-react";
import poster from "@/assets/telegram/canal-textos-integrados.jpg.asset.json";
import { BeaconsIcon } from "@/components/BeaconsIcon";

export function TelegramCommunity() {
  return (
    <section aria-labelledby="comunidad-telegram" className="relative mt-12 overflow-hidden rounded-2xl bg-ink text-ink-foreground">
      <div className="grid gap-6 p-6 sm:grid-cols-[minmax(0,1fr)_140px] sm:items-center sm:p-8">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-foreground/65"><Send className="size-4" aria-hidden /> La selección continúa</p>
          <h2 id="comunidad-telegram" className="text-2xl font-extrabold sm:text-3xl">Tu próximo descubrimiento.<br /><span className="text-primary">También en Telegram.</span></h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-foreground/70">Fotos y enlaces de Hacoo y Yepexpress, directamente en nuestro canal.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="https://t.me/DealFactory4" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-4 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/85">Unirme al canal de Telegram <ArrowUpRight className="size-4" aria-hidden /></a>
            <a href="https://beacons.ai/dealfactory4" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-ink-foreground/25 px-5 text-sm font-bold text-ink-foreground hover:border-primary hover:text-primary"><BeaconsIcon className="size-4" />Beacons<ArrowUpRight className="size-4" aria-hidden /></a>
          </div>
          <Link to="/canal-telegram" className="mt-3 block w-fit py-2 text-xs font-semibold text-ink-foreground/70 underline underline-offset-4 hover:text-ink-foreground">Ver una muestra del canal</Link>
        </div>
        <Link to="/canal-telegram" aria-label="Ver el canal por dentro" className="hidden rotate-3 overflow-hidden rounded-xl border border-ink-foreground/20 sm:block"><img src={poster.url} alt="Muestra del canal con los nombres de marcas ocultos" loading="lazy" width={140} height={280} className="aspect-[1/2] w-full object-cover" /></Link>
      </div>
    </section>
  );
}