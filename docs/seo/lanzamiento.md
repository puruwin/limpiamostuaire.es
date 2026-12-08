# Lanzamiento en buscadores (M5.2)

Lo que hace el código ya está: producción con `SITE_ENV=production` (variable de Actions), sitemap en `https://limpiamostuaire.es/sitemap.xml` y aviso a IndexNow en cada deploy ([indexnow.md](indexnow.md)). Esto es lo que necesita las cuentas de David, en este orden.

## 1. Google Search Console (propiedad de dominio)

1. [search.google.com/search-console](https://search.google.com/search-console) → *Añadir propiedad* → **Dominio** → `limpiamostuaire.es` (sin `https://` ni `www`).
2. Google da un registro TXT (`google-site-verification=…`). En Hostinger: *Dominios → limpiamostuaire.es → DNS / Nameservers → Añadir registro*: tipo `TXT`, nombre `@`, valor el que da Google, TTL por defecto. Anótalo en [../dns.md](../dns.md).
3. *Verificar*. Si falla, espera 10–30 min a que propague y vuelve a intentarlo.
4. *Sitemaps* → enviar `sitemap.xml`. Tiene que quedar en *Correcto* con 22 URLs (las de `dist/` sin 404 ni resultados del formulario).
5. *Inspección de URLs* → pegar cada una y *Solicitar indexación* (hay un cupo diario, unas 10):
   - `https://limpiamostuaire.es/`
   - `https://limpiamostuaire.es/precios/`
   - `https://limpiamostuaire.es/benidorm/`
   - `https://limpiamostuaire.es/negocios/`
   - `https://limpiamostuaire.es/apartamentos-turisticos/`
   - `https://limpiamostuaire.es/como-lo-hacemos/`
   - `https://limpiamostuaire.es/en/`
   - `https://limpiamostuaire.es/en/prices/`

## 2. Bing Webmaster Tools

1. [bing.com/webmasters](https://www.bing.com/webmasters) → entrar con una cuenta Microsoft → **Importar desde Google Search Console**. Trae la propiedad verificada y el sitemap; no hace falta otro registro DNS.
2. Comprobar en *Sitemaps* que está `https://limpiamostuaire.es/sitemap.xml`.

## 3. IndexNow, envío inicial

Una vez, después del paso 2: GitHub → *Actions* → **indexnow** → *Run workflow*. Envía todas las URLs del sitemap publicado; tiene que acabar con `200` o `202`. Desde entonces, cada deploy a producción envía solo lo nuevo o cambiado.

## 4. Ficha de Google

La web de la ficha apunta a `https://limpiamostuaire.es/benidorm/?utm_source=google&utm_medium=organic&utm_campaign=gbp` ([../ficha-google.md](../ficha-google.md)). Comprobación en Umami: [../despliegue.md](../despliegue.md), paso 4 de la verificación.

## Después

- A la semana: Search Console → *Páginas*. Las 22 tienen que acabar en *Indexadas*; las que salgan en *Rastreada: actualmente sin indexar* se revisan en M7.6.
- Bing tarda más que Google; con IndexNow suele bajar a días.
