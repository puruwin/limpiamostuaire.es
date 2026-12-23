import type { ImageMetadata } from "astro";
import type { business } from "./business.ts";
import type { Locale } from "../i18n/locales.ts";
import filtrosAntes from "../assets/trabajos/polop-filtros-antes.jpg";
import filtrosDespues from "../assets/trabajos/polop-filtros-despues.jpg";
import lamasAntes from "../assets/trabajos/polop-lamas-antes.jpg";
import lamasDespues from "../assets/trabajos/polop-lamas-despues.jpg";
import negocioFiltrosAntes from "../assets/trabajos/negocio-filtros-antes.jpg";
import negocioFiltrosDespues from "../assets/trabajos/negocio-filtros-despues.jpg";

// Trabajos reales para el bloque «Trabajos reales» (src/components/bloques/
// Trabajos.astro). Solo fotos propias, con permiso por escrito y sin caras ni
// datos de la vivienda (M0.4); nunca imágenes hechas con IA (check:imagenes).
// Las fotos van en src/assets/trabajos/ y se importan aquí:
//
//   import antes from "../assets/trabajos/altea-salon-antes.jpg";
//
// Mientras la lista esté vacía, el bloque no pinta nada y las secciones con
// <Seccion requiere="trabajos"> no salen.

export interface Foto {
  src: ImageMetadata;
  alt: Record<Locale, string>;
  /** Se enseña entera, sin recortarla a 4:3 (fotos muy apaisadas). */
  entera?: boolean;
  /** Texto bajo la foto, donde el bloque lo pinta (<Videos foto>). */
  pie?: Record<Locale, string>;
}

/** Qué trabajos enseña cada página: <Trabajos grupo="negocio" />. */
export type GrupoTrabajo = "casa" | "negocio";

export interface Trabajo {
  grupo: GrupoTrabajo;
  /** Sin municipio si el cliente no quiere que se le relacione con las fotos. */
  municipio?: (typeof business.areaServed)[number];
  /** «Split de salón», «Cassette de oficina»… */
  equipo: Record<Locale, string>;
  antes: Foto;
  despues: Foto;
}

export const trabajos: readonly Trabajo[] = [
  {
    grupo: "casa",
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
    grupo: "casa",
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
  {
    grupo: "negocio",
    equipo: {
      es: "Split de un negocio: filtros",
      en: "Split unit in a business: filters",
    },
    antes: {
      src: negocioFiltrosAntes,
      alt: {
        es: "Filtros de un split tapados por una capa de polvo con manchas negras, antes de la limpieza",
        en: "Split unit filters clogged with a layer of dust and black spots, before the cleaning",
      },
    },
    despues: {
      src: negocioFiltrosDespues,
      alt: {
        es: "Los filtros del mismo split limpios, con la batería a la vista detrás de la malla",
        en: "The same split unit's filters clean, with the coil visible behind the mesh",
      },
    },
  },
];
