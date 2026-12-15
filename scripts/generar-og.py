"""Genera las imágenes para compartir (og:image) de public/og/<idioma>/.

Uso:  python scripts/generar-og.py     (desde la raíz del repo)
Requiere: Pillow  (pip install pillow)

1200×630 a partir de las fotos propias de src/assets/. Lo importante va en el
cuadrado central de 630 px, que es lo que enseñan las miniaturas de WhatsApp.
Los rótulos (ANTES/DESPUÉS) salen de TEXTOS, uno por idioma: para cambiarlos
se edita este fichero y se vuelve a ejecutar, nunca la imagen a mano.
Cada página la elige en su frontmatter: image.src = /og/<idioma>/<clave>.jpg.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
ASSETS = RAIZ / "src" / "assets"
SALIDA = RAIZ / "public" / "og"
FUENTE = RAIZ / "brand" / "fuentes" / "Fredoka.ttf"
TINTA = "#413d42"  # DESIGN.md (gris de Ti&Di)
FONDO = "#ffffff"
W, H = 1200, 630

TEXTOS = {
    "es": {"antes": "ANTES", "despues": "DESPUÉS"},
    "en": {"antes": "BEFORE", "despues": "AFTER"},
}

# Clave de página -> foto (una) o par (antes, después).
IMAGENES = {
    "inicio": "fotos/portada.jpg",
    "benidorm": "fotos/cepillado.jpg",
    "negocios": "fotos/escalera.jpg",
    "precios": ("trabajos/polop-filtros-antes.jpg", "trabajos/polop-filtros-despues.jpg"),
    "apartamentos-turisticos": ("trabajos/polop-lamas-antes.jpg", "trabajos/polop-lamas-despues.jpg"),
}


def cubrir(ruta, w, h):
    """Escala y recorta al centro para llenar w×h."""
    im = Image.open(ASSETS / ruta).convert("RGB")
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def fuente(tam):
    f = ImageFont.truetype(str(FUENTE), tam)
    try:
        f.set_variation_by_name("SemiBold")
    except (OSError, ValueError):
        pass
    return f


def rotulo(d, x, y, texto, anchor):
    f = fuente(40)
    caja = d.textbbox((x, y), texto, font=f, anchor=anchor)
    d.rounded_rectangle(
        (caja[0] - 18, caja[1] - 12, caja[2] + 18, caja[3] + 12), 999, fill=TINTA
    )
    d.text((x, y), texto, font=f, fill=FONDO, anchor=anchor)


def par(antes, despues, textos):
    lienzo = Image.new("RGB", (W, H), FONDO)
    lienzo.paste(cubrir(antes, 598, H), (0, 0))
    lienzo.paste(cubrir(despues, 598, H), (602, 0))
    d = ImageDraw.Draw(lienzo)
    # Junto a la unión, para que quepan en el cuadrado central.
    rotulo(d, 582, 44, textos["antes"], "ra")
    rotulo(d, 618, 44, textos["despues"], "la")
    return lienzo


for idioma, textos in TEXTOS.items():
    (SALIDA / idioma).mkdir(parents=True, exist_ok=True)
    for clave, origen in IMAGENES.items():
        im = par(*origen, textos) if isinstance(origen, tuple) else cubrir(origen, W, H)
        im.save(SALIDA / idioma / f"{clave}.jpg", quality=82, optimize=True, progressive=True)
        print(f"public/og/{idioma}/{clave}.jpg")
