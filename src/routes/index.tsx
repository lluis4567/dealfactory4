import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { productsQuery } from "@/data/catalog.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DealFactory4 · Catálogo de productos y ofertas" },
      {
        name: "description",
        content:
          "Descubre productos seleccionados y ábrelos directamente en Hipobuy, Oopbuy, GTBuy, USFans y más plataformas.",
      },
      { property: "og:title", content: "DealFactory4 · Catálogo de productos y ofertas" },
      {
        property: "og:description",
        content: "Productos seleccionados con enlaces directos a las plataformas donde comprarlos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  errorComponent: CatalogError,
  notFoundComponent: () => <p className="p-10 text-center">No hay productos.</p>,
  component: Index,
});

function CatalogError() {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <h1 className="text-2xl font-bold">No se pudo cargar el catálogo</h1>
      <button
        type="button"
        onClick={() => router.invalidate()}
        className="mt-4 font-semibold text-primary"
      >
        Reintentar
      </button>
    </main>
  );
}

function Index() {
  const { data: products } = useSuspenseQuery(productsQuery());
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-10 sm:py-16">
        <p className="eyebrow mb-3">Catálogo</p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
          Encuentra el producto. <span className="text-primary">Elige dónde comprarlo.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
          Cada ficha reúne las fotos y los enlaces a las plataformas donde está disponible. La
          compra se hace en la plataforma que elijas.
        </p>
      </section>

      <section aria-labelledby="productos">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 id="productos" className="text-xl font-bold sm:text-2xl">
            Productos
          </h2>
          <span className="text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? "producto" : "productos"}
          </span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
          <div className="hidden flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center sm:flex">
            <p className="font-display text-lg font-bold">Más productos muy pronto</p>
            <p className="mt-1 text-sm text-muted-foreground">Estamos preparando nuevas fichas.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
