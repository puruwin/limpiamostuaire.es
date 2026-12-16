import NoCalientaDiagnostico from "../components/esquemas/NoCalientaDiagnostico.astro";
import SplitFotos from "../components/esquemas/SplitFotos.astro";
import type { Locale } from "../i18n/locales.ts";

// Esquemas del bloque <Esquema id> (src/components/bloques/Esquema.astro).
// `descripcion` es lo que oye un lector de pantalla en lugar del dibujo: tiene
// que decir lo mismo que el esquema.
type Textos = Record<Locale, string>;

export interface Esquema {
  componente: (props: { locale: Locale }) => unknown;
  titulo: Textos;
  descripcion: Textos;
  /** Ocupa el ancho del texto en lugar de max-w-md (fotos). */
  ancho?: boolean;
  /** Una línea por número del dibujo, en orden. */
  leyenda?: Record<Locale, readonly string[]>;
}

export const esquemas = {
  "no-calienta-diagnostico": {
    componente: NoCalientaDiagnostico,
    titulo: {
      es: "Qué mirar, por orden, cuando el split no calienta",
      en: "What to check, in order, when the split unit won't heat",
    } satisfies Textos,
    descripcion: {
      es: "Esquema de diagnóstico. Si está en otro modo o a menos grados que la habitación, ponlo en calor a 20-21 °C. Si lleva menos de 5 minutos encendido, es normal: primero calienta y luego sopla. Si para de soplar un rato y sale vapor de la unidad de fuera, está desescarchando y es normal. Si los filtros tienen polvo, lávalos y vuelve a probar. Si con los filtros limpios sopla poco o tibio, la batería y la turbina están sucias y necesita una limpieza a fondo. Si no es nada de esto, o hay luces que parpadean, es una avería o el gas: llama a un técnico.",
      en: "Diagnostic diagram. If it is on another mode or set below the room temperature, set it to heat at 20-21 °C. If it has been on for less than 5 minutes, that is normal: it heats up first, then starts blowing. If it stops blowing for a while and there is steam from the outdoor unit, it is defrosting, which is normal. If the filters are dusty, wash them and try again. If the air is weak or lukewarm with clean filters, the coil and fan are dirty and need a deep clean. If none of these apply, or lights are flashing, it is a fault or the gas: call a technician.",
    } satisfies Textos,
  },
  "split-fotos": {
    componente: SplitFotos,
    ancho: true,
    titulo: {
      es: "Dentro de un split: fotos de un trabajo nuestro",
      en: "Inside a split unit: photos from one of our jobs",
    } satisfies Textos,
    descripcion: {
      es: "Dos fotos de un split abierto. En la primera, con la tapa levantada, se ven los dos filtros llenos de polvo. En la segunda, sin filtros, se ven arriba las láminas de la batería y abajo la salida del aire, por donde entra la brocha hasta la turbina.",
      en: "Two photos of an opened split unit. In the first, with the front cover lifted, you see the two dusty filters. In the second, with the filters out, you see the coil fins at the top and the air outlet at the bottom, where the brush reaches the barrel fan.",
    } satisfies Textos,
    leyenda: {
      es: [
        "Filtros: la malla que ves al levantar la tapa. Retienen el polvo grueso y los puedes lavar tú.",
        "Batería: el panel de láminas que hay detrás de los filtros. Ahí se calienta el aire. El polvo fino que pasa el filtro se pega entre las láminas y frena el aire.",
        "Turbina: el rodillo que empuja el aire, dentro de la salida, detrás de la lama. Con una capa de suciedad en las palas mueve menos aire.",
      ],
      en: [
        "Filters: the mesh you see when you lift the front cover. They catch the coarse dust and you can wash them yourself.",
        "Coil: the panel of fins behind the filters, where the air is heated. Fine dust that gets past the filter sticks between the fins and slows the air down.",
        "Barrel fan: the roller that pushes the air, inside the outlet behind the louvre. With a layer of dirt on its blades it moves less air.",
      ],
    } satisfies Record<Locale, string[]>,
  },
} as const satisfies Record<string, Esquema>;

export type EsquemaId = keyof typeof esquemas;
