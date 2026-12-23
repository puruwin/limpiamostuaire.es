// Reglas de npm run check:imagenes (scripts/check-imagenes.mjs). Aquí, sin E/S,
// para poder probarlas.
//
// Ninguna foto o vídeo puede estar generado con IA. Se detecta por el
// digitalSourceType de IPTC que llevan el manifiesto C2PA y el XMP
// (trainedAlgorithmicMedia y compositeWithTrainedAlgorithmicMedia). Si se
// quitan los metadatos, no se ve: la regla para los descuidos, no para quien
// quiera saltársela.

export interface BinaryFile {
  /** Ruta relativa a la raíz del repositorio, con "/". */
  file: string;
  bytes: Uint8Array;
}

/** Imágenes y vídeos que pueden mostrar trabajos. */
export const MEDIA_EXTENSIONS =
  /\.(png|jpe?g|webp|avif|gif|tiff?|heic|heif|svg|mp4|m4v|mov|webm)$/i;

/**
 * Logos e ilustraciones de marca: pueden estar hechos con IA (la ilustración
 * de Ti&Di la generó ChatGPT, DESIGN.md). Una carpeta `marca/` en cualquier
 * sitio de src/ o public/, y los ficheros de marca de la raíz de public/.
 */
const BRAND = [
  /(^|\/)marca\//,
  /^public\/(favicon\.(ico|svg)|logo\.png|og\.png)$/,
];

/** Valores de digitalSourceType de IPTC para contenido generado o retocado con IA. */
// trainedAlgorithmicMedia: generada entera. compositeWithTrainedAlgorithmicMedia:
// foto real con partes generadas (relleno generativo).
const AI_SOURCE_TYPES = [
  "trainedAlgorithmicMedia",
  "compositeWithTrainedAlgorithmicMedia",
].map((value) => Buffer.from(value));

/** ¿Declara el fichero (C2PA o XMP) que está generado o retocado con IA? */
export function isAiGenerated(bytes: Uint8Array): boolean {
  const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return AI_SOURCE_TYPES.some((value) => buffer.includes(value));
}

/** ¿Hay que comprobar este fichero? Imágenes y vídeos que no son de marca. */
export function isCheckedMedia(file: string): boolean {
  return MEDIA_EXTENSIONS.test(file) && !BRAND.some((re) => re.test(file));
}

/** Imágenes y vídeos que no son de marca y declaran estar hechos con IA. */
export function checkMedia(files: BinaryFile[]): string[] {
  return files
    .filter(({ file, bytes }) => isCheckedMedia(file) && isAiGenerated(bytes))
    .map(
      ({ file }) =>
        `${file}: generada con IA (C2PA o XMP trainedAlgorithmicMedia). Las fotos de trabajos tienen que ser reales; si es de marca, va en una carpeta marca/.`,
    );
}
