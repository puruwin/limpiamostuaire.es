import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/locales.ts";
import turbinaWebm from "../assets/videos/turbina-cepillado.webm";
import turbinaMp4 from "../assets/videos/turbina-cepillado.mp4";
import turbinaPoster from "../assets/videos/turbina-cepillado-poster.webp";
import aclaradoWebm from "../assets/videos/aclarado-agua-sucia.webm";
import aclaradoMp4 from "../assets/videos/aclarado-agua-sucia.mp4";
import aclaradoPoster from "../assets/videos/aclarado-agua-sucia-poster.webp";
import negocioAntesWebm from "../assets/videos/negocio-antes.webm";
import negocioAntesMp4 from "../assets/videos/negocio-antes.mp4";
import negocioAntesPoster from "../assets/videos/negocio-antes-poster.webp";
import negocioDespuesWebm from "../assets/videos/negocio-despues.webm";
import negocioDespuesMp4 from "../assets/videos/negocio-despues.mp4";
import negocioDespuesPoster from "../assets/videos/negocio-despues-poster.webp";
import negocioAclaradoWebm from "../assets/videos/negocio-aclarado.webm";
import negocioAclaradoMp4 from "../assets/videos/negocio-aclarado.mp4";
import negocioAclaradoPoster from "../assets/videos/negocio-aclarado-poster.webp";

// Vídeos cortos de trabajos reales para el bloque <Videos> (src/components/
// bloques/Videos.astro). Las mismas reglas que src/data/trabajos.ts: solo
// vídeos propios, sin caras ni datos de la vivienda (M0.4), y además sin
// sonido. Van en src/assets/videos/ en WebM (VP9) y MP4 (H.264) de menos de
// 1 MB, con un póster WebP del primer fotograma útil.

export interface Video {
  webm: string;
  mp4: string;
  poster: ImageMetadata;
  /** 16:9 en vez del 9:16 del móvil en vertical. */
  apaisado?: boolean;
  /** Texto bajo el vídeo; también es su nombre accesible. */
  pie: Record<Locale, string>;
}

export const videos = {
  turbina: {
    webm: turbinaWebm,
    mp4: turbinaMp4,
    poster: turbinaPoster,
    pie: {
      es: "Cepillamos la turbina aspa por aspa y la suciedad negra se suelta.",
      en: "We brush the barrel fan blade by blade and the black dirt comes loose.",
    },
  },
  aclarado: {
    webm: aclaradoWebm,
    mp4: aclaradoMp4,
    poster: aclaradoPoster,
    pie: {
      es: "Al aclarar con agua a presión, la suciedad cae a la funda.",
      en: "When we rinse with pressurised water, the dirt falls into the cover.",
    },
  },
  "negocio-antes": {
    webm: negocioAntesWebm,
    mp4: negocioAntesMp4,
    poster: negocioAntesPoster,
    apaisado: true,
    pie: {
      es: "Antes: la turbina y la salida del aire, tapadas de suciedad.",
      en: "Before: the barrel fan and the air outlet, clogged with dirt.",
    },
  },
  "negocio-despues": {
    webm: negocioDespuesWebm,
    mp4: negocioDespuesMp4,
    poster: negocioDespuesPoster,
    apaisado: true,
    pie: {
      es: "Después: el mismo split, ya limpio.",
      en: "After: the same split unit, now clean.",
    },
  },
  "negocio-aclarado": {
    webm: negocioAclaradoWebm,
    mp4: negocioAclaradoMp4,
    poster: negocioAclaradoPoster,
    apaisado: true,
    pie: {
      es: "La suciedad negra de la turbina se suelta y cae con el agua.",
      en: "The black dirt on the barrel fan comes loose and falls with the water.",
    },
  },
} satisfies Record<string, Video>;

export type VideoId = keyof typeof videos;
