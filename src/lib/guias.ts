import type { Locale } from "../i18n/locales.ts";
import { pagePath, type PageEntry } from "./pages.ts";

// Guías de la página «Guías» (bloque <Guias>). Aquí, sin astro:content, para
// poder probarlo.

/** Valores de `articulo.tema` en el frontmatter (src/content.config.ts). */
export const temasGuia = ["problema", "cuidado"] as const;

export type TemaGuia = (typeof temasGuia)[number];

export type GuiaEntry = PageEntry & {
  data: {
    h1: string;
    description: string;
    articulo?: { publicado: Date; tema: TemaGuia } | undefined;
  };
};

/**
 * Artículos de `locale` con ese tema, del más antiguo al más nuevo. A igual
 * fecha, por translationKey, para que el orden sea el mismo en cada idioma.
 */
export function guiasPorTema(
  entries: GuiaEntry[],
  locale: Locale,
  tema: TemaGuia,
): { key: string; url: string; h1: string; description: string }[] {
  return entries
    .flatMap(({ data }) =>
      data.locale === locale && data.articulo?.tema === tema
        ? [{ ...data, publicado: data.articulo.publicado.getTime() }]
        : [],
    )
    .sort(
      (a, b) =>
        a.publicado - b.publicado ||
        (a.translationKey < b.translationKey ? -1 : 1),
    )
    .map(({ translationKey, slug, h1, description }) => ({
      key: translationKey,
      url: pagePath(locale, slug),
      h1,
      description,
    }));
}
