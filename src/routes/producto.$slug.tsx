import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PlatformLinks } from "@/components/PlatformLinks";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";
import { ProductShare } from "@/components/ProductShare";
import { productQuery, productsQuery } from "@/data/catalog.functions";
import { isNewProduct, relatedProducts, today } from "@/data/catalog-filter";
import { productShareImage } from "@/data/product-sharing";
import { FavoriteButton } from "@/components/FavoriteButton";

export const Route = createFileRoute("/producto/$slug")({
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!product) throw notFound();
    await context.queryClient.ensureQueryData(productsQuery());
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) {
      return { meta: [{ title: "Producto no encontrado · DealFactory4" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${p.title} · DealFactory4`;
    const image = productShareImage(p.images);
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "product" },
        { property: "og:site_name", content: "DealFactory4" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: p.summary },
        ...(image
          ? [
              { property: "og:image", content: image },
              { property: "og:image:alt", content: p.title },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
    };
  },
  notFoundComponent: () => (
    <main className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <h1 className="text-3xl font-bold">Producto no encontrado</h1>
      <Link to="/" className="mt-4 inline-block font-semibold text-primary">
        Volver al catálogo
      </Link>
    </main>
  ),
  errorComponent: ProductError,
  component: ProductPage,
});

function ProductError() {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <h1 className="text-2xl font-bold">No se pudo cargar el producto</h1>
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

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { data: all } = useSuspenseQuery(productsQuery());
  if (!product) return null;
  const related = relatedProducts(all, product);
  const now = today();

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Catálogo
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <ProductGallery images={product.images} />

        <div className="flex min-w-0 flex-col gap-7 rounded-2xl border bg-card p-5 sm:p-7 lg:sticky lg:top-28 lg:self-start">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-muted-foreground">{product.category}</p>
            <h1 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">{product.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
          </div>
          <FavoriteButton
            slug={product.slug}
            title={product.title}
            withLabel
            className="-mt-2 min-h-11 self-start rounded-lg border bg-card px-4 text-sm font-semibold hover:border-primary hover:text-primary"
          />
          <PlatformLinks product={product} />
          <section aria-label="Detalles del producto" className="border-t pt-5">
            <h2 className="mb-3 text-lg font-bold">Los detalles</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
          </section>
          <div className="rounded-xl bg-secondary/60 p-4">
            <h2 className="mb-3 text-lg font-bold">Antes de comprar</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Comprueba las medidas o la guía de tallas de la plataforma.</li>
              <li>Elige el modelo y el color exactos antes de pagar.</li>
              <li>Revisa el precio final, el envío y las condiciones de devolución.</li>
            </ul>
          </div>
          <ProductShare product={product} />
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="mt-16">
          <h2 id="relacionados" className="mb-6 border-l-4 border-primary pl-4 text-2xl font-extrabold sm:text-3xl">
            También te puede interesar
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} isNew={isNewProduct(p, now)} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
