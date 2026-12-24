import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { PRODUCT_COLUMNS, PRODUCT_LIST_COLUMNS, rowToProduct, type Product, type ProductRow } from "@/data/products";

/** Public read-only client: RLS only lets it see published products. */
function publicClient() {
  const url: string | undefined =
    process.env["SUPABASE_URL"] ?? import.meta.env["VITE_SUPABASE_URL"];
  const key: string | undefined =
    process.env["SUPABASE_PUBLISHABLE_KEY"] ?? import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Falta la configuración de Supabase");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export const listProducts = createServerFn({ method: "GET" }).handler(
  async (): Promise<Product[]> => {
    // The API returns at most 1000 rows per request, so read the catalog in pages.
    const client = publicClient();
    const pageSize = 1000;
    const rows: Omit<ProductRow, "description">[] = [];
    for (let from = 0; ; from += pageSize) {
      const { data, error } = await client
        .from("products")
        .select(PRODUCT_LIST_COLUMNS)
        .eq("published", true)
        .order("position")
        .order("created_at")
        .order("slug")
        .range(from, from + pageSize - 1)
        .overrideTypes<Omit<ProductRow, "description">[], { merge: false }>();
      if (error) throw new Error(`No se pudo cargar el catálogo: ${error.message}`);
      rows.push(...data);
      if (data.length < pageSize) break;
    }
    return rows.map((row) => rowToProduct({ ...row, description: "" }));
  },
);

export const getProductBySlug = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => ({ slug: String(input.slug) }))
  .handler(async ({ data }): Promise<Product | null> => {
    const { data: row, error } = await publicClient()
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("published", true)
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(`No se pudo cargar el producto: ${error.message}`);
    return row ? rowToProduct(row) : null;
  });

export const listCategories = createServerFn({ method: "GET" }).handler(
  async (): Promise<string[]> => {
    const { data, error } = await publicClient()
      .from("categories")
      .select("name")
      .order("position")
      .order("name");
    if (error) throw new Error(`No se pudieron cargar las categorías: ${error.message}`);
    return data.map((c) => c.name);
  },
);

export const categoriesQuery = () =>
  queryOptions({ queryKey: ["categories"], queryFn: () => listCategories() });

export const productsQuery = () =>
  queryOptions({ queryKey: ["products"], queryFn: () => listProducts() });

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: ["products", slug],
    queryFn: () => getProductBySlug({ data: { slug } }),
  });
