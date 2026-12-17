// Forma de los textos de un diagrama <Diagnostico> (Diagnostico.astro).
export type Tipo = "normal" | "tu" | "limpieza" | "tecnico";

export interface Diagnostico {
  si: string;
  no: string;
  /** Cada línea de q (pregunta) y a (respuesta) va en un renglón del dibujo. */
  pasos: { q: string[]; a: string[]; tipo: Tipo }[];
  fin: string[];
}
