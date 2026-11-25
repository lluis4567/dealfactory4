<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Catalog data lives in the Supabase `products` table (one row per product page, one nullable `<platform>_url` column per platform) so admins can edit products in one place; pages read it only through `src/data/catalog.functions.ts`, and `rowToProduct` in `src/data/products.ts` is the single mapping from row to page data (platform order, DF14 rule).
- Visitors read only `published` products through a publishable-key server client; writes are admin-only via `has_role(auth.uid(), 'admin')` RLS.
- Product photos are CDN asset URLs stored in the row's `images` array (pointers kept under `src/assets/products/`); the first image of a product is its main photo, the rest form its gallery.
- Outbound platform links open in a new tab with `rel="noopener sponsored nofollow"` and must be stored verbatim (referral params intact).
- Categories live in the Supabase `categories` table (name + position) and `products.category` is a foreign key to `categories.name`, so admins pick from a fixed list in the table editor; the catalog dropdown lists every category, even empty ones, and name search/category filtering is pure client-side logic in `src/data/catalog-filter.ts` with state in the `q`/`categoria` URL params.
- Featured products: products.featured column drives the home «Destacados» section; related products come from relatedProducts() in src/data/catalog-filter.ts (pure, tested).
