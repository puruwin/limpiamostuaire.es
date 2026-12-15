---
name: Ti&Di · Limpiamos tu aire
description: Limpieza en profundidad de aires acondicionados. Ti&Di (Tamar y David) es la marca; «Limpiamos tu aire» es el servicio y el dominio.
colors:
  tinta: "#413d42"
  acento: "#f397a5"
  acento-texto: "#b8475a"
  rosa-claro: "#f7c2cb"
  fondo: "#ffffff"
  suave: "#f4eff1"
  papel: "#ffffff"
typography:
  display:
    fontFamily: "Fredoka, Figtree, system-ui, sans-serif"
    weights: [600, 700]
    uso: "titulares (h1–h3), nombre del servicio junto al logo, kicker"
  texto:
    fontFamily: "Figtree, system-ui, sans-serif"
    weights: [400, 500, 600, 700]
---

# Design System: Ti&Di · Limpiamos tu aire

<!-- Identidad de M0.6 (25-11-2026) y componentes de M1.4 (26-11-2026). Rediseño F (15-12-2026): Ti&Di pasa a marca paraguas. -->

## Jerarquía de marcas (dirección F, 15-12-2026)

- **Ti&Di** (Tamar y David) es la marca: logo de la cabecera, del pie, favicon y ficha de Google. Sirve también para otros servicios de limpieza que añadan después.
- **Limpiamos tu aire** es el servicio y el dominio. Va como etiqueta junto al wordmark («Ti&Di | Limpiamos tu aire»), en Fredoka 600 con un filete rosa a la izquierda.
- Se abandona el plan de replicar la marca con otros operadores en otras localidades (M7.2): la identidad ya no es neutra respecto al operador.
- Pendiente de decidir: nombre del `Organization` y del `WebSite` en los datos estructurados y el sufijo de marca de los títulos, que siguen como «Limpiamos tu aire».

## Paleta (F · Ti&Di)

Los nombres de los tokens se mantienen de la paleta anterior para no tocar cada plantilla; cambian los valores.

| Token          | Hex       | Uso                                                                                                                                     |
| -------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `tinta`        | `#413d42` | Gris de Ti&Di. Texto, botón principal sobre blanco, cabecera de negocios, pie                                                           |
| `acento`       | `#f397a5` | Rosa de Ti&Di. Superficies, iconos, botón principal sobre gris. Nunca texto sobre blanco                                                |
| `acento-texto` | `#b8475a` | Rosa oscuro para texto pequeño y enlaces sobre blanco; hover del botón principal                                                        |
| `rosa-claro`   | `#f7c2cb` | Rosa claro: bloques de color (lanzamiento, «sin que tengas que estar»), fondo de la ilustración y, sobre `tinta`, enlaces, hover y foco |
| `fondo`        | `#ffffff` | Fondo de página                                                                                                                         |
| `suave`        | `#f4eff1` | Secciones alternas, tarjetas, menú activo                                                                                               |

Contrastes: `tinta`/blanco 10,6:1 · `tinta`/`suave` 9,4:1 · `tinta`/`acento` 4,96:1 · `tinta`/`rosa-claro` 6,9:1 · `acento-texto`/blanco 5,1:1 · `rosa-claro`/`tinta` 6,9:1 · `acento`/blanco 2,2:1 · `acento-texto`/`suave` 4,5:1 (por eso nunca texto).

## Proceso

Herramientas de diseño y auditoría (impeccable, web-design-guidelines, taste-skill como auditor, awesome-design-md como referencia) y la auditoría del rediseño F en [`docs/diseno.md`](docs/diseno.md).

## Tipografía

- **Fredoka** (OFL, variable 300–700, `@fontsource-variable/fredoka`): titulares h1–h3 en 600/700, el nombre del servicio junto al logo y el kicker de la home. Es la letra del wordmark de Ti&Di.
- **Figtree** (OFL, variable): el resto del texto. Las dos se autoalojan; no se carga nada de Google Fonts.

## Tono por cliente

