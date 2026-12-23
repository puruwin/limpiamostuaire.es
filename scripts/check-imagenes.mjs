// Comprueba que ninguna imagen o vídeo de src/ y public/ lleva C2PA o XMP
// trainedAlgorithmicMedia (generado con IA), salvo los de marca (carpetas
// marca/ y favicon, logo y og de public/). Reglas en src/lib/imagenes-check.ts.
// Se miran las fuentes porque Astro quita los metadatos al optimizar las de src/.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { checkMedia, isCheckedMedia } from "../src/lib/imagenes-check.ts";

const list = async (dir) =>
  (await readdir(dir, { recursive: true }))
    .map((file) => file.replace(/\\/g, "/"))
    .map((file) => `${dir}/${file}`);

const media = await Promise.all(
  [...(await list("src")), ...(await list("public"))]
    .filter(isCheckedMedia)
    .map(async (file) => ({ file, bytes: await readFile(join(file)) })),
);

const errors = checkMedia(media);

if (errors.length > 0) {
  console.error(`Imágenes: ${errors.length} problemas:`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log(`Imágenes: ${media.length} imágenes o vídeos correctos.`);
