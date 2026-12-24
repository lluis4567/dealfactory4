import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { productsQuery } from "@/data/catalog.functions";
import { filterProducts } from "@/data/catalog-filter";

export const Route = createFileRoute("/productos")({
  head: () => ({
    meta: [
      { title: "Productos Hacoo y de agentes chinos · DealFactory4" },
      {
        name: "description",
        content:
          "Elige cómo quieres comprar: productos con enlace de Hacoo o productos con los enlaces de los cuatro agentes chinos.",
      },
      { property: "og:title", content: "Productos Hacoo y de agentes chinos · DealFactory4" },
      {
        property: "og:description",
        content: "Dos catálogos: productos de Hacoo y productos de agentes chinos.",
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
  const yepexpress = count("yepexpress");

  const covers = [
    {
      platform: "hacoo" as const,
      number: "01",
      title: "Productos Hacoo",
      detail: "Un único enlace por producto para comprarlo directamente en Hacoo, con el código DF14.",
      total: count("hacoo"),
    },
    {
      platform: "agentes" as const,
      number: "02",
      title: "Productos de agentes chinos",
      detail: "Cada producto con sus enlaces de Hipobuy, Oopbuy, GTBuy y USFans: tú eliges el agente.",
      total: count("agentes"),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="eyebrow mb-2">Dos formas de comprar</p>
      <h1 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
        Elige tu catálogo<span className="text-primary">.</span>
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Los productos están separados según dónde se compran. Entra en el que te interese.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {covers.map((cover) => (
          <Link
            key={cover.platform}
            to="/"
            search={{ plataforma: cover.platform }}
            hash="productos"
            className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl border-t-4 border-t-primary catalog-intro bg-ink p-6 text-ink-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-ring sm:min-h-96 sm:p-8"
          >
            <span aria-hidden className="absolute right-5 top-3 font-display text-8xl font-extrabold leading-none text-ink-foreground/15">
              {cover.number}
            </span>
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {cover.total} {cover.total === 1 ? "producto" : "productos"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold uppercase leading-none sm:text-4xl">{cover.title}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-foreground/75">{cover.detail}</p>
              <span className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground">
                Ver productos <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {yepexpress > 0 && (
        <p className="mt-6 text-sm text-muted-foreground">
          También tenemos {yepexpress} productos que se compran en Yepexpress.{" "}
          <Link to="/" search={{ plataforma: "yepexpress" }} hash="productos" className="font-semibold text-primary">
            Ver productos Yepexpress
          </Link>
        </p>
      )}
    </main>
  );
}
