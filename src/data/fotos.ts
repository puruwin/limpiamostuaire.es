import type { Foto } from "./trabajos.ts";
import portada from "../assets/fotos/portada.jpg";
import revision from "../assets/fotos/revision.jpg";
import cepilladoTurbina from "../assets/fotos/cepillado-turbina.jpg";
import cepillado from "../assets/fotos/cepillado.jpg";
import escalera from "../assets/fotos/escalera.jpg";
import salidaAncha from "../assets/fotos/salida-aire-ancha.jpg";
import filtrosComparados from "../assets/fotos/filtros-comparados.jpg";
import salidaMoho from "../assets/fotos/salida-aire-moho.jpg";
import cuboAgua from "../assets/fotos/cubo-agua-sucia.jpg";
import filtroMoho from "../assets/fotos/filtro-detalle-moho.jpg";
import filtrosSucios from "../assets/pasos/filtros.jpg";
import filtrosPolvo from "../assets/trabajos/polop-filtros-antes.jpg";
import lamasSucias from "../assets/trabajos/polop-lamas-antes.jpg";
import filtrosTapados from "../assets/trabajos/negocio-filtros-antes.jpg";

// Fotos sueltas para las páginas: bloque <Foto id> (src/components/bloques/
// Foto.astro) y la portada de la home (src/templates/Home.astro). Las mismas
// reglas que src/data/trabajos.ts, salvo que aquí puede salir el equipo de
// Ti&Di (David da permiso para que se le vea la cara, 09/12/2026).

export const fotos = {
  portada: {
    src: portada,
    alt: {
      es: "David, de Ti&Di, con gafas y mascarilla, lavando un split con la lanza y la funda de protección puesta",
      en: "David from Ti&Di, wearing goggles and a mask, washing a split unit with the lance and the protective cover fitted",
    },
  },
  revision: {
    src: revision,
    alt: {
      es: "David revisando un split abierto antes de limpiarlo",
      en: "David checking an open split unit before cleaning it",
    },
  },
  "cepillado-turbina": {
    src: cepilladoTurbina,
    alt: {
      es: "Split abierto y protegido con plástico: una mano con guante cepilla la turbina, cubierta de suciedad oscura, por la salida de aire",
      en: "Open split unit protected with plastic: a gloved hand brushes the fan, covered in dark dirt, through the air outlet",
    },
  },
  cepillado: {
    src: cepillado,
    alt: {
      es: "David cepillando la turbina de un split con la funda de protección puesta",
      en: "David brushing the barrel fan of a split unit with the protective cover fitted",
    },
  },
  escalera: {
    src: escalera,
    alt: {
      es: "David, de Ti&Di, limpiando un split desde la escalera con la funda de protección puesta",
      en: "David from Ti&Di cleaning a split unit from the ladder with the protective cover fitted",
    },
  },
  "turbina-tapada": {
    src: salidaAncha,
    entera: true,
    alt: {
      es: "Salida de aire de un split vista desde abajo: detrás de la lama, las palas de la turbina cubiertas por una capa gruesa de suciedad",
      en: "Air outlet of a split unit seen from below: behind the louvre, the fan blades covered in a thick layer of dirt",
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
  "filtros-comparados": {
    src: filtrosComparados,
    entera: true,
    alt: {
      es: "Los dos filtros de un split: el de la izquierda, sin lavar, tapado de polvo y manchas negras; el de la derecha, ya lavado",
      en: "The two filters of a split unit: on the left, unwashed, clogged with dust and black spots; on the right, already washed",
    },
  },
  "filtros-tapados": {
    src: filtrosTapados,
    alt: {
      es: "Split abierto con los dos filtros tapados por una capa de polvo con manchas negras",
      en: "Open split unit with both filters clogged by a layer of dust with black spots",
    },
  },
  "salida-moho": {
    src: salidaMoho,
    alt: {
      es: "Salida de aire de un split llena de puntos negros, con las palas de la turbina tapadas de suciedad",
      en: "Split unit air outlet full of black spots, with the barrel fan blades clogged with dirt",
    },
  },
  "cubo-agua-sucia": {
    src: cuboAgua,
    alt: {
      es: "Cubo con el agua negra que sale al aclarar un split por dentro",
      en: "Bucket with the black water that comes out when rinsing the inside of a split unit",
    },
    pie: {
      es: "El agua del aclarado, recogida en el cubo.",
      en: "The rinse water, collected in the bucket.",
    },
  },
  "filtro-moho": {
    src: filtroMoho,
    alt: {
      es: "Filtro de un split, todavía en su sitio, tapado por una capa gruesa de polvo con manchas negras de moho",
      en: "Split unit filter, still in place, clogged by a thick layer of dust with black mould spots",
    },
  },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof fotos;
