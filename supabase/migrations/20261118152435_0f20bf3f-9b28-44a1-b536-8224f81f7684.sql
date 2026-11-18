CREATE TABLE public.categories (
  name text PRIMARY KEY CHECK (btrim(name) <> ''),
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.categories TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT ALL ON public.categories TO service_role;

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read categories" ON public.categories
  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can create categories" ON public.categories
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update categories" ON public.categories
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete categories" ON public.categories
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.categories (name, position) VALUES
  ('Camisetas y tops', 1),
  ('Polos', 2),
  ('Camisas y blusas', 3),
  ('Sudaderas', 4),
  ('Jerséis y cárdigans', 5),
  ('Chaquetas, chalecos y abrigos', 6),
  ('Pantalones', 7),
  ('Vaqueros', 8),
  ('Shorts y bermudas', 9),
  ('Faldas', 10),
  ('Vestidos y monos', 11),
  ('Trajes y americanas', 12),
  ('Conjuntos y chándales', 13),
  ('Ropa deportiva', 14),
  ('Ropa de baño', 15),
  ('Ropa interior y calcetines', 16),
  ('Pijamas y ropa de casa', 17),
  ('Calzado', 18),
  ('Accesorios', 19);

UPDATE public.products SET category = 'Calzado' WHERE slug = 'zapatillas-varios-modelos';
UPDATE public.products SET category = 'Sudaderas' WHERE slug = 'sudadera-copenhagen';

ALTER TABLE public.products ALTER COLUMN category DROP DEFAULT;
ALTER TABLE public.products
  ADD CONSTRAINT products_category_fkey FOREIGN KEY (category)
  REFERENCES public.categories(name) ON UPDATE CASCADE ON DELETE RESTRICT;
CREATE INDEX products_category_idx ON public.products (category);