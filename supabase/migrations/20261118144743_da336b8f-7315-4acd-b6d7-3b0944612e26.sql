REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

DROP POLICY "Anyone can read published products" ON public.products;
DROP POLICY "Admins can read all products" ON public.products;

CREATE POLICY "Visitors can read published products" ON public.products
  FOR SELECT TO anon USING (published = true);
CREATE POLICY "Signed-in users read published products, admins read all" ON public.products
  FOR SELECT TO authenticated USING (published = true OR public.has_role(auth.uid(), 'admin'));