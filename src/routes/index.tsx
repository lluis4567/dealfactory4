import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { Search, X } from "lucide-react";
import { z } from "zod";
import { ProductCard } from "@/components/ProductCard";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { categoriesWithProducts, filterProducts } from "@/data/catalog-filter";

const catalogSearchSchema = z.object({
  q: fallback(z.string(), "").optional(),
  categoria: fallback(z.string(), "").optional(),
});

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
  validateSearch: zodValidator(catalogSearchSchema),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(productsQuery()),
      context.queryClient.ensureQueryData(categoriesQuery()),
    ]),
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
  const { data: allCategories } = useSuspenseQuery(categoriesQuery());
  const search = Route.useSearch();
  const q = search.q ?? "";
  const categoria = search.categoria ?? "";
  const navigate = useNavigate({ from: "/" });

  const categories = categoriesWithProducts(allCategories, products);
  const activeCategory = categories.includes(categoria) ? categoria : "";
  const results = filterProducts(products, { query: q, category: activeCategory });
  const filtering = q.trim() !== "" || activeCategory !== "";

  // Empty values are dropped so the address stays clean ("/" instead of "/?q=").
  const setSearch = (next: { q?: string; categoria?: string }) =>
    navigate({
      search: (prev) => {
        const merged = { q: prev.q ?? "", categoria: prev.categoria ?? "", ...next };
        return {
          ...(merged.q ? { q: merged.q } : {}),
          ...(merged.categoria ? { categoria: merged.categoria } : {}),
        };
      },
      replace: true,
      resetScroll: false,
    });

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
        <div className="mb-6 flex flex-col gap-4">
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setSearch({ q: e.target.value })}
              placeholder="Buscar por nombre"
              aria-label="Buscar por nombre"
              autoComplete="off"
              className="search-input"
            />
            {q && (
              <button
                type="button"
                onClick={() => setSearch({ q: "" })}
                aria-label="Borrar búsqueda"
                className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {categories.length > 0 && (
            <div
              role="group"
              aria-label="Categorías"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {["", ...categories].map((c) => (
                <button
                  key={c || "todos"}
                  type="button"
                  aria-pressed={activeCategory === c}
                  onClick={() => setSearch({ categoria: c })}
                  className="category-chip"
                >
                  {c || "Todos"}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mb-5 flex items-baseline justify-between">
          <h2 id="productos" className="text-xl font-bold sm:text-2xl">
            {activeCategory || "Productos"}
          </h2>
          <span className="text-sm text-muted-foreground" aria-live="polite">
            {results.length} {results.length === 1 ? "producto" : "productos"}
          </span>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed px-6 py-14 text-center">
            <p className="font-display text-lg font-bold">No se encontraron productos</p>
            <button
              type="button"
              onClick={() => setSearch({ q: "", categoria: "" })}
              className="mt-3 text-sm font-semibold text-primary"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
            {!filtering && (
              <div className="hidden flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center sm:flex">
                <p className="font-display text-lg font-bold">Más productos muy pronto</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Estamos preparando nuevas fichas.
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
