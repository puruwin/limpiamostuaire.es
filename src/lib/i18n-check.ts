import type { Locale } from "../i18n/locales.ts";
import { decode, localeOf, parsePage, tags, urlPath } from "./seo-check.ts";
import type { HtmlFile } from "./seo-check.ts";

// Reglas de npm run check:i18n (scripts/check-i18n.mjs) sobre el HTML de dist/.
// check:seo ya cubre lang, canonical y hreflang recíproco; aquí va lo que le
// falta a M4.2:
// - El selector de idioma enlaza con la página equivalente (la misma URL que
//   su <link rel="alternate" hreflang>), y la del idioma actual, a sí misma.
// - Ningún texto visible ni atributo legible (alt, title, aria-label,
//   placeholder, description) en el otro idioma. Se detecta por palabras
//   funcionales: un fragmento con dos o más del otro idioma y menos del suyo
//   se marca. Lo que lleva su propio lang (el nombre de cada idioma en el
//   selector) se salta.

/** Palabras funcionales que casi solo aparecen en cada idioma. */
const STOPWORDS: Record<Locale, Set<string>> = {
  es: new Set(
    "el la los las del al de y o en con sin para por que como su sus tu tus nuestro nuestra nuestros nuestras es son está están una unos unas este esta estos estas lo le les nos se más pero muy también cuando donde hasta desde sobre entre te ya".split(
      " ",
    ),
  ),
  en: new Set(
    "the and or of in with without for to that as your our we you is are was be this these those it its from by on at more but very also when where until about between can will".split(
      " ",
    ),
  ),
};

/**
 * Nombres propios que se escriben igual en los dos idiomas: la marca, la
 * empresa y los municipios. Se quitan antes de contar palabras.
 */
export const PROPER_NOUNS = [
  "Limpiamos tu aire",
  "Ti&Di",
  "Comunidad Valenciana",
  "La Nucía",
  "l'Alfàs del Pi",
  "L'Alfàs del Pi",
  "Alfaz del Pi",
  "Vila Joiosa",
  "La Vila Joiosa",
  "Villajoyosa",
];

const other = (locale: Locale): Locale => (locale === "es" ? "en" : "es");

/** Cuenta palabras funcionales de cada idioma en un texto. */
export function countStopwords(text: string): Record<Locale, number> {
  let clean = text;
  for (const noun of PROPER_NOUNS) clean = clean.split(noun).join(" ");
  const words = clean.toLowerCase().match(/[\p{L}']+/gu) ?? [];
  return {
    es: words.filter((w) => STOPWORDS.es.has(w)).length,
    en: words.filter((w) => STOPWORDS.en.has(w)).length,
  };
}

/** ¿El texto parece escrito en el otro idioma? */
export function looksForeign(text: string, locale: Locale): boolean {
  const counts = countStopwords(text);
  const foreign = counts[other(locale)];
  return foreign >= 2 && foreign > counts[locale];
}

/** Atributos que alguien lee (o escucha con un lector de pantalla). */
const READABLE_ATTRS = ["alt", "title", "aria-label", "placeholder"];

/**
 * Fragmentos legibles del cuerpo: el texto entre etiquetas y los atributos
 * legibles. Sin <script>, <style>, <svg> ni elementos con lang propio.
 */
export function readableFragments(html: string): string[] {
  let body = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(html)?.[1] ?? html;
  body = body
    .replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
  // Elementos con lang propio (no anidan otros con lang en este sitio).
  body = body.replace(
    /<([a-z][a-z0-9]*)\b[^>]*\slang="[^"]*"[^>]*>[\s\S]*?<\/\1>/gi,
    " ",
  );

  const fragments: string[] = [];
  for (const [tag] of body.matchAll(/<[a-z][^>]*>/gi)) {
    for (const [, name, value] of tag.matchAll(
      /\s([a-z][a-z0-9-]*)="([^"]*)"/gi,
    )) {
      if (READABLE_ATTRS.includes(name!.toLowerCase()) && value) {
        fragments.push(decode(value));
      }
    }
  }
  // Texto de bloque: se unen los fragmentos inline (<a>, <strong>…) del mismo
  // párrafo para no partir frases.
  const text = body
    .replace(/<\/?(a|strong|em|b|i|span|abbr|small|br|wbr|code)\b[^>]*>/gi, "")
    .split(/<[^>]*>/);
  for (const piece of text) {
    const clean = decode(piece).replace(/\s+/g, " ").trim();
    if (clean) fragments.push(clean);
  }
  return fragments;
}

/** Errores de idioma de una página; vacía si está bien. */
export function checkPageLanguage(page: HtmlFile): string[] {
  const locale = localeOf(urlPath(page.file));
  const head = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(page.html)?.[1] ?? "";
  const parsed = parsePage(page.html);
  const errors: string[] = [];

  const candidates = [
    ...parsed.titles,
    ...parsed.descriptions,
    ...tags(head, "meta")
      .filter((m) =>
        /^(og|twitter):(title|description|image:alt)$/.test(
          m.get("property") ?? m.get("name") ?? "",
        ),
      )
      .map((m) => m.get("content") ?? ""),
    ...readableFragments(page.html),
  ];
  for (const text of new Set(candidates)) {
    if (looksForeign(text, locale)) {
      errors.push(
        `texto en ${other(locale)} en una página en ${locale}: «${text.slice(0, 80)}»`,
      );
    }
  }
  return errors;
}

/** Errores del selector de idioma de una página con URL propia. */
export function checkSwitcher(page: HtmlFile, site: string): string[] {
  const parsed = parsePage(page.html);
  if (parsed.alternates.length === 0) return [];
  const url = `${site}${urlPath(page.file)}`;
  const errors: string[] = [];
  const switcher = parsed.links.filter(
    (l) => l.hreflang && l.hreflang !== "x-default",
  );
  if (switcher.length === 0) errors.push("sin selector de idioma.");

  for (const { href, hreflang } of switcher) {
    const absolute = new URL(href, url).href;
    const alternate = parsed.alternates.find((a) => a.hreflang === hreflang);
    if (alternate === undefined) {
      errors.push(
        `el selector enlaza ${hreflang} (${href}), pero no hay hreflang="${hreflang}" en el <head>.`,
      );
    } else if (absolute !== alternate.href) {
      errors.push(
        `el selector lleva ${hreflang} a ${href}; la página equivalente es ${alternate.href}.`,
      );
    }
  }
  const locale = localeOf(urlPath(page.file));
  for (const { hreflang } of parsed.alternates) {
    if (hreflang === "x-default" || hreflang === locale) continue;
    if (!switcher.some((l) => l.hreflang === hreflang)) {
      errors.push(`hay versión ${hreflang} y el selector no la ofrece.`);
    }
  }
  return errors;
}

export function checkI18n(pages: HtmlFile[], site: string): string[] {
  return pages.flatMap((page) =>
    [...checkPageLanguage(page), ...checkSwitcher(page, site)].map(
      (message) => `${page.file}: ${message}`,
    ),
  );
}
