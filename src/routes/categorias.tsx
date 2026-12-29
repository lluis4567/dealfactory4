import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { catalogHead, categorySlug } from "@/data/catalog-sections";
import { SectionError, SectionNotFound } from "@/components/CatalogSection";
export const Route = createFileRoute("/categorias")({
  head: () => catalogHead("Categorías", "Explora las categorías de DealFactory4: calzado, ropa y accesorios con fotos y enlaces de compra."),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(categoriesQuery()), context.queryClient.ensureQueryData(productsQuery())]),
  errorComponent: SectionError, notFoundComponent: SectionNotFound, component: CategoriesPage,
});
function CategoriesPage() {
  const { data: categories } = useSuspenseQuery(categoriesQuery()); const { data: products } = useSuspenseQuery(productsQuery());
  return <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6"><Link to="/productos" className="inline-flex min-h-11 items-center text-sm font-bold hover:text-primary">Volver a Productos</Link><p className="eyebrow mb-3 mt-5">Encuentra tu próxima selección</p><h1 className="text-4xl font-extrabold uppercase sm:text-5xl">Categorías<span className="text-primary">.</span></h1><p className="mt-4 max-w-xl text-muted-foreground">Ve directamente al tipo de producto que buscas. Dentro puedes filtrar por plataforma.</p><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c) => <Link key={c} to="/categoria/$slug" params={{ slug: categorySlug(c) }} className="grid min-h-28 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary"><div><h2 className="text-lg font-bold">{c}</h2><p className="mt-2 text-xs text-muted-foreground">{products.filter((p) => p.category === c).length} productos</p></div><ArrowUpRight className="size-5 text-primary" aria-hidden /></Link>)}</div></main>;
}