- **Casas (home):** blanco, gris y rosa. Kicker «Tamar y David · Benidorm y alrededores» en `acento-texto`, foto real a la derecha y banda de precio gris con el «desde» en rosa justo bajo los botones (se ve entera a 1024×768). Sin ilustración en el hero.
- **Negocios:** cabecera en `tinta` (frontmatter `tono: oscuro`, `precio: negocio`), botón principal blanco y «desde» en una tarjeta translúcida, sin rosa de superficie ni ilustración. Sobrio: lo que pesa es el precio con factura y la organización.
- **Apartamentos:** intermedio. Cabecera blanca con el «desde» en rosa claro (`precio: vivienda`) y la sección «Sin que tengas que estar» en rosa claro con la ilustración (`<Seccion tono="rosa" sello>`).

## Componentes (M1.4)

- **Sin modo oscuro.** La web usa siempre la paleta clara (decidido en M1.4).
- **Escala:** la de Tailwind. Texto a `text-base` (16 px), titulares en 700 y `h1` de `text-3xl` en adelante.
- **Cabecera** (`src/components/Header.astro`), sobre `fondo`:
  - Una franja con el teléfono (`tel:`) y el selector de idioma, siempre a la vista.
  - Debajo, el logo horizontal (24 px de alto en móvil y 32 px desde `sm`), el menú y el botón de WhatsApp en `tinta`, este último solo desde `md`.
  - Ti&Di no va en la cabecera.
- **Menú:** Precios · Cómo lo hacemos · Negocios · Benidorm · Sobre nosotros. Solo salen las páginas que ya existen.
  - Por debajo de `lg` se pliega tras un botón con `aria-expanded`; Escape lo cierra.
  - Sin JS queda desplegado. Es el único JS del sitio, junto con el del formulario de presupuesto.
- **Selector de idioma:** banderas de ES y EN que llevan a la página equivalente o, si no existe, a la home del idioma. El nombre accesible del idioma va en ese idioma. La activa lleva un subrayado en `acento`.
- **Pie** (`Footer.astro`), sobre `tinta` con el logo invertido:
  - Contacto (NAP de `src/data/business.ts`) y «En Benidorm te atiende» + wordmark blanco de Ti&Di, que enlaza a `/benidorm/` cuando exista.
  - Servicios, zonas y legales.
  - Texto en `fondo`; hover y foco en `rosa-claro`. © «Ti&Di · Limpiamos tu aire».
- **WhatsApp en móvil:** solo `< md`. Barra opaca a todo el ancho abajo, con el botón «Escríbenos por WhatsApp» en `tinta` (antes era un círculo flotante que tapaba media palabra al hacer scroll). El pie deja 96 px abajo.
- **Zonas de toque:** todo enlace o botón mide al menos 44 × 44 px (`min-h-11`), también las banderas y los enlaces del pie.
- **Foco:** `outline` de 2 px en `acento-texto` con 2 px de separación; en el pie, `rosa-claro`.

## Home y bloques (M2.1)

- **Cabecera de la home** (`src/templates/Home.astro`): kicker, H1, entradilla, WhatsApp (en `tinta`) y teléfono (con borde), y la banda de precio (`acento` + `tinta`, lanzamiento sin caja). En móvil el «desde» se ve sin hacer scroll. Desde `lg`, la foto real va en la columna derecha.
- **Secciones** (`src/components/bloques/`): `h2` en 2xl–3xl y texto de 4xl como mucho. El fondo alterna entre `fondo` y `suave`. El bloque final de contacto va sobre `tinta`, con los botones invertidos.
- **Segunda columna** (`<X slot="lado" />` dentro de `<Seccion>`): desde `lg`, foto, municipios o teléfono junto al texto, en la misma rejilla 4fr/3fr del hero, para no dejar media sección vacía. En móvil va después del texto.
- **Tarjetas:** `papel`, esquinas de 16 px (`rounded-2xl`) y sin sombra.
- **Pasos:** lista numerada con el número en un círculo `acento` de 36 px.
- **Municipios:** chips en `papel` sobre `suave`.
- **Preguntas:** `<details>` con un «+» en `acento` que gira al abrirse, separadas por una línea de `tinta` al 15 %.
- **Trabajos:** antes y después en 4:3. Mientras no haya fotos (M0.4), dos huecos con borde discontinuo.

