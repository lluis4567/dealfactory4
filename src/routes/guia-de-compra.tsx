import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/guia-de-compra")({
  head: () => ({
    meta: [
      { title: "Guía de compra con agentes chinos · DealFactory4" },
      {
        name: "description",
        content: "Cómo comprar con Hipobuy, Oopbuy, GTBuy o USFans: tallas, envío, plazos y aduanas, paso a paso.",
      },
      { property: "og:title", content: "Guía de compra con agentes chinos · DealFactory4" },
      {
        property: "og:description",
        content: "Tallas, envío, plazos y aduanas explicados paso a paso.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GuidePage,
});

const STEPS = [
  {
    title: "1. Abre el producto en un agente",
    text: "En cada ficha pulsa «Ver en Hipobuy», «Ver en Oopbuy», «Ver en GTBuy» o «Ver en USFans». Crea tu cuenta en el agente que prefieras.",
  },
  {
    title: "2. Elige talla y color",
    text: "Las tallas asiáticas suelen ser más pequeñas: si dudas, coge una talla más. Revisa la tabla de medidas en centímetros de la tienda.",
  },
  {
    title: "3. Paga el producto",
    text: "Primero pagas solo el producto y el envío dentro de China hasta el almacén del agente.",
  },
  {
    title: "4. Revisa las fotos de control (QC)",
    text: "Cuando llega al almacén, el agente te enseña fotos reales. Si algo no te convence, puedes pedir cambio o devolución antes del envío.",
  },
  {
    title: "5. Envía el paquete a casa",
    text: "Junta varios productos en un paquete para ahorrar. Eliges la línea de envío y pagas este segundo pago según el peso.",
  },
];

const FAQ = [
  {
    q: "¿Cuánto tarda?",
    a: "Unos 3–7 días hasta el almacén y, normalmente, 1–3 semanas más hasta tu casa según la línea de envío.",
  },
  {
    q: "¿Y la aduana?",
    a: "Los envíos pueden pagar impuestos al entrar. Muchas líneas de envío los incluyen: compruébalo antes de pagar.",
  },
  {
    q: "¿Y Hacoo?",
    a: "Hacoo funciona como una tienda normal: compras desde su app y te llega a casa. Usa el código DF14 en tu primera compra desde el móvil con una cuenta nueva.",
  },
];

function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6">
      <section className="py-10 sm:py-14">
        <p className="eyebrow mb-3">Guía de compra</p>
        <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">
          Cómo comprar con un agente chino
        </h1>
        <p className="mt-4 text-muted-foreground">
          Un agente compra el producto en China por ti, lo revisa y te lo envía. Así funciona.
        </p>
      </section>

      <ol className="flex flex-col gap-4">
        {STEPS.map((s) => (
          <li key={s.title} className="rounded-2xl border bg-card p-5 shadow-card">
            <h2 className="text-lg font-bold">{s.title}</h2>
            <p className="mt-1 text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold">Preguntas frecuentes</h2>
        <div className="flex flex-col gap-5">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-bold">{f.q}</h3>
              <p className="mt-1 text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <Link to="/" className="mt-10 inline-block font-semibold text-primary">
        Ver el catálogo
      </Link>
    </main>
  );
}
