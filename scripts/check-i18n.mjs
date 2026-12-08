// Comprueba el idioma de cada página de dist/ (reglas en src/lib/i18n-check.ts):
// - El selector de idioma lleva a la página equivalente (la de su hreflang).
// - Ningún texto ni atributo legible en el otro idioma.
// lang, canonical y hreflang recíproco los comprueba check:seo.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { checkI18n } from "../src/lib/i18n-check.ts";
import { SITE } from "../src/lib/site.ts";

const pages = await Promise.all(
  (await readdir("dist", { recursive: true }))
    .map((file) => file.replace(/\\/g, "/"))
    .filter((file) => file.endsWith(".html"))
    .map(async (file) => ({
      file,
      html: await readFile(join("dist", file), "utf8"),
    })),
);

if (pages.length === 0) {
  console.error("No hay HTML en dist/. Ejecuta antes npm run build.");
  process.exit(1);
}

const errors = checkI18n(pages, SITE);
if (errors.length > 0) {
  console.error(`i18n: ${errors.length} problemas:`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log(
  `i18n: ${pages.length} páginas sin textos del otro idioma y con selector correcto.`,
);
