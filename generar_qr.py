#!/usr/bin/env python3
"""Genera el código QR de la carta de Sibarita para imprimir en las mesas.

Uso:
    python generar_qr.py
    (o con otra URL: python generar_qr.py https://otra-url.com/)

Genera 'qr_sibarita.svg':
  - vectorial: se puede ampliar a cualquier tamaño sin perder calidad
    (vinilo, cartel, tarjeta...) y abrir en Illustrator, Inkscape, Canva o Figma;
  - negro puro (#000000) y SIN fondo (transparente);
  - corrección de errores H: sigue leyéndose con hasta un 30 % dañado.

Requisito:  pip install qrcode
"""

import sys
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_H

URL_POR_DEFECTO = "https://sibarita.eus/"
COLOR_QR = "#000000"   # negro puro
MARGEN = 4             # módulos de margen vacío alrededor (mínimo que pide el estándar)
TAMANO_MM = 50         # tamaño al abrirlo (5 cm); al ser vectorial se puede escalar sin límite
ARCHIVO = Path(__file__).with_name("qr_sibarita.svg")


def matriz_qr(url: str) -> list[list[bool]]:
    """Calcula los módulos del QR (True = cuadrado negro), sin el margen."""
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, border=0)
    qr.add_data(url)
    qr.make(fit=True)
    return qr.get_matrix()


def svg_desde_matriz(matriz: list[list[bool]]) -> str:
    """Convierte la matriz en un SVG con un único trazado negro.

    Cada fila se recorre agrupando los módulos negros seguidos en un solo
    rectángulo, así el archivo es ligero y los cuadros no dejan rendijas
    al imprimir. No se dibuja ningún fondo: lo blanco queda transparente.
    """
    tramos = []
    for y, fila in enumerate(matriz):
        x = 0
        while x < len(fila):
            if fila[x]:
                inicio = x
                while x < len(fila) and fila[x]:
                    x += 1
                ancho = x - inicio
                tramos.append(f"M{inicio + MARGEN} {y + MARGEN}h{ancho}v1h-{ancho}z")
            else:
                x += 1

    lado = len(matriz) + 2 * MARGEN
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lado} {lado}" '
        f'width="{TAMANO_MM}mm" height="{TAMANO_MM}mm" shape-rendering="crispEdges">\n'
        f'  <title>Código QR de la carta de Sibarita</title>\n'
        f'  <path fill="{COLOR_QR}" d="{"".join(tramos)}"/>\n'
        "</svg>\n"
    )


def main() -> None:
    url = sys.argv[1] if len(sys.argv) == 2 else URL_POR_DEFECTO

    matriz = matriz_qr(url)
    ARCHIVO.write_text(svg_desde_matriz(matriz), encoding="utf-8")

    print("-" * 56)
    print(f"QR generado para: {url}")
    print(f"Archivo: {ARCHIVO.name}  ({len(matriz)}x{len(matriz)} módulos, vectorial)")
    print("Negro sobre fondo transparente: imprímelo sobre una superficie")
    print("clara y escanéalo con el móvil antes de plastificar.")
    print("-" * 56)


if __name__ == "__main__":
    main()
