import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { DiscountTutorial } from "@/components/DiscountTutorial";
import { PROMO_CODE, PROMO_NOTE } from "@/data/products";

export const Route = createFileRoute("/hacoo")({
  head: () => ({ meta: [
    { title: "Cómo comprar en Hacoo · DealFactory4" },
    { name: "description", content: "Guía básica para comprar en Hacoo, tutorial del código DF14 y acceso al canal de DealFactory4." },
    { property: "og:title", content: "Cómo comprar en Hacoo · DealFactory4" },
    { property: "og:description", content: "Aprende los pasos básicos, revisa las condiciones y descubre nuestro canal." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: HacooPage,
});

function HacooPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-10 sm:py-14">
        <p className="eyebrow mb-3">Hacoo · Guía básica</p>
        <h1 className="text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">Elige tu producto.<br /><span className="text-primary">Compra en Hacoo.</span></h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Aquí encuentras los productos; el pedido y el pago se completan en la plataforma, no en DealFactory4.</p>
      </section>
      <DiscountTutorial />
      <section aria-labelledby="pasos-hacoo">
        <h2 id="pasos-hacoo" className="mb-6 text-3xl font-extrabold">Cómo empezar<span className="text-primary">.</span></h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Encuentra lo que te gusta", "Explora el catálogo o nuestro canal de Telegram y abre el enlace del producto."],
            ["02", "Revisa antes de elegir", "Comprueba en Hacoo las fotos, medidas, talla, color y disponibilidad. No elijas solo por la talla habitual."],
            ["03", "Confirma tu pedido", "Revisa el importe total y las condiciones de envío y devolución antes de completar el pago en la plataforma."],
          ].map(([number, title, text]) => (
            <li key={number} className="rounded-2xl border-t-4 border-primary bg-card p-6 shadow-card">
              <span className="font-display text-3xl font-extrabold text-primary">{number}</span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="my-10 rounded-2xl border bg-secondary/60 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold">Reglas básicas antes de comprar</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Comprueba siempre el precio final, los gastos de envío y los plazos que indique la plataforma.</li>
          <li>Consulta las condiciones de devolución y guarda la confirmación de tu pedido.</li>
          <li>Los precios y la disponibilidad pueden cambiar; la información final es la que aparece al comprar.</li>
          <li>Código <strong className="text-primary">{PROMO_CODE}</strong>: {PROMO_NOTE.toLowerCase()}. Comprueba que se aplica antes de pagar.</li>
        </ul>
      </section>
      <section className="rounded-2xl bg-ink p-6 text-ink-foreground sm:p-8">
        <p className="eyebrow mb-3 text-primary">Sigue descubriendo</p>
        <h2 className="text-3xl font-extrabold">Los productos también están en Telegram.</h2>
        <p className="mt-3 max-w-xl text-ink-foreground/70">Mira una muestra de nuestro canal y únete para consultar los productos y sus enlaces.</p>
        <Link to="/canal-telegram" className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-lg bg-primary px-5 font-bold text-primary-foreground">Ver el canal y el vídeo <ArrowUpRight className="size-5" aria-hidden /></Link>
      </section>
    </main>
  );
}