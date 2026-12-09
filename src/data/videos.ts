import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/locales.ts";
import turbinaWebm from "../assets/videos/turbina-cepillado.webm";
import turbinaMp4 from "../assets/videos/turbina-cepillado.mp4";
import turbinaPoster from "../assets/videos/turbina-cepillado-poster.webp";
import aclaradoWebm from "../assets/videos/aclarado-agua-sucia.webm";
import aclaradoMp4 from "../assets/videos/aclarado-agua-sucia.mp4";
import aclaradoPoster from "../assets/videos/aclarado-agua-sucia-poster.webp";

// Vídeos cortos de trabajos reales para el bloque <Videos> (src/components/
// bloques/Videos.astro). Las mismas reglas que src/data/trabajos.ts: solo
// vídeos propios, sin caras ni datos de la vivienda (M0.4), y además sin
// sonido. Van en src/assets/videos/ en WebM (VP9) y MP4 (H.264) de menos de
// 1 MB, con un póster WebP del primer fotograma útil.

export interface Video {
  webm: string;
  mp4: string;
  poster: ImageMetadata;
  /** Texto bajo el vídeo; también es su nombre accesible. */
  pie: Record<Locale, string>;
}

export const videos: readonly Video[] = [
  {
    webm: turbinaWebm,
    mp4: turbinaMp4,
    poster: turbinaPoster,
    pie: {
      es: "Cepillamos la turbina aspa por aspa y la suciedad negra se suelta.",
      en: "We brush the barrel fan blade by blade and the black dirt comes loose.",
    },
  },
  {
    webm: aclaradoWebm,
    mp4: aclaradoMp4,
    poster: aclaradoPoster,
    pie: {
      es: "Al aclarar con agua a presión, la suciedad cae a la funda.",
      en: "When we rinse with pressurised water, the dirt falls into the cover.",
    },
  },
];
