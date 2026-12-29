import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { productsQuery } from "@/data/catalog.functions";
import { filterProducts } from "@/data/catalog-filter";
import hacooCover from "@/assets/catalog/hacoo.webp.asset.json";
import yepexpressCover from "@/assets/catalog/yepexpress.webp.asset.json";
import agentsCover from "@/assets/catalog/agentes.webp.asset.json";
import { TelegramCommunity } from "@/components/TelegramCommunity";

export const Route = createFileRoute("/productos")({
  head: () => ({
    meta: [
      { title: "Productos Hacoo, Yepexpress y agentes chinos · DealFactory4" },
      {
        name: "description",
        content:
          "Elige tu catálogo: Hacoo, Yepexpress o agentes chinos. Fotos y enlaces para comprar en cada plataforma.",
      },
      { property: "og:title", content: "Productos Hacoo, Yepexpress y agentes chinos · DealFactory4" },
      {
        property: "og:description",
        content: "Tres catálogos: Hacoo, Yepexpress y agentes chinos. Elige dónde comprar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  errorComponent: ProductsError,
  notFoundComponent: () => <p className="p-10 text-center">No hay productos.</p>,
  component: ProductsPage,
});

function ProductsError() {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <h1 className="text-2xl font-bold">No se pudieron cargar los productos</h1>
      <button type="button" onClick={() => router.invalidate()} className="mt-4 font-semibold text-primary">
        Reintentar
      </button>
    </main>
  );
}

function ProductsPage() {
  const { data: products } = useSuspenseQuery(productsQuery());
  const count = (platform: "hacoo" | "agentes" | "yepexpress") =>
    filterProducts(products, { query: "", category: "", platform }).length;

  const covers = [
    {
      platform: "hacoo" as const,
      image: hacooCover.url,
      number: "01",
      title: "Productos Hacoo",
      detail: "Un único enlace por producto para comprarlo directamente en Hacoo, con el código DF14.",
      total: count("hacoo"),
    },
    {
      platform: "yepexpress" as const,
      image: yepexpressCover.url,
      number: "02",
      title: "Productos Yepexpress",
      detail: "Fotos y enlace directo a Yepexpress. Consulta el código DF14 y sus condiciones en cada ficha.",
      total: count("yepexpress"),
    },
    {
      platform: "agentes" as const,
      image: agentsCover.url,
      number: "03",
      title: "Productos de agentes chinos",
      detail: "Cada producto con sus enlaces de Hipobuy, Oopbuy, GTBuy y USFans: tú eliges el agente.",
      total: count("agentes"),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="eyebrow mb-2">Tres formas de comprar</p>
      <h1 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
        Elige tu catálogo<span className="text-primary">.</span>
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Los productos están separados según dónde se compran. Entra en el que te interese.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {covers.map((cover, index) => (
          <Link
            key={cover.platform}
            to="/"
            search={{ plataforma: cover.platform }}
            hash="productos"
            className="group relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-ink-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-ring sm:min-h-[500px]"
          >
            <img src={cover.image} alt="" width={828} height={1104} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-transparent" />
            <span aria-hidden className="absolute right-5 top-4 font-display text-4xl font-extrabold leading-none text-ink-foreground/60">
              {cover.number}
            </span>
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-foreground/80">
                {cover.total} {cover.total === 1 ? "producto" : "productos"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold uppercase leading-none">{cover.title}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-foreground/75">{cover.detail}</p>
              <span className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground">
                Ver productos <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Imágenes de ambiente. Las fotos de cada artículo están en su ficha.</p>
      <nav aria-label="Más formas de explorar" className="mt-8 grid gap-3 sm:grid-cols-3">
        {[{ to: "/categorias", title: "Por categoría", text: "Ve al tipo de prenda o accesorio que buscas." }, { to: "/colecciones", title: "Colecciones", text: "Selecciones por temática y plataformas." }, { to: "/novedades", title: "Novedades", text: "Lo añadido a la web en los últimos 7 días." }].map((item) => <Link key={item.to} to={item.to} className="rounded-xl border bg-card p-5 hover:border-primary"><h2 className="flex items-center justify-between gap-3 text-lg font-bold">{item.title}<ArrowUpRight className="size-5 text-primary" aria-hidden /></h2><p className="mt-2 text-sm text-muted-foreground">{item.text}</p></Link>)}
      </nav>
      <TelegramCommunity />
    </main>
  );
}
