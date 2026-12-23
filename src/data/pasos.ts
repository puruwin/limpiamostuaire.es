import type { Foto } from "./trabajos.ts";
import antes from "../assets/pasos/antes.jpg";
import proteccion from "../assets/pasos/proteccion.jpg";
import filtros from "../assets/pasos/filtros.jpg";
import bateria from "../assets/pasos/bateria.jpg";
import turbina from "../assets/pasos/turbina.jpg";
import montaje from "../assets/pasos/montaje.jpg";
import despues from "../assets/pasos/despues.jpg";

// Fotos de cada paso de la limpieza de un split, para /como-lo-hacemos/
// (bloque <Paso foto>, src/components/bloques/Paso.astro). Las mismas reglas
// que src/data/trabajos.ts: solo fotos propias, con permiso por escrito y sin
// caras ni datos de la vivienda (M0.4); nunca imágenes hechas con IA
// (check:imagenes). Van en src/assets/pasos/ y se importan aquí:
//
//   import turbina from "../assets/pasos/turbina.jpg";
//   export const fotosPasos = { turbina: { src: turbina, alt: { es: "…", en: "…" } } };
//
// Un paso sin foto enseña solo el texto.

export const pasos = [
  "antes",
  "proteccion",
  "filtros",
  "bateria",
  "turbina",
  "bandeja",
  "montaje",
  "despues",
] as const;

export type PasoId = (typeof pasos)[number];

// Fotos de un trabajo del 08/12/2026. «bandeja» aún no tiene foto.
export const fotosPasos: Partial<Record<PasoId, Foto>> = {
  antes: {
    src: antes,
    alt: {
      es: "Turbina de un split con las aspas cubiertas de suciedad y puntos negros, antes de limpiarla",
      en: "Split unit barrel fan with its blades covered in dirt and black spots, before cleaning",
    },
  },
  proteccion: {
    src: proteccion,
    alt: {
      es: "Split abierto con la funda azul puesta debajo y el tubo por el que sale el agua del lavado",
      en: "Open split unit with the blue cover fitted underneath and the hose that carries away the wash water",
    },
  },
  filtros: {
    src: filtros,
    alt: {
      es: "Filtros de un split cubiertos de una capa gris de polvo, antes de sacarlos para lavarlos",
      en: "Split unit filters covered in a grey layer of dust, before we take them out to wash them",
    },
  },
  bateria: {
    src: bateria,
    alt: {
      es: "Mano con guante pulverizando agua con la lanza entre las láminas de la batería del split",
      en: "Gloved hand spraying water with the lance between the fins of the split unit coil",
    },
  },
  turbina: {
    src: turbina,
    alt: {
      es: "Cepillo de raíz metido en la turbina del split para soltar la suciedad de las aspas",
      en: "Root-bristle brush inside the split unit barrel fan, loosening the dirt from the blades",
    },
  },
  montaje: {
    src: montaje,
    alt: {
      es: "Cepillo pequeño limpiando los rincones de la carcasa del split",
      en: "Small brush cleaning the corners of the split unit casing",
    },
  },
  despues: {
    src: despues,
    alt: {
      es: "El split abierto después de la limpieza, con los filtros limpios",
      en: "The split unit open after the cleaning, with clean filters",
    },
  },
};
