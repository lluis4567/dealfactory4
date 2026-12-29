import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { catalogHead, sectionSearchValidator } from "@/data/catalog-sections";
import { isNewProduct, today } from "@/data/catalog-filter";
import { CatalogSection, SectionError, SectionNotFound } from "@/components/CatalogSection";
export const Route = createFileRoute("/novedades")({
  validateSearch: sectionSearchValidator,
  head: () => catalogHead("Novedades", "Descubre productos añadidos a DealFactory4 en los últimos 7 días. Filtra por categoría y plataforma."),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsQuery()), context.queryClient.ensureQueryData(categoriesQuery())]),
  errorComponent: SectionError, notFoundComponent: SectionNotFound, component: NewPage,
});
function NewPage() {
  const { data: all } = useSuspenseQuery(productsQuery()); const { data: categories } = useSuspenseQuery(categoriesQuery());
  const search = Route.useSearch(); const navigate = Route.useNavigate();
  return <CatalogSection title="Novedades" description="Las incorporaciones de los últimos 7 días, de más reciente a más antigua. Esta fecha indica cuándo se añadió el producto a la web, no su lanzamiento ni la fecha del mensaje en Telegram." products={all.filter((p) => isNewProduct(p, today()))} categories={categories} search={search} update={(next) => navigate({ search: next, replace: true, resetScroll: false })} />;
}
