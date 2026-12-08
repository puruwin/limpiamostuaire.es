// Envíos a IndexNow (docs/seo/indexnow.md), sin E/S para poder probarlos.
// scripts/indexnow.mjs hace las peticiones.

export const INDEXNOW_KEY = "cb7fb6c0428e2915a9da45321d64d381";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/** URL → lastmod ("" si no lleva) de un sitemap.xml. */
export function parseSitemap(xml: string): Map<string, string> {
  const urls = new Map<string, string>();
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(block!)?.[1]?.trim();
    if (!loc) continue;
    urls.set(
      loc,
      /<lastmod>([^<]+)<\/lastmod>/.exec(block!)?.[1]?.trim() ?? "",
    );
  }
  return urls;
}

/**
 * URLs nuevas o con otro lastmod en `after` respecto a `before`. Las que
 * desaparecen no se envían: la 404 (o la redirección) ya la verá el buscador.
 */
export function changedUrls(before: string, after: string): string[] {
  const old = parseSitemap(before);
  return [...parseSitemap(after)]
    .filter(([url, lastmod]) => old.get(url) !== lastmod)
    .map(([url]) => url);
}

/** Cuerpo del POST a IndexNow para las URLs de `site` (origen sin barra final). */
export function indexNowBody(site: string, urls: string[]) {
  const host = new URL(site).host;
  const foreign = urls.filter((url) => new URL(url).host !== host);
  if (foreign.length > 0) {
    throw new Error(`URLs de otro host: ${foreign.join(", ")}`);
  }
  return {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${site}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  };
}
