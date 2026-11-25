import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  // The catalog link only helps inside a product page; on the catalog itself it
  // would just point at the page already open.
  const onCatalogHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="DealFactory4, inicio">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
            D4
          </span>
          <span className="font-display text-lg font-bold tracking-tight">DealFactory4</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-muted-foreground">
          <Link to="/guia-de-compra" className="transition-colors hover:text-foreground">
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
    <footer className="mt-20 border-t">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground sm:px-6">
        <p>
          DealFactory4 es un catálogo de enlaces. Las compras se realizan en las plataformas
          externas.
        </p>
      </div>
    </footer>
  );
}
