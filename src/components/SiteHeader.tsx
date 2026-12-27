import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ArrowUpRight, Heart } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { BeaconsIcon } from "@/components/BeaconsIcon";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const navLinkClass = "inline-flex min-h-11 items-center justify-center rounded-lg border-b-2 border-transparent px-3 py-2 font-bold transition-colors hover:bg-accent hover:text-primary focus-visible:outline-3 focus-visible:outline-ring";
/** Pages listed, in this order, in both the desktop bar and the mobile menu. */
const destinations = [
  { to: "/productos", label: "Productos" },
  { to: "/quienes-somos", label: "Quiénes somos" },
  { to: "/hacoo", label: "Hacoo" },
  { to: "/canal-telegram", label: "Canal de Telegram" },
  { to: "/guia-de-compra", label: "Guía de compra" },
] as const;
const activeNavProps = { className: "border-primary bg-accent text-primary" };

export function SiteHeader() {
  // The catalog link only helps inside a product page; on the catalog itself it
  // would just point at the page already open.
  const onCatalogHome = useRouterState({
    select: (state) => state.location.pathname === "/",
  });

  const favorites = useFavorites().slugs.length;

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto grid min-h-18 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:px-6 xl:flex xl:min-h-22 xl:justify-between">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="DealFactory4, inicio">
          <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">
            D4
          </span>
          <span className="font-display text-base font-bold tracking-tight sm:text-xl">DealFactory4</span>
        </Link>
        <div className="flex shrink-0 items-center gap-1 xl:hidden">
          <Link to="/productos" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-3 text-xs font-bold text-primary-foreground sm:text-sm"><span className="sm:hidden">Productos</span><span className="hidden sm:inline">Ver productos</span></Link>
          <a href="https://beacons.ai/dealfactory4" target="_blank" rel="noopener noreferrer" aria-label="Beacons" className="flex h-11 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-lg border bg-card hover:bg-accent hover:text-primary focus-visible:outline-3 focus-visible:outline-ring"><BeaconsIcon className="size-4" /><span className="text-[10px] font-bold leading-none">Beacons</span></a>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild><button type="button" aria-label="Abrir menú" className="grid size-11 place-items-center rounded-lg border bg-card hover:bg-accent focus-visible:outline-3 focus-visible:outline-ring"><Menu className="size-5" aria-hidden /></button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-xl p-2">
              {destinations.map((d) => (
                <DropdownMenuItem key={d.to} asChild><Link to={d.to} className="min-h-12 text-base font-semibold">{d.label}</Link></DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild><Link to="/favoritos" className="min-h-12 text-base font-semibold"><Heart className="size-4" aria-hidden />Favoritos{favorites > 0 && <span className="ml-auto rounded-full bg-primary px-2 text-xs font-bold text-primary-foreground">{favorites}</span>}</Link></DropdownMenuItem>
              {!onCatalogHome && <DropdownMenuItem asChild><Link to="/" className="min-h-12 text-base font-semibold">Catálogo</Link></DropdownMenuItem>}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <nav aria-label="Navegación principal" className="hidden min-w-0 items-center gap-1 text-base text-foreground xl:flex">
          {destinations.map((d) => (
            <Link key={d.to} to={d.to} activeProps={activeNavProps} className={navLinkClass}>
              {d.label}
            </Link>
          ))}
          <Link to="/favoritos" activeProps={activeNavProps} className={`${navLinkClass} gap-1.5`}>
            <Heart className="size-4" aria-hidden />
            Favoritos
            {favorites > 0 && <span className="rounded-full bg-primary px-2 text-xs font-bold text-primary-foreground">{favorites}</span>}
          </Link>
          <a href="https://beacons.ai/dealfactory4" target="_blank" rel="noopener noreferrer" className={`${navLinkClass} gap-1.5`}>
            <BeaconsIcon className="size-4" />
            Beacons
          </a>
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
        <div>
          <p className="font-display text-2xl font-extrabold">DealFactory4<span className="text-primary">.</span></p>
          <p className="mt-2 text-xs uppercase tracking-widest text-ink-foreground/60">Encuentra. Elige. Compra.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link to="/canal-telegram" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-foreground hover:text-primary">Nuestra selección en Telegram <ArrowUpRight className="size-4" aria-hidden /></Link>
            <a href="https://beacons.ai/dealfactory4" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-foreground hover:text-primary"><BeaconsIcon className="size-4" aria-hidden />Beacons</a>
          </div>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-foreground/65">
          DealFactory4 es un catálogo de enlaces. Las compras se realizan en las plataformas
          externas.
        </p>
      </div>
    </footer>
  );
}
