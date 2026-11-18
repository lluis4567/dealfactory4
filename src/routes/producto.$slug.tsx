import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PlatformLinks } from "@/components/PlatformLinks";
import { ProductGallery } from "@/components/ProductGallery";
import { productQuery } from "@/data/catalog.functions";

export const Route = createFileRoute("/producto/$slug")({
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) {
      return { meta: [{ title: "Producto no encontrado · DealFactory4" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${p.title} · DealFactory4`;
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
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
  if (!product) return null;

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Catálogo
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <ProductGallery images={product.images} />

        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="eyebrow mb-2">{product.category}</p>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{product.title}</h1>
            <p className="mt-3 text-muted-foreground">{product.description}</p>
          </div>
          <PlatformLinks product={product} />
        </div>
      </div>
    </main>
  );
}
