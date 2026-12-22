import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { Search, X } from "lucide-react";
import { z } from "zod";
import { DiscountTutorial } from "@/components/DiscountTutorial";
import { AgentRegistration } from "@/components/AgentRegistration";
import { ProductCard } from "@/components/ProductCard";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { filterProducts, type CatalogPlatformFilter } from "@/data/catalog-filter";

const catalogSearchSchema = z.object({
  q: fallback(z.string(), "").optional(),
  categoria: fallback(z.string(), "").optional(),
  plataforma: fallback(z.string(), "").optional(),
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
  const plataforma = search.plataforma ?? "";
  const navigate = useNavigate({ from: "/" });

  const categories = allCategories;
  const activeCategory = categories.includes(categoria) ? categoria : "";
  const activePlatform: CatalogPlatformFilter =
    plataforma === "agentes" || plataforma === "hacoo" ? plataforma : "";
  const results = filterProducts(products, {
    query: q,
    category: activeCategory,
    platform: activePlatform,
  });
  const filtering = q.trim() !== "" || activeCategory !== "" || activePlatform !== "";

  // Empty values are dropped so the address stays clean ("/" instead of "/?q=").
  const setSearch = (next: { q?: string; categoria?: string; plataforma?: string }) =>
    navigate({
      search: (prev) => {
        const merged = {
          q: prev.q ?? "",
          categoria: prev.categoria ?? "",
          plataforma: prev.plataforma ?? "",
          ...next,
        };
        return {
          ...(merged.q ? { q: merged.q } : {}),
          ...(merged.categoria ? { categoria: merged.categoria } : {}),
          ...(merged.plataforma ? { plataforma: merged.plataforma } : {}),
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

      {!filtering && products.some((p) => p.featured) && (
        <section aria-labelledby="destacados" className="mb-12">
          <p className="eyebrow mb-2">Lo más buscado</p>
          <h2 id="destacados" className="mb-5 text-xl font-bold sm:text-2xl">
            Destacados
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((p) => p.featured)
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </div>
        </section>
      )}

      <DiscountTutorial />

      <AgentRegistration />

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

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="eyebrow">Categoría</span>
              <select
                value={activeCategory}
                onChange={(e) => setSearch({ categoria: e.target.value })}
                className="search-input cursor-pointer px-4"
              >
                <option value="">Todos</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="eyebrow">Plataforma</span>
              <select
                aria-label="Plataforma"
                value={activePlatform}
                onChange={(e) => setSearch({ plataforma: e.target.value })}
                className="search-input cursor-pointer px-4"
              >
                <option value="">Todos</option>
                <option value="agentes">Agentes chinos</option>
                <option value="hacoo">Hacoo</option>
              </select>
            </label>
          </div>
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
              onClick={() => setSearch({ q: "", categoria: "", plataforma: "" })}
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
