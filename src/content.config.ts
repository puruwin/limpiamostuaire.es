import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { locales } from "./i18n/locales.ts";
import { temasGuia } from "./lib/guias.ts";

// Una página = un Markdown (.md, o .mdx si usa bloques) por idioma en
// src/content/pages/<locale>/.
// La ruta dinámica src/pages/[...path].astro las genera todas.
const pages = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/pages",
    // id = ruta del fichero sin extensión ("es/inicio"). Por defecto glob usaría el campo
    // `slug`, que se repite entre idiomas ("" en las dos homes).
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ""),
  }),
  schema: z.object({
    locale: z.enum(locales),
    /** Igual en las versiones de una misma página en cada idioma (hreflang). */
    translationKey: z.string().min(1),
    /** Ruta sin prefijo de idioma ni barras: "" para la home, "precios", "zonas/benidorm". */
    slug: z.string().regex(/^([a-z0-9-]+(\/[a-z0-9-]+)*)?$/, {
      message:
        'minúsculas, cifras y guiones separados por "/", sin barras al principio ni al final',
    }),
    /** Tal cual en <title> y og:title, sin sufijo de marca. check:seo lo vuelve a medir en dist/. */
    title: z
      .string()
      .trim()
      .min(1)
      .max(60, { message: "como mucho 60 caracteres (Google corta el resto)" }),
    description: z.string().trim().min(1).max(155, {
      message: "como mucho 155 caracteres (Google corta el resto)",
    }),
    h1: z.string().trim().min(1),
    /** Entradilla bajo el H1 (plantillas home y pagina). */
    lead: z.string().trim().min(1).optional(),
    template: z.enum(["basica", "home", "pagina", "operador", "legal"]),
    /**
     * Cabecera de la plantilla pagina (DESIGN.md#tono-por-cliente): «oscuro»,
     * gris de Ti&Di, para negocios; sin valor, blanca.
     */
    tono: z.enum(["claro", "oscuro"]).default("claro"),
    /** «Desde» y botones en la cabecera de la plantilla pagina. */
    precio: z.enum(["vivienda", "negocio"]).optional(),
    /** Un borrador se genera en staging y provisional; en producción rompe el build. */
    draft: z.boolean().default(false),
    updated: z.coerce.date(),
    /**
     * Artículo del blog o guía (docs/seo/blog.md): firma de David y fecha
     * bajo la entradilla, y un Article en el JSON-LD con datePublished
     * (`publicado`) y dateModified (`updated`).
     */
    articulo: z
      .object({
        publicado: z.coerce.date(),
        /**
         * Grupo en la página «Guías» (bloque <Guias tema>), que las recoge
         * solas: «problema» si parte de un síntoma; el resto, «cuidado».
         */
        tema: z.enum(temasGuia).default("cuidado"),
      })
      .optional(),
    /**
     * Imagen al compartir (og:image) en lugar de /og.png: 1200×630 en
     * public/og/<idioma>/, generada por scripts/generar-og.py, con lo importante en el cuadrado central de 630 px, que es
     * lo que enseñan las miniaturas de WhatsApp. check:seo comprueba que
     * exista en dist/.
     */
    image: z
      .object({
        src: z.string().regex(/^\/og\/(es|en)\/[a-z0-9-]+\.jpg$/, {
          message: 'una ruta como "/og/es/precios.jpg"',
        }),
        alt: z.string().trim().min(1),
      })
      .optional(),
  }),
});

export const collections = { pages };
