import type { Foto } from "./trabajos.ts";
import portada from "../assets/fotos/portada.jpg";
import revision from "../assets/fotos/revision.jpg";
import cepillado from "../assets/fotos/cepillado.jpg";
import lanza from "../assets/fotos/lanza.jpg";
import filtrosSucios from "../assets/pasos/filtros.jpg";
import filtrosPolvo from "../assets/trabajos/polop-filtros-antes.jpg";
import lamasSucias from "../assets/trabajos/polop-lamas-antes.jpg";

// Fotos sueltas para las páginas: bloque <Foto id> (src/components/bloques/
// Foto.astro) y la portada de la home (src/templates/Home.astro). Las mismas
// reglas que src/data/trabajos.ts, salvo que aquí puede salir el equipo de
// Ti&Di (David da permiso para que se le vea la cara, 09/12/2026).

export const fotos = {
  portada: {
    src: portada,
    alt: {
      es: "David, de Ti&Di, con gafas y mascarilla, limpiando un split con la funda de protección puesta",
      en: "David from Ti&Di, wearing goggles and a mask, cleaning a split unit with the protective cover fitted",
    },
  },
  revision: {
    src: revision,
    alt: {
      es: "David revisando un split abierto antes de limpiarlo",
      en: "David checking an open split unit before cleaning it",
    },
  },
  cepillado: {
    src: cepillado,
    alt: {
      es: "David cepillando la turbina de un split con la funda de protección puesta",
      en: "David brushing the barrel fan of a split unit with the protective cover fitted",
    },
  },
  lanza: {
    src: lanza,
    alt: {
      es: "Lavado de la batería de un split con la lanza de agua, con la funda recogiendo el agua",
      en: "Washing a split unit coil with the water lance, with the cover catching the water",
    },
  },
  "filtros-sucios": {
    src: filtrosSucios,
    alt: {
      es: "Filtros de un split cubiertos de una capa gris de polvo",
      en: "Split unit filters covered in a grey layer of dust",
    },
  },
  "filtros-polvo": {
    src: filtrosPolvo,
    alt: {
      es: "Split abierto con los filtros llenos de polvo, en un trabajo en Polop",
      en: "Open split unit with filters full of dust, on a job in Polop",
    },
  },
  "lamas-sucias": {
    src: lamasSucias,
    alt: {
      es: "Salida de aire de un split con puntos negros en las lamas y suciedad en la turbina",
      en: "Split unit air outlet with black spots on the louvres and dirt on the fan",
    },
  },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof fotos;
