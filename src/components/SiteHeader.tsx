import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  // The catalog link only helps inside a product page; on the catalog itself it
  // would just point at the page already open.
  const onCatalogHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 lg:h-20 lg:flex-row lg:items-center lg:justify-between lg:py-0">
        <Link to="/" className="flex items-center gap-2" aria-label="DealFactory4, inicio">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
            D4
          </span>
          <span className="font-display text-lg font-bold tracking-tight">DealFactory4</span>
        </Link>
        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-4 gap-y-3 text-xs font-medium text-muted-foreground sm:gap-x-5 sm:text-sm">
          <Link to="/productos" activeProps={{ className: "text-primary" }} className="font-bold transition-colors hover:text-primary">
            Productos
          </Link>
          <Link to="/quienes-somos" activeProps={{ className: "text-primary" }} className="transition-colors hover:text-primary">
            Quiénes somos
          </Link>
          <Link to="/hacoo" activeProps={{ className: "text-primary" }} className="transition-colors hover:text-primary">
            Hacoo
          </Link>
          <Link to="/canal-telegram" activeProps={{ className: "text-primary" }} className="font-bold transition-colors hover:text-primary">
            Canal de Telegram
          </Link>
          <Link to="/guia-de-compra" activeProps={{ className: "text-primary" }} className="transition-colors hover:text-primary">
            Guía de compra
          </Link>
          {!onCatalogHome && (
            <Link to="/" className="transition-colors hover:text-foreground">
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