## Páginas interiores y precios (M2.2)

- **Cabecera** (`src/templates/Pagina.astro`): H1 y entradilla sobre `fondo`, sin tarjeta ni botones; la primera sección va en `suave`.
- **Tabla de precios:** sobre `papel`, con el número de splits en la primera columna y casa y negocio a la derecha, con el IVA debajo de cada título. Cifras en 700 alineadas a la derecha y filas separadas por `tinta` al 15 %. Los suplementos van debajo, tras una franja en `suave`.
- **Ejemplo de presupuesto:** dentro de una tarjeta, una línea por concepto y el total en 2xl. En casa, mientras dure el lanzamiento, el total con él en una banda `rosa-claro`.

## Cómo lo hacemos (M2.3)

- **Pasos con foto** (`Pasos` y `Paso`): la misma lista numerada de la home, con un `h3` por paso y, desde `md`, la foto a la derecha en 4:3. Mientras no haya fotos propias (M0.4), un hueco con borde discontinuo.
- **Sin tutorial:** se cuenta qué hacemos y por qué, sin productos, herramientas ni tiempos de espera.

## Página del operador (M2.6)

- **Plantilla `operador`** (`src/templates/Operador.astro`), para `/benidorm/` y las de futuros operadores (M7.2): la cabecera de la home con la tarjeta del operador en lugar del precio. Los datos salen de `src/data/operador.ts` y `business.ts`.
- **Tarjeta del operador:** `papel` con una franja superior de 8 px en `rosa-claro`. Avatar redondo de 80 px con anillo `rosa-claro`, «En Benidorm te atiende» y el wordmark de Ti&Di debajo. Después, quiénes son, teléfono, horario y municipios. En móvil va entre la entradilla y los botones.
- **Reseñas** (`Resenas`): tarjetas `papel` con el texto tal cual, nombre de pila y mes. Van dentro de la sección de trabajos y no salen mientras no haya.

## Páginas legales (M2.8)

- **Plantilla `legal`** (`src/templates/Legal.astro`), para el aviso legal, la privacidad y las cookies: H1, «Última actualización» con la fecha de `updated` y el texto en una columna de lectura (`max-w-3xl`), sin bloques ni botones.
- **Tablas:** bordes de `tinta` al 15 % y cabecera en `suave`. En el móvil se desplazan en horizontal dentro de la columna.
- **Titular:** el bloque `<Titular />` saca nombre, NIF y domicilio de `business.titular` y el contacto de `business.ts`, así el aviso legal y la privacidad dicen lo mismo.

## Formulario de presupuesto (M3.2)

- **Bloque `Formulario`** (`src/components/bloques/Formulario.astro`), en `/contacto/`: sección en `suave` con el formulario en una tarjeta `papel` (`rounded-2xl`), en una columna de `max-w-3xl`.
- **Campos:** etiqueta en 700 encima, «(opcional)» en 400 al lado; campos de 44 px de alto como mínimo, borde de `tinta` al 40 % y esquinas de 8 px. Las opciones (casa o negocio, sí o no) son tarjetas con radio que pasan a borde `tinta` y fondo `suave` al marcarlas.
- **Fotos:** botón propio con borde de 2 px en `tinta` (el del navegador sale en su idioma) y el estado («2 fotos elegidas») al lado.
- **Errores:** texto en 700 en `red-700` bajo el campo, borde del campo en `red-700` y un resumen arriba con `role="alert"`.
- **Enviar:** botón principal en `tinta`, como el de WhatsApp. Turnstile solo se ve si Cloudflare pide marcar la casilla.

## Logo de Limpiamos tu aire (anterior)

Ya no se usa en la web desde el rediseño F; se conserva para el servicio si se quiere en furgoneta o factura. `public/og.png` y las imágenes de `public/og/` aún salen con este logo y la paleta anterior.

