/** Link previews need an absolute address, so only a full https photo is offered. */
export function productShareImage(images: { src: string }[]): string | null {
  const first = images[0]?.src ?? "";
  return first.startsWith("https://") ? first : null;
}

/** Share only the public product page, never the visitor's current query/session. */
export function productShareLinks(origin: string, slug: string, title: string) {
  const url = new URL(`/producto/${encodeURIComponent(slug)}`, origin).href;
  return {
    url,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} · DealFactory4\n${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`${title} · DealFactory4`)}`,
  };
}