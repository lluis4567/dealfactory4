-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Shared updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Catalog: one row per product page, one link column per platform
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL,
  category text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  images text[] NOT NULL DEFAULT '{}',
  image_alts text[] NOT NULL DEFAULT '{}',
  hacoo_url text,
  yepexpress_url text,
  hipobuy_url text,
  oopbuy_url text,
  gtbuy_url text,
  usfans_url text,
  published boolean NOT NULL DEFAULT false,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published products" ON public.products
  FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "Admins can read all products" ON public.products
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can create products" ON public.products
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update products" ON public.products
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete products" ON public.products
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Validation: tidy empty links, and a published page needs a photo and a platform
CREATE OR REPLACE FUNCTION public.validate_product()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.hacoo_url := NULLIF(btrim(NEW.hacoo_url), '');
  NEW.yepexpress_url := NULLIF(btrim(NEW.yepexpress_url), '');
  NEW.hipobuy_url := NULLIF(btrim(NEW.hipobuy_url), '');
  NEW.oopbuy_url := NULLIF(btrim(NEW.oopbuy_url), '');
  NEW.gtbuy_url := NULLIF(btrim(NEW.gtbuy_url), '');
  NEW.usfans_url := NULLIF(btrim(NEW.usfans_url), '');

  IF NEW.published THEN
    IF coalesce(array_length(NEW.images, 1), 0) = 0 THEN
      RAISE EXCEPTION 'Un producto publicado necesita al menos una foto';
    END IF;
    IF NEW.hacoo_url IS NULL AND NEW.yepexpress_url IS NULL AND NEW.hipobuy_url IS NULL
       AND NEW.oopbuy_url IS NULL AND NEW.gtbuy_url IS NULL AND NEW.usfans_url IS NULL THEN
      RAISE EXCEPTION 'Un producto publicado necesita al menos un enlace a una plataforma';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_product_before_write
  BEFORE INSERT OR UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.validate_product();

-- The two products already on the site
INSERT INTO public.products
  (slug, title, category, summary, description, images, image_alts,
   hipobuy_url, oopbuy_url, gtbuy_url, usfans_url, hacoo_url, published, position)
VALUES
  (
    'zapatillas-varios-modelos',
    'Zapatillas · varios modelos',
    'Calzado',
    'Cuatro combinaciones de color: blanco y negro, dorado, negro total y monograma.',
    'Zapatillas de estilo running con suela gruesa y logotipo lateral. Disponibles en varios modelos y colores; elige el tuyo en la plataforma que prefieras.',
    ARRAY[
      '/__l5e/assets-v1/2575a7be-00e9-41fe-a10a-e34305a8e7b7/zapatillas-blanco-negro.jpg',
      '/__l5e/assets-v1/c94a3da8-ddfa-4a05-954c-10d0eb355018/zapatillas-dorado.jpg',
      '/__l5e/assets-v1/b4284026-1b46-472a-8c87-253770892b65/zapatillas-negro.jpg',
      '/__l5e/assets-v1/5e4aea98-ef1b-4ad4-b9e6-6c43313b2adf/zapatillas-monograma.jpg'
    ],
    ARRAY[
      'Zapatillas blancas con detalles negros, vista lateral',
      'Zapatillas blancas con detalles dorados y plateados',
      'Zapatillas negras de malla con suela gris',
      'Zapatillas blancas con monograma y detalles negros'
    ],
    'https://hipobuy.com/product/weidian/7790155488?inviteCode=D22ASII6V',
    'https://oopbuy.com/product/2/7790155488?inviteCode=4VU2L6Z4L',
    'https://gtbuy.com/product/WEIDIAN/7790155488?inviteCode=I99QDVTR9',
    'https://www.usfans.com/product/3/7790155488?ref=MZHXVR',
    NULL,
    true,
    1
  ),
  (
    'sudadera-copenhagen',
    'SUDADERA COPENHAGEN',
    'Ropa',
    'Sudadera con capucha color ciruela, corte holgado y estampado «Copenhagen» en la espalda.',
    'Sudadera de punto grueso con capucha, hombro caído y puños y bajo acanalados. En la parte trasera lleva el nombre de Copenhague en grande, junto a «Nørrebro 2010», «SCANDINAVIAN DEPT.» y el lema «Creativity never asks for permission.».',
    ARRAY['/__l5e/assets-v1/719a39f5-c113-46fe-8191-621fc424248d/sudadera-copenhagen-1.jpg'],
    ARRAY['Sudadera color ciruela, vista trasera, con capucha y estampado «Copenhagen» en la espalda'],
    NULL, NULL, NULL, NULL,
    'https://c.onlyaff.app/eipMC5',
    true,
    2
  );