- **Símbolo:** una «l» cuya cola termina en un remolino de aire. Es un trazo con remate redondo; en el lockup su grosor es un 15 % mayor que el asta de la «l» de Figtree Bold y mide 1,55 veces su altura.
- **Wordmark:** «limpiamos tu aire», en minúsculas y como frase; «limpiamos» va en 700 y «tu aire» en 500.
- **Favicon:** variante «gancho», sin bucle interior y con trazo más grueso, porque a 16 px el bucle se cierra y se lee como una «b».
- **Área de respeto:** la altura de la «x» del wordmark alrededor de todo el logo.
- **Tamaño mínimo:** 120 px de ancho para el horizontal; por debajo, solo el símbolo.
- No se recolorea, no se separa el símbolo del texto en el horizontal y no se pone sobre fotos sin una banda de `tinta` o `fondo`.

| Archivo (`brand/limpiamostuaire/`)                                   | Para                                                          |
| -------------------------------------------------------------------- | ------------------------------------------------------------- |
| `logo-horizontal.svg`                                                | Cabecera de la web sobre `fondo` o blanco                     |
| `logo-horizontal-invertido.svg`                                      | Sobre `tinta` (pie, bloques oscuros)                          |
| `logo-horizontal-negro.svg` / `-blanco.svg`                          | Una tinta: facturas, sellos, vinilos, bordado                 |
| `simbolo.svg`, `simbolo-negro.svg`, `simbolo-blanco.svg`             | Símbolo suelto                                                |
| `icono-cuadrado.svg`, `icono-redondo.svg`                            | Redes y avatares de la marca paraguas                         |
| `favicon.svg`, `favicon.ico`                                         | Favicon (SVG para navegadores modernos e ICO de 16/32/48 px)  |
| `png/apple-touch-icon.png`, `png/icono-192.png`, `png/icono-512.png` | iOS y manifest                                                |
| `og.svg` → `png/og-1200x630.png` → `public/og.png`                   | Vista previa al compartir (Open Graph) mientras no haya fotos |

## Ti&Di

- Base: `brand/tidi/original/identidad-chatgpt.png`. La ilustración la generó ChatGPT (C2PA, 02-10-2026).
- **Ilustración de la pareja:** sello de identidad. Va en el avatar (ficha de Google, bloque de operador), en la banda de precio de la home, en el pie y como mucho en una sección por página (`sello`). Nunca sustituye a fotos reales de trabajos ni de Tamar y David (M0.4), ni va en la cabecera de negocios.
- `pareja.svg`: vectorizada en local (vtracer) a partir de `original/identidad-chatgpt.png`, recorte 700×600 en (70, 30) a 2×, y optimizada con svgo. No lleva C2PA porque es un trazado nuevo, pero el origen sigue siendo IA: no se presenta como dibujo propio. Recomendado: que la redibuje un ilustrador antes de imprimirla o registrarla.
- **Wordmark** rehecho con Fredoka Bold: «T» y «D» en `gris`, y «&» y los puntos de las íes en `rosa`, con el destello rosa arriba a la derecha.
- **Monograma** «T&D» blanco sobre círculo `rosa`, para cuando la ilustración no cabe.

| Archivo (`brand/tidi/`)                                                         | Para                                         |
| ------------------------------------------------------------------------------- | -------------------------------------------- |
| `wordmark.svg`, `wordmark-negro.svg`, `wordmark-blanco.svg`                     | Logo de Ti&Di                                |
| `monograma.svg`                                                                 | Icono pequeño                                |
| `png/avatar-512.png`, `png/avatar-128.webp`                                     | Avatar ilustrado (ficha, bloque de operador) |
| `pareja.svg`                                                                    | Ilustración vectorial (sello en la web)      |
| `og.html` → `public/og.png` (captura de 1200×630 con Playwright)                | Imagen por defecto al compartir              |
| `monograma.svg` → `public/favicon.svg`, `public/favicon.ico`, `public/logo.png` | Favicon y logo de los datos estructurados    |

## Regenerar

Los SVG salen de las fuentes reales; no se editan a mano.

```bash
python -m venv .venv && .venv/bin/pip install fonttools uharfbuzz
.venv/bin/python brand/generar.py   # SVG (texto trazado con kerning de HarfBuzz)
brand/exportar.sh                   # PNG e ICO (resvg + ImageMagick)
```
