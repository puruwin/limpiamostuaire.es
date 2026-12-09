import type { ImageMetadata } from "astro";
import type { business } from "./business.ts";
import type { Locale } from "../i18n/locales.ts";
import filtrosAntes from "../assets/trabajos/polop-filtros-antes.jpg";
import filtrosDespues from "../assets/trabajos/polop-filtros-despues.jpg";
import lamasAntes from "../assets/trabajos/polop-lamas-antes.jpg";
import lamasDespues from "../assets/trabajos/polop-lamas-despues.jpg";

// Trabajos reales para el bloque «Trabajos reales» (src/components/bloques/
// Trabajos.astro). Solo fotos propias, con permiso por escrito y sin caras ni
// datos de la vivienda (M0.4); nunca imágenes hechas con IA (check:claims).
// Las fotos van en src/assets/trabajos/ y se importan aquí:
//
//   import antes from "../assets/trabajos/altea-salon-antes.jpg";
//
// Mientras la lista esté vacía, el bloque no pinta nada y las secciones con
// <Seccion requiere="trabajos"> no salen.

export interface Foto {
  src: ImageMetadata;
  alt: Record<Locale, string>;
}

export interface Trabajo {
  municipio: (typeof business.areaServed)[number];
  /** «Split de salón», «Cassette de oficina»… */
  equipo: Record<Locale, string>;
  antes: Foto;
  despues: Foto;
}

export const trabajos: readonly Trabajo[] = [
  {
    municipio: "Polop",
    equipo: { es: "Split de pared: filtros", en: "Wall split unit: filters" },
    antes: {
      src: filtrosAntes,
      alt: {
        es: "Filtros del split cubiertos de polvo gris, antes de la limpieza",
        en: "Split unit filters covered in grey dust, before the cleaning",
      },
    },
    despues: {
      src: filtrosDespues,
      alt: {
        es: "Los mismos filtros limpios, después de la limpieza",
        en: "The same filters clean, after the cleaning",
      },
    },
  },
  {
    municipio: "Polop",
    equipo: {
      es: "Split de pared: lamas y turbina",
      en: "Wall split unit: louvres and fan",
    },
    antes: {
      src: lamasAntes,
      alt: {
        es: "Salida de aire del split con puntos negros en las lamas y suciedad en la turbina, antes de la limpieza",
        en: "Split unit air outlet with black spots on the louvres and dirt on the fan, before the cleaning",
      },
    },
    despues: {
      src: lamasDespues,
      alt: {
        es: "La salida de aire del split limpia, después de la limpieza",
        en: "The split unit air outlet clean, after the cleaning",
      },
    },
  },
];
