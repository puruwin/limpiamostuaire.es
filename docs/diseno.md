# Proceso de diseño y auditoría

Herramientas que se usan al diseñar o revisar la web. Lo que dicen las tres se
filtra con [`PRODUCT.md`](../PRODUCT.md) y [`DESIGN.md`](../DESIGN.md), que
mandan cuando chocan.

| Herramienta | Qué es | Cómo se usa aquí |
| --- | --- | --- |
| **impeccable** (`.claude/skills/impeccable/`) | Skill de diseño: dirección, crítica, `detect` | Diseñar y criticar. `detect --json URL` en cada página tocada, a 390 y 1280 px |
| **web-design-guidelines** (`.claude/skills/web-design-guidelines/`, Vercel) | Reglas de interfaz: accesibilidad, foco, formularios, imágenes, rendimiento | Revisión de código de los componentes y plantillas cambiados, en formato `archivo:línea` |
| **taste-skill** ([Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)) | Generador de webs con un comprobador en navegador (`consistency.mjs`) y un linter de textos (`copy-lint.mjs`) | **Solo como auditor**, desde un clon fuera del repo. No se instala (pesa 40 MB y añade un hook que corre su «gate» al terminar cada sesión) |
| **awesome-design-md** ([VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)) | Colección de DESIGN.md de marcas conocidas | Referencia de formato para DESIGN.md. No se copia ninguna marca |

## Auditoría con taste-skill

```bash
git clone --depth 1 https://github.com/Leonxlnx/taste-skill.git ~/taste-skill
T=~/taste-skill/skills/taste-skill/scripts
npm run build
node $T/copy-lint.mjs dist/index.html --kind service
# Chromium como root necesita --no-sandbox: CHROME_PATH a un envoltorio que lo añada
node $T/consistency.mjs dist/index.html --root dist --widths 1440,390 \
  --profile /tmp/taste --page service \
  --category "limpieza de aire acondicionado" --primary "Pide presupuesto por WhatsApp"
```

Deja el informe en `dist/.taste-skill/` (no se versiona). Sus reglas para
maquetas no valen aquí y sus FAIL se ignoran:

- **Una sección por pantalla, hero de 100svh y nada de acordeones:** la web es
  un documento largo para Google y las preguntas frecuentes van plegadas.
- **Sin pies de foto:** aquí el pie con el municipio es la prueba de que el
  trabajo es real (PRODUCT.md, «Los trabajos reales son la prueba»).
- **Teléfono falso y contactos en `.example`:** el teléfono es el de verdad.
- **Fotos de banco como relleno, animación de entrada y «momentos»:** contrarios
  a «Solo lo confirmado» y a la regla de no usar librerías de animación.
- **Contraste de texto 7:1 (AAA):** el objetivo es AA (4,5:1).
- **Estructura `header.nav`/`.wrap` propia del kit.**

Sí se atienden: imágenes ampliadas (`photo-upscale`), menú que se parte
(`nav`), vídeos que se mueven sin respetar «reducir movimiento», zonas táctiles
de menos de 44 px, secciones medio vacías (`empty-area`) y bloques que se
cortan en el primer pantallazo.

## Auditoría del rediseño F (15-12-2026)

Corregido en el PR del rediseño:

- Foto de la home servida a 480 px y estirada 1,9× en escritorio (`sizes`
  mal calculado para un recorte vertical). Ahora pide la de 960 px, con
  `fetchpriority="high"`.
- Menú partido en dos líneas a 1024 px por la etiqueta «Limpiamos tu aire»:
  la etiqueta se oculta entre 1024 y 1280 px y los enlaces no se parten.
- Caja rosa dentro de la banda gris de precio (caja dentro de caja): el
  lanzamiento va sin caja dentro de la banda.
- Vídeos en bucle que arrancaban solos con «reducir movimiento» activado.
- Nombre accesible del logo en otro orden que el texto visible (WCAG 2.5.3).
- Pie: enlace sin `href` si no existe la página del operador en el idioma.
- `translate="no"` en el nombre del servicio junto al logo.
- Fredoka en h3 (tarjetas, preguntas, tablas): demasiado redonda a ese tamaño.
  Ahora solo en h1 y h2.
- La ilustración de apartamentos ocupaba una columna entera y dejaba media
  sección rosa vacía. Ahora va junto al título.
- Precio de la home por debajo del primer pantallazo en portátiles de 768 px
  de alto: entradilla y hueco más pequeños. A 1366×768 ya se ve la cifra.

Segunda tanda (David: «arregla todos», 15-12-2026):

- Ilustración fuera del hero: el «desde» se ve entero a 1024×768 y 1366×768.
- Antes/después a todo el ancho de la sección en escritorio (unos 550 px cada
  foto en lugar de 440).
- Segunda columna en las secciones de solo texto (`slot="lado"`): foto en
  «Qué incluye» y en las páginas con `<Foto>`, municipios en «Dónde
  trabajamos», teléfono y horario en el bloque de contacto. Misma rejilla
  4fr/3fr que el hero.
- Negocios y bloques oscuros: botón principal blanco y «desde» translúcido, sin
  rosa de superficie.
- Tokens `calido` y `agua-clara` unificados en `rosa-claro`.
- WhatsApp en móvil: barra opaca a todo el ancho en lugar del círculo que
  tapaba texto.
- `public/og.png` con Ti&Di, la pareja y el servicio; rótulos ANTES/DESPUÉS de
  `public/og/` en Fredoka y gris de Ti&Di. `Organization` del JSON-LD como
  Ti&Di (con `alternateName` «Limpiamos tu aire»); el `WebSite` conserva el
  nombre del dominio. © del pie «Ti&Di · Limpiamos tu aire».
- «+» de las preguntas en `acento-texto` (el rosa claro daba 2,2:1).
- Enlace al formulario del bloque de contacto con zona de toque de 44 px.

Sigue abierto:

- **Trazos irregulares de la ilustración.** Se probó a revectorizarla con
  ajustes más suaves y sale peor: funde el pelo de Tamar con la camiseta de
  David. Solo lo arregla redibujarla a mano.
- **Reglas de taste que no se siguen a propósito** (sección anterior): una
  sección por pantalla, sin pies de foto, contraste AAA, acordeones abiertos.
