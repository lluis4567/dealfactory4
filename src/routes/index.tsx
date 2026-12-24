import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { ArrowDown, ArrowUpRight, Search, X } from "lucide-react";
import { z } from "zod";
import { DiscountTutorial } from "@/components/DiscountTutorial";
import { AgentRegistration } from "@/components/AgentRegistration";
import { ProductCard } from "@/components/ProductCard";
import { TelegramCommunity } from "@/components/TelegramCommunity";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { filterProducts, sortProducts, type CatalogPlatformFilter, type CatalogSort } from "@/data/catalog-filter";

const catalogSearchSchema = z.object({
  q: fallback(z.string(), "").optional(),
  categoria: fallback(z.string(), "").optional(),
  plataforma: fallback(z.string(), "").optional(),
  mostrar: fallback(z.number(), 0).optional(),
  orden: fallback(z.string(), "").optional(),
});

/** Cards shown at first and added by each «Ver más productos». */
const PAGE_SIZE = 48;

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
    plataforma === "agentes" || plataforma === "hacoo" || plataforma === "yepexpress"
      ? plataforma
      : "";
  const order: CatalogSort = search.orden === "nombre-asc" || search.orden === "nombre-desc" ? search.orden : "novedades";
  const results = sortProducts(filterProducts(products, {
    query: q,
    category: activeCategory,
    platform: activePlatform,
  }), order);
  const shown = Math.max(PAGE_SIZE, Math.floor(search.mostrar ?? 0));
  const visible = results.slice(0, shown);
  const filtering = q.trim() !== "" || activeCategory !== "" || activePlatform !== "";

  // Empty values are dropped so the address stays clean ("/" instead of "/?q=").
  const setSearch = (next: { q?: string; categoria?: string; plataforma?: string; orden?: string }) =>
    navigate({
      search: (prev) => {
        const merged = {
          q: prev.q ?? "",
          categoria: prev.categoria ?? "",
          plataforma: prev.plataforma ?? "",
          orden: prev.orden ?? "",
          ...next,
        };
        return {
          ...(merged.q ? { q: merged.q } : {}),
          ...(merged.categoria ? { categoria: merged.categoria } : {}),
          ...(merged.plataforma ? { plataforma: merged.plataforma } : {}),
          ...(merged.orden ? { orden: merged.orden } : {}),
        };
      },
      replace: true,
      resetScroll: false,
    });

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="catalog-intro relative my-4 overflow-hidden rounded-2xl bg-ink px-5 py-7 text-ink-foreground sm:my-6 sm:px-8 sm:py-9">
        <div className="relative z-10 max-w-3xl">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink-foreground/75">
            <span className="size-2 rounded-full bg-primary" /> Tu próxima selección
          </p>
          <h1 className="text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Tu estilo.<br />
            <span className="text-primary">Tú eliges dónde.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-foreground/70">
            Moda, calzado y accesorios. Descubre tu próxima selección y elige dónde comprarla.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link to="/" hash="productos" className="inline-flex min-h-12 items-center gap-8 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85">
              Explorar catálogo <ArrowDown className="size-4" aria-hidden />
            </Link>
            <Link to="/guia-de-compra" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-ink-foreground hover:text-primary">
              Cómo comprar <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
        <span aria-hidden className="absolute right-6 bottom-0 hidden select-none font-display text-[13rem] font-extrabold leading-none tracking-tighter text-ink-foreground/5 lg:block">04</span>
      </section>

      <DiscountTutorial />

      <div className="mb-8 grid grid-cols-3 gap-2 border-y py-3 sm:gap-4">
        {[
          ["01", "Encuentra tu estilo", "Explora y filtra el catálogo."],
          ["02", "Mira todos los detalles", "Fotos y plataformas en cada ficha."],
          ["03", "Compra donde prefieras", "Directamente en la plataforma."],
        ].map(([number, title, detail]) => (
          <div key={number} className="flex flex-col gap-1 px-1 py-1 sm:flex-row sm:items-center sm:gap-3 sm:px-3">
            <span className="font-display text-sm font-bold text-muted-foreground sm:text-xl">{number}</span>
            <div><p className="text-[11px] font-bold sm:text-sm">{title}</p><p className="mt-1 hidden text-xs text-muted-foreground sm:block">{detail}</p></div>
          </div>
        ))}
      </div>

      <section aria-labelledby="productos" className="scroll-mt-24">
        <div className="mb-6 border-b pb-5">
          <p className="eyebrow mb-2">Encuentra lo que buscas</p>
          <h2 id="productos" className="text-3xl font-extrabold uppercase sm:text-4xl">{activeCategory || "Productos"}<span className="text-primary">.</span></h2>
        </div>
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Categorías rápidas">
          {[
            ["Todo", ""], ["Calzado", "Calzado"], ["Camisetas", "Camisetas y tops"],
            ["Sudaderas", "Sudaderas"], ["Chaquetas", "Chaquetas, chalecos y abrigos"],
            ["Pantalones", "Pantalones"], ["Accesorios", "Accesorios"],
          ].map(([label, value]) => (
            <button
              key={label}
              type="button"
              aria-pressed={activeCategory === value}
              onClick={() => setSearch({ categoria: value ?? "" })}
              className={`min-h-11 rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-3 focus-visible:outline-ring ${activeCategory === value ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary hover:text-primary"}`}
            >{label}</button>
          ))}
        </div>
        <div className="mb-6 grid items-end gap-4 rounded-xl border bg-secondary/60 p-4 lg:grid-cols-[1fr_2.4fr]">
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

          <div className="grid gap-4 sm:grid-cols-3">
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
                <option value="yepexpress">Yepexpress</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="eyebrow">Ordenar por</span>
              <select
                value={order}
                onChange={(e) => setSearch({ orden: e.target.value })}
                className="search-input cursor-pointer px-4"
              >
                <option value="novedades">Novedades</option>
                <option value="nombre-asc">Nombre: A–Z</option>
                <option value="nombre-desc">Nombre: Z–A</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mb-5 flex items-baseline justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{filtering ? "Resultados de tu búsqueda" : "Todo el catálogo"}</p>
          <span className="text-sm text-muted-foreground" aria-live="polite">
            {results.length} {results.length === 1 ? "producto" : "productos"}
          </span>
        </div>
        {order === "novedades" && <p className="mb-5 text-xs text-muted-foreground">Novedades: los productos añadidos más recientemente a la web.</p>}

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
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
            {!filtering && visible.length === results.length && (
              <div className="hidden flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center sm:flex">
                <p className="font-display text-lg font-bold">Más productos muy pronto</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Estamos preparando nuevas fichas.
                </p>
              </div>
            )}
          </div>
        )}
        {visible.length < results.length && (
          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">
              Mostrando {visible.length} de {results.length} productos
            </p>
            <button
              type="button"
              onClick={() =>
                navigate({
                  search: (prev) => ({ ...prev, mostrar: shown + PAGE_SIZE }),
                  replace: true,
                  resetScroll: false,
                })
              }
              className="inline-flex min-h-12 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Ver más productos
            </button>
          </div>
        )}
      </section>

      <TelegramCommunity />
      <div className="mt-14 border-t pt-2"><AgentRegistration /></div>
    </main>
  );
}
