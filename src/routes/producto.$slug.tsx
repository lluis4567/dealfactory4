import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ChevronRight, Send } from "lucide-react";
import { PlatformLinks } from "@/components/PlatformLinks";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";
import { ProductShare } from "@/components/ProductShare";
import { productQuery, productsQuery } from "@/data/catalog.functions";
import { categorySlug } from "@/data/catalog-sections";
import { isNewProduct, today } from "@/data/catalog-filter";
import { catalogDate, samePlatformProducts, similarProducts } from "@/data/product-discovery";
import { getPromoCode, PLATFORMS, PROMO_NOTE } from "@/data/products";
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
  const related = similarProducts(all, product);
  const platformRelated = samePlatformProducts(all, product, related);
  const added = catalogDate(product.createdAt);
  const promo = getPromoCode(product);
  const now = today();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:pb-0">
      <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><p className="truncate text-sm font-bold">{product.title}</p><a href="#comprar-producto" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground" onClick={() => document.getElementById("comprar-producto")?.focus({ preventScroll: true })}>Dónde comprar <ArrowUpRight className="size-4" aria-hidden /></a></div>
      </div>
      <nav aria-label="Ruta del producto" className="mt-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
          <li><Link to="/" className="hover:text-primary">Inicio</Link></li>
          <li aria-hidden><ChevronRight className="size-4" /></li>
          <li><Link to="/categoria/$slug" params={{ slug: categorySlug(product.category) }} className="font-semibold hover:text-primary">{product.category}</Link></li>
          <li aria-hidden><ChevronRight className="size-4" /></li>
          <li aria-current="page" className="text-foreground">{product.title}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <ProductGallery key={product.slug} images={product.images} />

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
          <div id="comprar-producto" className="scroll-mt-28" tabIndex={-1}><PlatformLinks product={product} /></div>
          <section aria-label="Detalles del producto" className="border-t pt-5">
            <h2 className="mb-3 text-lg font-bold">Los detalles</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
            <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 rounded-xl bg-secondary/50 p-4 text-xs sm:text-sm">
              <dt className="text-muted-foreground">Categoría</dt><dd><Link to="/categoria/$slug" params={{ slug: categorySlug(product.category) }} className="font-semibold underline underline-offset-4 hover:text-primary">{product.category}</Link></dd>
              <dt className="text-muted-foreground">Disponible en</dt><dd className="font-semibold">{product.links.map((l) => PLATFORMS[l.platform].name).join(" · ")}</dd>
              <dt className="text-muted-foreground">Fotos</dt><dd>{product.images.length}</dd>
              {added && <><dt className="text-muted-foreground">Añadido a la web</dt><dd>{added}</dd></>}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">El precio, las tallas, los colores y la disponibilidad se consultan en la plataforma. DealFactory4 reúne enlaces; no vende ni gestiona los pedidos.</p>
          </section>
          <div className="rounded-xl bg-secondary/60 p-4">
            <h2 className="mb-4 text-lg font-bold">Cómo comprar este producto</h2>
            <ol className="space-y-4 text-sm">
              {[
                ["Abre la plataforma", "Elige uno de los botones «Ver en» de arriba para consultar el producto en la plataforma correspondiente."],
                ["Comprueba tu elección", "Revisa las fotos, el modelo, el color, las medidas o guía de tallas y las opiniones disponibles."],
                ["Revisa antes de pagar", `Comprueba el precio final, el envío y las devoluciones.${promo ? ` Si cumples las condiciones, aplica ${promo} en Hacoo o Yepexpress.` : " El registro en agentes y sus códigos no son un descuento de compra."}`],
              ].map(([title, text], i) => <li key={title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3"><span className="grid size-7 place-items-center rounded-full bg-background font-bold text-primary">{i + 1}</span><div><p className="font-bold">{title}</p><p className="mt-1 leading-relaxed text-muted-foreground">{text}</p></div></li>)}
            </ol>
            {promo && <p className="mt-4 text-xs text-muted-foreground">{PROMO_NOTE}.</p>}
            <Link to="/guia-de-compra" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-primary">Ver la guía de compra <ArrowUpRight className="size-4" aria-hidden /></Link>
          </div>
          <ProductShare product={product} />
          <section aria-labelledby="dudas-compra" className="border-t pt-5">
            <h2 id="dudas-compra" className="mb-3 text-lg font-bold">Dudas rápidas</h2>
            <details className="border-b py-3"><summary className="cursor-pointer text-sm font-semibold">¿Dónde veo el precio y las tallas?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">En la plataforma a la que te lleva el botón «Ver en». Allí puedes consultar las opciones disponibles y las condiciones actuales antes de pagar.</p></details>
            <details className="border-b py-3"><summary className="cursor-pointer text-sm font-semibold">¿Qué hago si el enlace ya no está disponible?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Prueba otra plataforma de esta ficha, si aparece, o explora los productos parecidos. Los enlaces y la disponibilidad pueden cambiar.</p></details>
            <details className="py-3"><summary className="cursor-pointer text-sm font-semibold">¿Quién gestiona el envío y las devoluciones?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">La plataforma donde realizas la compra. DealFactory4 comparte enlaces y no tramita pagos, envíos ni devoluciones.</p></details>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="eyebrow mb-2 text-muted-foreground">Sigue descubriendo</p><h2 id="relacionados" className="border-l-4 border-primary pl-4 text-2xl font-extrabold sm:text-3xl">Más productos parecidos</h2><p className="mt-2 text-sm text-muted-foreground">Más opciones de {product.category.toLocaleLowerCase("es")}.</p></div><Link to="/categoria/$slug" params={{ slug: categorySlug(product.category) }} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:text-primary">Ver toda la categoría <ArrowUpRight className="size-4" aria-hidden /></Link></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} isNew={isNewProduct(p, now)} />
            ))}
          </div>
        </section>
      )}

      {platformRelated.length > 0 && <section aria-labelledby="misma-plataforma" className="mt-12"><h2 id="misma-plataforma" className="mb-2 text-2xl font-extrabold sm:text-3xl">En las mismas plataformas</h2><p className="mb-6 text-sm text-muted-foreground">Otros productos con al menos una plataforma de compra en común, sin repetir los de arriba.</p><div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{platformRelated.map((p) => <ProductCard key={p.slug} product={p} isNew={isNewProduct(p, now)} />)}</div></section>}

      <section aria-labelledby="novedades-telegram" className="mt-12 rounded-2xl bg-ink p-6 text-ink-foreground sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8"><div><p className="eyebrow mb-3 flex items-center gap-2 text-primary"><Send className="size-4" aria-hidden /> La selección continúa</p><h2 id="novedades-telegram" className="text-2xl font-extrabold">Tu próximo descubrimiento, en Telegram.</h2><p className="mt-2 max-w-xl text-sm text-ink-foreground/70">Fotos y enlaces de Hacoo y Yepexpress en nuestro canal. Únete para seguir descubriendo productos.</p></div><a href="https://t.me/DealFactory4" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 shrink-0 items-center gap-3 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/85 sm:mt-0">Unirme al canal <ArrowUpRight className="size-4" aria-hidden /></a></section>
      <Link to="/categoria/$slug" params={{ slug: categorySlug(product.category) }} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" aria-hidden /> Seguir explorando {product.category.toLocaleLowerCase("es")}</Link>
    </main>
  );
}
