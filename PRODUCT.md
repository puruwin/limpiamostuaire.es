# Product

<!-- impeccable:product-schema 1 -->

Registro de producto de limpiamostuaire.es para el trabajo de diseño con la skill `impeccable`. La identidad visual está en [`DESIGN.md`](DESIGN.md); los datos del negocio, en [`src/data/business.ts`](src/data/business.ts), y la tarifa, en [`src/data/tarifa.ts`](src/data/tarifa.ts). Si algo de aquí choca con esos ficheros, mandan ellos y este se corrige.

## Platform

web

## Users

Gente con aire acondicionado tipo split en la zona de Benidorm (Benidorm, Finestrat, La Vila Joiosa, La Nucía, Polop, Callosa d'en Sarrià, Calp, L'Alfàs del Pi y Altea). Tres públicos, cada uno con su página:

1. **Casas** (`/`, `/precios/`): particulares que notan mal olor, goteo o que el aparato enfría menos, o que quieren limpiarlo antes del verano. Muchos buscan el problema, no el servicio (páginas de «huele mal», «gotea», «cada cuánto» y «filtros»).
2. **Negocios** (`/negocios/`): locales, oficinas y comercios con varios equipos. Se espera que sean la principal fuente de contactos. Precio sin IVA y con factura.
3. **Apartamentos turísticos** (`/apartamentos-turisticos/`): propietarios y gestores que necesitan el servicio entre estancias y a menudo sin estar presentes.

Parte del público es extranjero y lee en inglés (`/en/`).

## Product Purpose

Que alguien de la zona encuentre el servicio (en Google, en el mapa o por recomendación), entienda qué incluye y cuánto cuesta, y escriba por WhatsApp, llame o mande el formulario con fotos. El éxito se mide en contactos.

## Positioning

- **Precio publicado** por número de splits y con el IVA claro, más bajo por equipo cuantos más se limpian en la misma visita. Ningún competidor de la zona publica descuento por varios equipos.
- **Limpieza en profundidad del split**, con batería y turbina, no solo los filtros. Se explica qué se hace y por qué, sin tutorial.
- **Gente de verdad:** Ti&Di (Tamar y David) es el operador en Benidorm, con nombre, cara y fotos de sus propios trabajos.

## Operating Context

- Marca paraguas «Limpiamos tu aire» con operadores locales; Ti&Di es el de Benidorm. Jerarquía de marcas en [`DESIGN.md`](DESIGN.md#jerarquía-de-marcas).
- El contacto llega sobre todo desde el móvil: teléfono en la franja superior de todas las páginas, WhatsApp en la cabecera desde `md` y flotante en móvil, con saludo según la página.
- Formulario de presupuesto con hasta 5 fotos de 10 MB, que funciona sin JS. Contrato en [`src/data/quote-form.ts`](src/data/quote-form.ts).
- Atención de lunes a viernes, de 8:00 a 20:00.

## Capabilities and Constraints

- Sitio estático Astro + TypeScript strict + Tailwind, en un VPS con Caddy; endpoint Node en `server/`. JS mínimo: el menú móvil y el formulario. Nada de librerías de UI ni de animación.
- Rendimiento: objetivo Lighthouse móvil ≥ 95 (no está en el CI). Fuente Figtree autoalojada; vídeos con póster y carga diferida; el primer pantallazo es texto o imagen ligera, nunca vídeo.
- Dos idiomas con paridad: ES en la raíz y EN en `/en/`. EN adapta, pero no dice nada que no diga ES.
- Sin modo oscuro.
- CI obligatorio (`check:seo`, `check:claims`, `check:contact`, `check:i18n`, `check:csp`, lint, tests). Ningún cambio de diseño vale si rompe alguno.

## Brand Commitments

- Nombre de la web y del servicio: **Limpiamos tu aire**. Operador en Benidorm: **Ti&Di**, nunca en la cabecera junto al logo paraguas. El rosa es de Ti&Di; el paraguas no lo usa.
- Voz: directa, de tú, solo con datos confirmados.
- **Sin ROESB:** no se habla de desinfección, eliminar bacterias o virus ni efectos biocidas, ni en texto ni con iconos que lo sugieran (escudos, gérmenes tachados). Lo vigila `check:claims`.
- **Nada de imágenes generadas con IA** en trabajos, galerías ni ambiente. La ilustración de Ti&Di (ChatGPT) solo se usa como avatar o logo. Lo vigila `check:claims`.

## Evidence on Hand

- Fotos propias de antes y después y de cada paso en [`src/data/trabajos.ts`](src/data/trabajos.ts) y [`src/data/pasos.ts`](src/data/pasos.ts), con el municipio de cada trabajo. Se publican con permiso y David sale con la cara.
- Reseñas: solo las reales de la ficha de Google de Ti&Di, tal cual, en [`src/data/resenas.ts`](src/data/resenas.ts). Mientras esté vacía, el bloque no sale.
- **No existen y no se inventan:** testimonios, clientes con nombre, cifras de trabajos, años de experiencia, certificaciones ni equipo. Tampoco se diseñan elementos que los simulen: estrellas propias, contadores («+500 clientes»), logos de clientes ni sellos de confianza.

## Product Principles

1. **Solo lo confirmado.** Lo que falta se deja fuera, no se rellena.
2. **El precio, a la vista.** Quien llega desde Google ve el «desde» sin hacer scroll en móvil.
3. **El contacto, siempre a mano.** Ninguna página termina sin un camino para escribir o llamar.
4. **Los trabajos reales son la prueba.** Lo que se ve es de Ti&Di.
5. **Dos idiomas iguales.** Quien lee en inglés no cae en el español a mitad de camino.

## Accessibility & Inclusion

- Objetivo: WCAG 2.2 AA. ESLint con reglas de accesibilidad en el CI es el mínimo, no la prueba de cumplimiento.
- Contrastes de [`DESIGN.md`](DESIGN.md#paleta-a--mar-y-arena): `acento` solo en texto grande, `calido` nunca para texto.
- Zonas de toque de al menos 44 × 44 px; foco visible en todo lo interactivo; nada se comunica solo con color.
- Se respeta `prefers-reduced-motion` y la web sigue siendo usable al 200 % de zoom.
