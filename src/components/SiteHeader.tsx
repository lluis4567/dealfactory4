import { Link, useRouterState } from "@tanstack/react-router";

const navLinkClass = "inline-flex min-h-11 items-center justify-center rounded-lg border-b-2 border-transparent px-3 py-2 font-bold transition-colors hover:bg-accent hover:text-primary focus-visible:outline-3 focus-visible:outline-ring";
const activeNavProps = { className: "border-primary bg-accent text-primary" };

export function SiteHeader() {
  // The catalog link only helps inside a product page; on the catalog itself it
  // would just point at the page already open.
  const onCatalogHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 xl:min-h-24 xl:flex-row xl:items-center xl:justify-between">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="DealFactory4, inicio">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
            D4
          </span>
          <span className="font-display text-xl font-bold tracking-tight">DealFactory4</span>
        </Link>
        <nav aria-label="Navegación principal" className="flex min-w-0 flex-wrap items-center gap-1 text-base text-foreground sm:text-lg">
          <Link to="/productos" activeProps={activeNavProps} className={navLinkClass}>
            Productos
          </Link>
          <Link to="/quienes-somos" activeProps={activeNavProps} className={navLinkClass}>
            Quiénes somos
          </Link>
          <Link to="/hacoo" activeProps={activeNavProps} className={navLinkClass}>
            Hacoo
          </Link>
          <Link to="/canal-telegram" activeProps={activeNavProps} className={navLinkClass}>
            Canal de Telegram
          </Link>
          <Link to="/guia-de-compra" activeProps={activeNavProps} className={navLinkClass}>
            Guía de compra
          </Link>
          {!onCatalogHome && (
            <Link to="/" className={navLinkClass}>
              Catálogo
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6">
        <div><p className="font-display text-2xl font-extrabold">DealFactory4<span className="text-primary">.</span></p><p className="mt-2 text-xs uppercase tracking-widest text-ink-foreground/60">Encuentra. Elige. Compra.</p></div>
        <p className="max-w-md text-sm leading-relaxed text-ink-foreground/65">
          DealFactory4 es un catálogo de enlaces. Las compras se realizan en las plataformas
          externas.
        </p>
      </div>
    </footer>
  );
}
