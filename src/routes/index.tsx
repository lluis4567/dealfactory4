import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { ArrowDown, ArrowUpRight, Search, X } from "lucide-react";
import { z } from "zod";
import portada from "@/assets/catalog/portada-urbana.webp.asset.json";
import { DiscountTutorial } from "@/components/DiscountTutorial";
import { AgentRegistration } from "@/components/AgentRegistration";
import { ProductCard } from "@/components/ProductCard";
import { TelegramCommunity } from "@/components/TelegramCommunity";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { filterProducts, hasActiveCatalogSearch, isNewProduct, sortProducts, today, type CatalogPlatformFilter, type CatalogSort } from "@/data/catalog-filter";

const catalogSearchSchema = z.object({
  q: fallback(z.string(), "").optional(),
  categoria: fallback(z.string(), "").optional(),
  plataforma: fallback(z.string(), "").optional(),
  mostrar: fallback(z.number(), 0).optional(),
  orden: fallback(z.string(), "").optional(),
  novedades: fallback(z.string(), "").optional(),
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
  const onlyNew = search.novedades === "si";
  const now = today();
  const results = sortProducts(
    filterProducts(products, { query: q, category: activeCategory, platform: activePlatform }).filter(
      (p) => !onlyNew || isNewProduct(p, now),
    ),
    order,
  );
  const platformTabs: { value: CatalogPlatformFilter; label: string }[] = [
    { value: "", label: "Todas" },
    { value: "hacoo", label: "Hacoo" },
    { value: "yepexpress", label: "Yepexpress" },
    { value: "agentes", label: "Agentes chinos" },
  ];
  const platformCount = (platform: CatalogPlatformFilter) =>
    filterProducts(products, { query: "", category: "", platform }).length;
  const shown = Math.max(PAGE_SIZE, Math.floor(search.mostrar ?? 0));
  const visible = results.slice(0, shown);
  const filtering = hasActiveCatalogSearch({ query: q, category: activeCategory, platform: activePlatform, onlyNew });

  // Empty values are dropped so the address stays clean ("/" instead of "/?q=").
  const setSearch = (next: { q?: string; categoria?: string; plataforma?: string; orden?: string; novedades?: string }) =>
    navigate({
      search: (prev) => {
        const merged = {
          q: prev.q ?? "",
          categoria: prev.categoria ?? "",
          plataforma: prev.plataforma ?? "",
          orden: prev.orden ?? "",
          novedades: prev.novedades ?? "",
          ...next,
        };
        return {
          ...(merged.q ? { q: merged.q } : {}),
          ...(merged.categoria ? { categoria: merged.categoria } : {}),
          ...(merged.plataforma ? { plataforma: merged.plataforma } : {}),
          ...(merged.orden ? { orden: merged.orden } : {}),
          ...(merged.novedades ? { novedades: merged.novedades } : {}),
        };
      },
      replace: true,
      resetScroll: false,
    });

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section aria-labelledby="portada-titulo" className="relative isolate my-4 overflow-hidden rounded-2xl bg-ink text-ink-foreground sm:my-6 sm:rounded-3xl">
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] md:items-center md:gap-6 md:py-7 md:pr-7 lg:gap-10 lg:py-8 lg:pr-8">
          <div className="relative z-10 flex flex-col justify-center px-6 pt-8 pb-7 sm:px-10 sm:py-12 md:py-2 md:pr-0">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-ink-foreground/70 sm:text-xs md:mb-4"><span className="h-px w-8 bg-primary" /> Moda. Calzado. Accesorios.</p>
            <h1 id="portada-titulo" className="text-[clamp(3rem,6.4vw,5.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em] md:text-[clamp(2.75rem,4.5vw,3.5rem)]">Tu estilo.<br /><span className="text-primary">Tus reglas.</span></h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-foreground/70 sm:text-base md:mt-4 md:text-sm">Encuentra tu próxima selección.<br />Tú eliges el producto y dónde comprarlo.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-5 md:gap-x-4">
              <Link to="/" hash="productos" className="inline-flex min-h-13 items-center gap-5 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-3 focus-visible:outline-ring">Buscar productos <ArrowDown className="size-4" aria-hidden /></Link>
              <Link to="/productos" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-ink-foreground hover:text-primary">Elegir catálogo <ArrowUpRight className="size-4" aria-hidden /></Link>
            </div>
            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.13em] text-ink-foreground/50 md:mt-4">Hacoo · Yepexpress · Agentes chinos</p>
          </div>
          <div className="relative min-h-[235px] overflow-hidden sm:min-h-[310px] md:h-[290px] md:min-h-0 md:rounded-xl lg:h-[310px]">
            <img src={portada.url} alt="Selección editorial de prendas y accesorios urbanos sin marcas" width={1152} height={1440} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[center_65%]" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/65 via-transparent to-transparent md:hidden" />
            <span aria-hidden className="absolute top-4 right-5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-foreground/70 sm:top-6 sm:right-7 md:hidden">DealFactory4 / Selección urbana</span>
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 sm:right-7 sm:bottom-7 sm:left-7 md:hidden"><p className="max-w-40 text-xs font-semibold leading-relaxed text-ink-foreground/80">Encuentra.<br />Elige. Compra.</p><span aria-hidden className="font-display text-6xl font-extrabold leading-none tracking-tighter text-ink-foreground/70 sm:text-7xl">04<span className="text-primary">.</span></span></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-ink-foreground/10 px-6 py-3 text-[10px] font-semibold text-ink-foreground/60 sm:px-10 sm:text-xs"><span>Un catálogo. Tú eliges dónde comprar.</span><span>Imagen de ambiente · Descubre los productos en sus fichas.</span></div>
      </section>

      <DiscountTutorial />

      <nav aria-label="Descubrir productos" className="mb-5 flex flex-wrap gap-x-5 text-sm font-bold">
        <Link to="/categorias" className="inline-flex min-h-11 items-center gap-2 hover:text-primary">Categorías <ArrowUpRight className="size-4" aria-hidden /></Link>
        <Link to="/colecciones" className="inline-flex min-h-11 items-center gap-2 hover:text-primary">Colecciones <ArrowUpRight className="size-4" aria-hidden /></Link>
        <Link to="/novedades" className="inline-flex min-h-11 items-center gap-2 hover:text-primary">Novedades <ArrowUpRight className="size-4" aria-hidden /></Link>
      </nav>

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
        <div role="group" aria-label="Dónde comprar" className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {platformTabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              aria-pressed={activePlatform === tab.value}
              onClick={() => setSearch({ plataforma: tab.value })}
              className={`flex min-h-14 min-w-0 flex-col items-start justify-center rounded-xl border-2 px-4 py-2 text-left transition-colors focus-visible:outline-3 focus-visible:outline-ring ${activePlatform === tab.value ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-primary"}`}
            >
              <span className="w-full truncate text-sm font-extrabold uppercase tracking-tight sm:text-base">{tab.label}</span>
              <span className={`text-xs ${activePlatform === tab.value ? "text-ink-foreground/70" : "text-muted-foreground"}`}>{platformCount(tab.value)} productos</span>
            </button>
          ))}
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
          <button
            type="button"
            aria-pressed={onlyNew}
            onClick={() => setSearch({ novedades: onlyNew ? "" : "si" })}
            className={`min-h-11 rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-3 focus-visible:outline-ring ${onlyNew ? "border-primary bg-primary text-primary-foreground" : "border-primary/50 bg-card text-primary hover:border-primary"}`}
          >Solo novedades</button>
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
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{filtering ? "Resultados de tu búsqueda" : "Busca en el catálogo"}</p>
          {filtering && (
            <span className="text-sm text-muted-foreground" aria-live="polite">
              {results.length} {results.length === 1 ? "producto" : "productos"}
            </span>
          )}
        </div>
        {filtering && <p className="mb-5 text-xs text-muted-foreground">«Nuevo»: productos añadidos a la web en los últimos 7 días.</p>}

        {!filtering ? (
          <div className="rounded-2xl border-2 border-dashed px-6 py-10 text-center">
            <p className="font-display text-lg font-bold">Busca para descubrir productos</p>
            <p className="mt-2 text-sm text-muted-foreground">Escribe un nombre o elige una plataforma o categoría para ver los resultados.</p>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed px-6 py-14 text-center">
            <p className="font-display text-lg font-bold">No se encontraron productos</p>
            <button
              type="button"
              onClick={() => setSearch({ q: "", categoria: "", plataforma: "", novedades: "" })}
              className="mt-3 text-sm font-semibold text-primary"
            >
              Borrar búsqueda y filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} isNew={isNewProduct(p, now)} />
            ))}
          </div>
        )}
        {filtering && visible.length < results.length && (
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

      <TelegramCommunity prominentBeacons />
      <div className="mt-14 border-t pt-2"><AgentRegistration /></div>
    </main>
  );
}
