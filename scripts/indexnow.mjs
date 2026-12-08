// Avisa a IndexNow (Bing, Copilot, Yandex…) de URLs nuevas o cambiadas.
// Reglas y cuándo enviar en docs/seo/indexnow.md; lógica en src/lib/indexnow.ts.
//
//   node scripts/indexnow.mjs --todas                    todas las del sitemap publicado
//   node scripts/indexnow.mjs --cambios antes.xml dist/sitemap.xml
//                                                        solo nuevas o con otro lastmod
//
// Sin URLs que enviar, no hace nada. Sale con error si IndexNow no responde
// 200 o 202.
import { readFile } from "node:fs/promises";
import {
  changedUrls,
  INDEXNOW_ENDPOINT,
  indexNowBody,
  parseSitemap,
} from "../src/lib/indexnow.ts";
import { SITE } from "../src/lib/site.ts";

const [mode, before, after] = process.argv.slice(2);
let urls;
if (mode === "--todas") {
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) {
    console.error(
      `IndexNow: ${SITE}/sitemap.xml respondió ${response.status}.`,
    );
    process.exit(1);
  }
  urls = [...parseSitemap(await response.text()).keys()];
} else if (mode === "--cambios" && before && after) {
  urls = changedUrls(
    await readFile(before, "utf8").catch(() => ""),
    await readFile(after, "utf8"),
  );
} else {
  console.error(
    "Uso: indexnow.mjs --todas | --cambios <sitemap-antes.xml> <sitemap-después.xml>",
  );
  process.exit(2);
}

if (urls.length === 0) {
  console.log("IndexNow: ninguna URL nueva o cambiada.");
  process.exit(0);
}

const response = await fetch(INDEXNOW_ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(indexNowBody(SITE, urls)),
});
console.log(`IndexNow: ${urls.length} URLs → ${response.status}`);
for (const url of urls) console.log(`  ${url}`);
if (response.status !== 200 && response.status !== 202) process.exit(1);
