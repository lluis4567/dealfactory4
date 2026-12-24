import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useHydrated, useRouter } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { productsQuery } from "@/data/catalog.functions";
import { isNewProduct, today } from "@/data/catalog-filter";
import { favoriteProducts } from "@/data/favorites";
import { useFavorites } from "@/hooks/use-favorites";

export const Route = createFileRoute("/favoritos")({
  head: () => ({
    meta: [
      { title: "Mis favoritos · DealFactory4" },
      { name: "description", content: "Los productos que has guardado en DealFactory4 para verlos más tarde." },
      { property: "og:title", content: "Mis favoritos · DealFactory4" },
      { property: "og:description", content: "Guarda productos del catálogo y vuelve a ellos cuando quieras." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  errorComponent: FavoritesError,
  notFoundComponent: () => <p className="p-10 text-center">No hay productos.</p>,
  component: FavoritesPage,
});

function FavoritesError() {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <h1 className="text-2xl font-bold">No se pudieron cargar tus favoritos</h1>
      <button type="button" onClick={() => router.invalidate()} className="mt-4 font-semibold text-primary">
        Reintentar
      </button>
    </main>
  );
}

function FavoritesPage() {
  const { data: products } = useSuspenseQuery(productsQuery());
  const { slugs } = useFavorites();
  const hydrated = useHydrated();
  const saved = favoriteProducts(products, slugs);
  const now = today();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="eyebrow mb-2">Tu selección</p>
      <h1 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl">
        Mis favoritos<span className="text-primary">.</span>
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Se guardan en este dispositivo, sin necesidad de registrarte.
      </p>

      {!hydrated ? (
        <p className="mt-10 text-sm text-muted-foreground">Cargando tus favoritos…</p>
      ) : saved.length === 0 ? (
        <div className="mt-8 rounded-2xl border-2 border-dashed px-6 py-14 text-center">
          <Heart aria-hidden className="mx-auto size-8 text-muted-foreground" />
          <p className="mt-3 font-display text-lg font-bold">Todavía no has guardado nada</p>
          <p className="mt-1 text-sm text-muted-foreground">Pulsa el corazón de cualquier producto para tenerlo aquí.</p>
          <Link to="/" hash="productos" className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85">
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-8 mb-5 text-sm text-muted-foreground" aria-live="polite">
            {saved.length} {saved.length === 1 ? "producto guardado" : "productos guardados"}
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {saved.map((p) => (
              <ProductCard key={p.slug} product={p} isNew={isNewProduct(p, now)} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
