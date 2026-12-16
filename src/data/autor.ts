import type { Locale } from "../i18n/locales.ts";

// Quién firma los artículos y guías (frontmatter `articulo`): la firma bajo la
// entradilla (src/templates/Pagina.astro) y el Person del JSON-LD
// (src/lib/structured-data.ts). Enlaza a su presentación en /sobre-nosotros/.
export const autor = {
  nombre: "David",
  puesto: {
    es: "Técnico de limpieza de aire acondicionado en Ti&Di",
    en: "Air conditioner cleaning technician at Ti&Di",
  } satisfies Record<Locale, string>,
  /** translationKey y ancla de su presentación. */
  pagina: "sobre-nosotros",
  ancla: "ti-di",
} as const;
