import { Link, useRouterState } from "@tanstack/react-router";

export function SiteHeader() {
  // The catalog link only helps inside a product page; on the catalog itself it
  // would just point at the page already open.
  const onCatalogHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="DealFactory4, inicio">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
            D4
          </span>
          <span className="font-display text-lg font-bold tracking-tight">DealFactory4</span>
        </Link>
        <nav className="flex items-center gap-4 text-xs sm:gap-5 sm:text-sm font-medium text-muted-foreground">
          <Link to="/guia-de-compra" className="rounded-lg border border-border px-3 py-2.5 transition-colors hover:border-primary hover:text-primary">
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
