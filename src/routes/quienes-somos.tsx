import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AgentRegistration } from "@/components/AgentRegistration";
import { COMMISSION_NOTICE, PROMO_CODE, PROMO_NOTE } from "@/data/products";

export const Route = createFileRoute("/quienes-somos")({
  head: () => ({ meta: [
    { title: "Quiénes somos · DealFactory4" },
    { name: "description", content: "Conoce DealFactory4: selección de productos, enlaces a plataformas y códigos de registro." },
    { property: "og:title", content: "Quiénes somos · DealFactory4" },
    { property: "og:description", content: "Encuentra productos, elige tu plataforma y conoce nuestros códigos." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="catalog-intro my-6 rounded-2xl bg-ink px-6 py-10 text-ink-foreground sm:px-10 sm:py-14">
        <p className="eyebrow mb-4 text-primary">Quiénes somos</p>
        <h1 className="max-w-3xl text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-6xl">Tu estilo.<br /><span className="text-primary">Nuestra selección.</span></h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-ink-foreground/75">En DealFactory4 compartimos productos de moda, calzado y accesorios para que encuentres lo que te gusta y elijas dónde comprarlo.</p>
      </section>
      <section className="grid gap-6 py-6 sm:grid-cols-2">
        <div className="rounded-2xl border-t-4 border-primary bg-card p-6 shadow-card">
          <h2 className="text-2xl font-extrabold">Qué hacemos</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">Reunimos fotos y enlaces en un catálogo. Puedes explorar cada ficha, comparar las plataformas disponibles y abrir el enlace del producto que te interese.</p>
        </div>
        <div className="rounded-2xl border bg-card p-6">
          <h2 className="text-2xl font-extrabold">Dónde compras</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">No vendemos ni cobramos pedidos en esta web. La compra se realiza en Hacoo, Yepexpress o en el agente chino que elijas. Revisa allí las condiciones antes de pagar.</p>
          <p className="mt-4 text-xs text-muted-foreground">{COMMISSION_NOTICE}.</p>
        </div>
      </section>
      <section className="my-6 rounded-2xl border bg-secondary/60 p-6">
        <p className="eyebrow mb-2">Hacoo y Yepexpress</p>
        <h2 className="text-2xl font-extrabold">Nuestro código: <span className="font-mono text-primary">{PROMO_CODE}</span></h2>
        <p className="mt-3 text-sm text-muted-foreground">{PROMO_NOTE}. Comprueba las condiciones al aplicarlo.</p>
        <Link to="/hacoo" className="mt-5 inline-flex items-center gap-2 font-bold text-primary">Cómo comprar en Hacoo <ArrowUpRight className="size-4" aria-hidden /></Link>
      </section>
      <AgentRegistration />
      <Link to="/" className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-primary px-5 font-bold text-primary-foreground">Explorar catálogo <ArrowUpRight className="size-4" aria-hidden /></Link>
    </main>
  );
}