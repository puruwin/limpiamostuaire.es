import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { checkMedia, isAiGenerated, isCheckedMedia } from "./imagenes-check.ts";

const png = (text = "") =>
  new Uint8Array([
    0x89,
    0x50,
    0x4e,
    0x47,
    ...new TextEncoder().encode(text),
    0,
  ]);

const IPTC = "http://cv.iptc.org/newscodes/digitalsourcetype/";

test("C2PA o XMP con trainedAlgorithmicMedia: generada con IA", () => {
  assert.equal(isAiGenerated(png(`${IPTC}trainedAlgorithmicMedia`)), true);
  assert.equal(
    isAiGenerated(png(`${IPTC}compositeWithTrainedAlgorithmicMedia`)),
    true,
  );
  assert.equal(isAiGenerated(png(`${IPTC}digitalCapture`)), false);
  assert.equal(isAiGenerated(png()), false);
});

test("detecta el C2PA real de ChatGPT (ilustración de marca de Ti&Di)", async () => {
  const bytes = await readFile("brand/tidi/original/identidad-chatgpt.png");
  assert.equal(isAiGenerated(bytes), true);
});

test("comprueba imágenes y vídeos de src/ y public/, salvo los de marca", () => {
  for (const file of [
    "src/assets/trabajos/benidorm/split-antes.jpg",
    "src/assets/galeria/bandeja.webp",
    "public/fotos/equipo.png",
    "public/video/limpieza.mp4",
    "src/assets/trabajos/HEIC/foto.HEIC",
  ]) {
    assert.equal(isCheckedMedia(file), true, file);
  }
  for (const file of [
    "src/assets/marca/tidi.png",
    "public/marca/avatar.webp",
    "public/logo.png",
    "public/og.png",
    "public/favicon.svg",
    "public/favicon.ico",
    "src/assets/trabajos/notas.md",
  ]) {
    assert.equal(isCheckedMedia(file), false, file);
  }
});

test("para la foto de un trabajo hecha con IA, no la de marca", () => {
  const ai = png(`${IPTC}trainedAlgorithmicMedia`);
  assert.deepEqual(
    checkMedia([
      { file: "src/assets/trabajos/split.png", bytes: ai },
      { file: "src/assets/trabajos/real.png", bytes: png() },
      { file: "src/assets/marca/tidi.png", bytes: ai },
      { file: "public/og.png", bytes: ai },
    ]).map((e) => e.split(":")[0]),
    ["src/assets/trabajos/split.png"],
  );
});
