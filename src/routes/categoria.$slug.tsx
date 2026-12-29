import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { categoriesQuery, productsQuery } from "@/data/catalog.functions";
import { categorySlug, catalogHead, sectionSearchValidator } from "@/data/catalog-sections";
import { CatalogSection, SectionError, SectionNotFound } from "@/components/CatalogSection";
export const Route = createFileRoute("/categoria/$slug")({
  validateSearch: sectionSearchValidator,
  loader: async ({ context, params }) => {
    const [categories] = await Promise.all([context.queryClient.ensureQueryData(categoriesQuery()), context.queryClient.ensureQueryData(productsQuery())]);
    const category = categories.find((c) => categorySlug(c) === params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => catalogHead(loaderData?.category ?? "Categoría", `Explora ${loaderData?.category ?? "el catálogo"} en DealFactory4. Filtra por plataforma y consulta fotos y enlaces en cada ficha.`),
  errorComponent: SectionError, notFoundComponent: SectionNotFound, component: CategoryPage,
});
function CategoryPage() {
  const { category } = Route.useLoaderData();
  const { data: all } = useSuspenseQuery(productsQuery());
  const { data: categories } = useSuspenseQuery(categoriesQuery());
  const search = Route.useSearch(); const navigate = Route.useNavigate();
  return <CatalogSection title={category} description={`Explora ${category.toLocaleLowerCase("es")} y elige dónde comprar. Las fotos y los enlaces de cada producto están en su ficha; las opciones y condiciones se consultan en la plataforma.`} products={all.filter((p) => p.category === category)} categories={categories} fixedCategory search={search} update={(next) => navigate({ search: next, replace: true, resetScroll: false })} />;
}
