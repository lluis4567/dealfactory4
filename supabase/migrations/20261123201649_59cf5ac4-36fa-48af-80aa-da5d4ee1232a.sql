INSERT INTO public.products (
  slug,
  title,
  category,
  summary,
  description,
  images,
  image_alts,
  hacoo_url,
  yepexpress_url,
  hipobuy_url,
  oopbuy_url,
  gtbuy_url,
  usfans_url,
  published,
  position
)
SELECT
  'adwysd-20-colores',
  'ADWYSD (+20 COLORS)',
  'Camisetas y tops',
  'Camiseta ADWYSD con más de 20 colores y diferentes estampados en el pecho.',
  'Camiseta ADWYSD disponible en varios colores y diseños. La selección incluye una versión blanca con estampado gráfico en el pecho y una versión negra con un detalle amarillo. Consulta los modelos disponibles en la plataforma que prefieras.',
  ARRAY[
    '/__l5e/assets-v1/5787b642-8cbe-4e0d-8c64-bc8859635a5f/adwysd-1.png',
    '/__l5e/assets-v1/5942105c-3510-4b34-baf1-021101946d90/adwysd-2.png'
  ]::text[],
  ARRAY[
    'Camiseta ADWYSD blanca con estampado gráfico en el pecho',
    'Camiseta ADWYSD negra con estampado amarillo en el pecho'
  ]::text[],
  NULL,
  NULL,
  'https://hipobuy.cn/789GjLZB',
  'https://oopbuy.cc/DWfwzoAd',
  'https://www.gtbuy.com/product/weidian/7568290871?originKeywordUrl=https%253A%252F%252Fshop1814947603.v.weidian.com%252Fitem.html%253FitemID%253D7568290871&goodsInviteCode=I99QDVTR9',
  'https://www.usfans.com/product/3/7568290871?ref=MZHXVR',
  TRUE,
  6
WHERE NOT EXISTS (
  SELECT 1 FROM public.products WHERE slug = 'adwysd-20-colores'
);