import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkI18n,
  countStopwords,
  looksForeign,
  readableFragments,
} from "./i18n-check.ts";

const site = "https://example.com";

function page(
  lang: "es" | "en",
  body: string,
  switcher: [string, string][] = [
    ["es", "/precios/"],
    ["en", "/en/prices/"],
  ],
) {
  const self = lang === "es" ? "/precios/" : "/en/prices/";
  return {
    file: lang === "es" ? "precios/index.html" : "en/prices/index.html",
    html: `<!doctype html><html lang="${lang}"><head>
<title>${lang === "es" ? "Precios" : "Prices"}</title>
<link rel="canonical" href="${site}${self}">
<link rel="alternate" hreflang="es" href="${site}/precios/">
<link rel="alternate" hreflang="en" href="${site}/en/prices/">
<link rel="alternate" hreflang="x-default" href="${site}/precios/">
</head><body><nav>${switcher
      .map(
        ([l, href]) =>
          `<a href="${href}" hreflang="${l}" lang="${l}"><span>${l === "es" ? "Español" : "English"}</span></a>`,
      )
      .join("")}</nav><main>${body}</main></body></html>`,
  };
}

test("cuenta palabras funcionales sin la marca", () => {
  assert.deepEqual(countStopwords("Limpiamos tu aire"), { es: 0, en: 0 });
  assert.deepEqual(countStopwords("We clean the split for you"), {
    es: 0,
    en: 4,
  });
});

test("detecta frases del otro idioma y no palabras sueltas", () => {
  assert.equal(looksForeign("Limpiamos el split de tu casa", "en"), true);
  assert.equal(looksForeign("Benidorm", "en"), false);
  assert.equal(looksForeign("WhatsApp", "es"), false);
  assert.equal(looksForeign("Read the price of the service", "es"), true);
  assert.equal(looksForeign("Precio por equipo con IVA incluido", "es"), false);
});

test("salta lo que lleva su propio lang, scripts y svg", () => {
  const fragments = readableFragments(
    `<body><a lang="es">Volver a la portada del sitio</a><script>var la = "de la"</script><svg><title>el logo de la web</title></svg><p>Hello <strong>there</strong></p></body>`,
  );
  assert.deepEqual(fragments, ["Hello there"]);
});

test("lee alt, title, aria-label y placeholder", () => {
  const fragments = readableFragments(
    `<body><img alt="Foto del split" src="a.jpg"><input placeholder="Tu nombre"></body>`,
  );
  assert.deepEqual(fragments, ["Foto del split", "Tu nombre"]);
});

test("página correcta sin errores", () => {
  assert.deepEqual(
    checkI18n(
      [
        page("en", "<p>We clean the split in your home.</p>"),
        page("es", "<p>Limpiamos el split de tu casa.</p>"),
      ],
      site,
    ),
    [],
  );
});

test("marca texto español en la página inglesa", () => {
  const errors = checkI18n(
    [
      page(
        "en",
        '<p>Limpiamos el split de tu casa.</p><img alt="Foto de la batería" src="a.jpg">',
      ),
    ],
    site,
  );
  assert.equal(errors.length, 2);
  assert.match(errors[0]!, /^en\/prices\/index\.html: texto en es/);
});

test("el selector tiene que llevar a la página equivalente", () => {
  const errors = checkI18n(
    [
      page("en", "<p>Prices for the service.</p>", [
        ["es", "/"],
        ["en", "/en/prices/"],
      ]),
    ],
    site,
  );
  assert.deepEqual(errors, [
    "en/prices/index.html: el selector lleva es a /; la página equivalente es https://example.com/precios/.",
  ]);
});

test("el selector tiene que ofrecer cada versión", () => {
  const errors = checkI18n(
    [page("es", "<p>Precios del servicio.</p>", [["es", "/precios/"]])],
    site,
  );
  assert.deepEqual(errors, [
    "precios/index.html: hay versión en y el selector no la ofrece.",
  ]);
});
