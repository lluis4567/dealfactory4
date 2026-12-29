import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { catalogHead, collections, collectionProducts, sectionSearchValidator } from "@/data/catalog-sections";
import { today } from "@/data/catalog-filter";
import { CatalogSection, SectionError, SectionNotFound } from "@/components/CatalogSection";
export const Route = createFileRoute("/coleccion/$slug")({
  validateSearch: sectionSearchValidator,
  loader: async ({ context, params }) => {
    const collection = collections.find((c) => c.slug === params.slug);
    if (!collection) throw notFound();
    await Promise.all([context.queryClient.ensureQueryData(productsQuery()), context.queryClient.ensureQueryData(categoriesQuery())]);
    return { collection };
  },
  head: ({ loaderData }) => catalogHead(loaderData?.collection.title ?? "Colección", loaderData?.collection.description ?? "Descubre las colecciones de DealFactory4."),
  errorComponent: SectionError, notFoundComponent: SectionNotFound, component: CollectionPage,
});
function CollectionPage() {
  const { collection } = Route.useLoaderData(); const { data: all } = useSuspenseQuery(productsQuery()); const { data: categories } = useSuspenseQuery(categoriesQuery());
  const search = Route.useSearch(); const navigate = Route.useNavigate();
  return <CatalogSection title={collection.title} description={collection.description} products={collectionProducts(all, collection.slug, today())} categories={categories} search={search} update={(next) => navigate({ search: next, replace: true, resetScroll: false })} />;
}
