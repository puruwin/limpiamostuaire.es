import assert from "node:assert/strict";
import { test } from "node:test";
import { guiasPorTema, type GuiaEntry, type TemaGuia } from "./guias.ts";

function guia(
  id: string,
  publicado?: string,
  tema: TemaGuia = "problema",
): GuiaEntry {
  const [folder, slug] = id.split("/");
  return {
    id,
    data: {
      locale: folder === "en" ? "en" : "es",
      translationKey: `guia-${slug}`,
      slug: slug!,
      title: id,
      draft: false,
      h1: `H1 ${id}`,
      description: `Descripción ${id}`,
      articulo: publicado
        ? { publicado: new Date(publicado), tema }
        : undefined,
    },
  };
}

test("solo los artículos del idioma y del tema", () => {
  const entries = [
    guia("es/precios"),
    guia("es/gotea", "2026-12-08"),
    guia("es/filtros", "2026-12-08", "cuidado"),
    guia("en/leaking", "2026-12-08"),
  ];
  assert.deepEqual(guiasPorTema(entries, "es", "problema"), [
    {
      key: "guia-gotea",
      url: "/gotea/",
      h1: "H1 es/gotea",
      description: "Descripción es/gotea",
    },
  ]);
  assert.deepEqual(
    guiasPorTema(entries, "en", "problema").map((g) => g.url),
    ["/en/leaking/"],
  );
});

test("de la más antigua a la más nueva y, a igual fecha, por clave", () => {
  const entries = [
    guia("es/c", "2026-12-17"),
    guia("es/b", "2026-12-08"),
    guia("es/a", "2026-12-17"),
  ];
  assert.deepEqual(
    guiasPorTema(entries, "es", "problema").map((g) => g.url),
    ["/b/", "/a/", "/c/"],
  );
});
