import NoCalientaDiagnostico from "../components/esquemas/NoCalientaDiagnostico.astro";
import SplitCorte from "../components/esquemas/SplitCorte.astro";
import type { Locale } from "../i18n/locales.ts";

// Esquemas del bloque <Esquema id> (src/components/bloques/Esquema.astro).
// `descripcion` es lo que oye un lector de pantalla en lugar del dibujo: tiene
// que decir lo mismo que el esquema.
type Textos = Record<Locale, string>;

export interface Esquema {
  componente: (props: { locale: Locale }) => unknown;
  titulo: Textos;
  descripcion: Textos;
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
  "split-corte": {
    componente: SplitCorte,
    titulo: {
      es: "Por dónde pasa el aire dentro de un split, en modo calor",
      en: "How air flows through a split unit in heating mode",
    } satisfies Textos,
    descripcion: {
      es: "Corte lateral de un split de pared. El aire de la habitación entra por arriba, atraviesa el filtro y la batería, donde se calienta, y la turbina lo empuja hacia abajo por la salida de las lamas.",
      en: "Side cross-section of a wall-mounted split unit. Room air goes in at the top, passes through the filter and the coil, where it is heated, and the barrel fan pushes it down and out past the louvres.",
    } satisfies Textos,
    leyenda: {
      es: [
        "Filtro: retiene el polvo grueso. Lo puedes lavar tú.",
        "Batería: las láminas donde se calienta el aire. El polvo fino que pasa el filtro se pega entre ellas y frena el aire.",
        "Turbina: el rodillo que empuja el aire. Con una capa de suciedad en las palas mueve menos aire.",
      ],
      en: [
        "Filter: catches the coarse dust. You can wash it yourself.",
        "Coil: the fins where the air is heated. Fine dust that gets past the filter sticks between them and slows the air down.",
        "Barrel fan: the roller that pushes the air. With a layer of dirt on its blades it moves less air.",
      ],
    } satisfies Record<Locale, string[]>,
  },
} as const satisfies Record<string, Esquema>;

export type EsquemaId = keyof typeof esquemas;
