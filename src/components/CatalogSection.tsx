import { Link, useRouter } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { isNewProduct, today } from "@/data/catalog-filter";
import { sectionResults, type SectionSearch } from "@/data/catalog-sections";
import type { Product } from "@/data/products";

export function SectionError() {
  const router = useRouter();
  return <main className="mx-auto max-w-6xl px-4 py-16 text-center"><h1 className="text-2xl font-bold">No se pudo cargar esta selección</h1><button onClick={() => router.invalidate()} className="mt-4 min-h-11 font-bold text-primary">Reintentar</button></main>;
}
export function SectionNotFound() {
  return <main className="mx-auto max-w-6xl px-4 py-16"><h1 className="text-2xl font-bold">Selección no encontrada</h1><Link to="/productos" className="mt-4 inline-flex min-h-11 items-center text-primary">Ver productos</Link></main>;
}
export function CatalogSection({ title, description, products, categories, search, update, fixedCategory = false }: { title: string; description: string; products: Product[]; categories: string[]; search: SectionSearch; update: (value: SectionSearch) => void; fixedCategory?: boolean }) {
  const results = sectionResults(products, { ...search, ...(fixedCategory ? { categoria: "" } : {}) });
  const shown = Number.isFinite(search.mostrar) ? Math.max(48, Math.floor(search.mostrar ?? 48)) : 48;
  const set = (value: SectionSearch) => update({ ...search, ...value, mostrar: 48 });
  const now = today();
  return <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
    <nav aria-label="Explorar catálogo" className="mb-8 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold"><Link to="/productos" className="inline-flex min-h-11 items-center hover:text-primary">Productos</Link><Link to="/categorias" className="inline-flex min-h-11 items-center hover:text-primary">Categorías</Link><Link to="/colecciones" className="inline-flex min-h-11 items-center hover:text-primary">Colecciones</Link><Link to="/novedades" className="inline-flex min-h-11 items-center hover:text-primary">Novedades</Link></nav>
    <p className="eyebrow mb-3">Tu selección, a tu manera</p><h1 className="text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">{title}<span className="text-primary">.</span></h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
    <Link to="/guia-de-compra" className="mt-3 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4 hover:text-primary">Cómo comprar y qué revisar</Link>
    <div className={`my-6 grid gap-4 rounded-xl border bg-secondary/60 p-4 sm:grid-cols-2 ${fixedCategory ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      <label className="flex flex-col gap-2 text-xs font-bold">Buscar por nombre<input type="search" className="search-input" value={search.q ?? ""} onChange={(e) => set({ q: e.target.value })} placeholder="Buscar por nombre" /></label>
      {!fixedCategory && <label className="flex flex-col gap-2 text-xs font-bold">Categoría<select className="search-input px-3" value={search.categoria ?? ""} onChange={(e) => set({ categoria: e.target.value })}><option value="">Todas</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>}
      <label className="flex flex-col gap-2 text-xs font-bold">Plataforma<select className="search-input px-3" value={search.plataforma ?? ""} onChange={(e) => set({ plataforma: e.target.value })}><option value="">Todas</option><option value="hacoo">Hacoo</option><option value="yepexpress">Yepexpress</option><option value="agentes">Agentes chinos</option></select></label>
      <label className="flex flex-col gap-2 text-xs font-bold">Ordenar por<select className="search-input px-3" value={search.orden ?? "novedades"} onChange={(e) => set({ orden: e.target.value })}><option value="novedades">Novedades</option><option value="nombre-asc">Nombre: A–Z</option><option value="nombre-desc">Nombre: Z–A</option></select></label>
    </div>
    <p role="status" className="mb-5 text-sm text-muted-foreground">{results.length} {results.length === 1 ? "producto" : "productos"}</p>
    {results.length ? <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">{results.slice(0, shown).map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 2} isNew={isNewProduct(p, now)} />)}</div> : <div className="rounded-xl border-2 border-dashed p-10 text-center"><h2 className="font-bold">No se encontraron productos</h2><p className="mt-2 text-sm text-muted-foreground">Prueba otra búsqueda o vuelve a esta selección más adelante.</p><button className="mt-4 min-h-11 font-bold text-primary" onClick={() => update({})}>Borrar búsqueda y filtros</button></div>}
    {shown < results.length && <div className="mt-8 text-center"><p className="mb-3 text-sm text-muted-foreground">Mostrando {Math.min(shown, results.length)} de {results.length} productos</p><button className="min-h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground" onClick={() => update({ ...search, mostrar: shown + 48 })}>Ver más productos</button></div>}
  </main>;
}
