import assert from "node:assert/strict";
import { test } from "node:test";
import {
  changedUrls,
  indexNowBody,
  INDEXNOW_KEY,
  parseSitemap,
} from "./indexnow.ts";

const sitemap = (urls: [string, string][]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      ([loc, lastmod]) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
    )
    .join("\n")}\n</urlset>`;

const a = "https://example.com/";
const b = "https://example.com/precios/";
const c = "https://example.com/en/";

test("lee loc y lastmod", () => {
  assert.deepEqual(
    [...parseSitemap(sitemap([[a, "2026-11-29"]]))],
    [[a, "2026-11-29"]],
  );
});

test("envía solo las nuevas y las que cambian de lastmod", () => {
  const before = sitemap([
    [a, "2026-11-29"],
    [b, "2026-11-29"],
  ]);
  const after = sitemap([
    [a, "2026-11-29"],
    [b, "2026-12-08"],
    [c, "2026-12-08"],
  ]);
  assert.deepEqual(changedUrls(before, after), [b, c]);
  assert.deepEqual(changedUrls(after, after), []);
});

test("sin sitemap anterior, todas", () => {
  assert.deepEqual(changedUrls("", sitemap([[a, "2026-11-29"]])), [a]);
});

test("cuerpo con host, clave y keyLocation", () => {
  assert.deepEqual(indexNowBody("https://example.com", [a]), {
    host: "example.com",
    key: INDEXNOW_KEY,
    keyLocation: `https://example.com/${INDEXNOW_KEY}.txt`,
    urlList: [a],
  });
  assert.throws(() =>
    indexNowBody("https://example.com", ["https://otro.es/"]),
  );
});
