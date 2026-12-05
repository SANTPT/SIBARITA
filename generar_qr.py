#!/usr/bin/env python3
"""Genera el código QR de la carta para imprimir en las mesas.

Uso:
    python generar_qr.py
    (o pasando otra URL: python generar_qr.py https://otra-url.com/)

Genera 'qr_sibarita.png' en alta resolución con corrección de errores H,
color negro y fondo transparente.
"""

import sys
import qrcode
from qrcode.constants import ERROR_CORRECT_H

URL_POR_DEFECTO = "https://santpt.github.io/SIBARITA/"
COLOR_QR = "black"          # Negro puro (#000000)
FONDO = "transparent"       # Sin fondo (canal alfa transparente)


def main() -> None:
    # Usa el argumento si se pasa uno; si no, usa la URL de SIBARITA por defecto
    url = sys.argv[1] if len(sys.argv) == 2 else URL_POR_DEFECTO

    qr = qrcode.QRCode(
        version=1,
        error_correction=ERROR_CORRECT_H,
        box_size=20,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    # Crear la imagen en negro con fondo transparente
    imagen = qr.make_image(fill_color=COLOR_QR, back_color=FONDO)

    imagen.save("qr_sibarita.png")

    print("-" * 50)
    print(f"¡QR generado con éxito para: {url}")
    print(f"Archivo guardado como: qr_sibarita.png ({imagen.size[0]}x{imagen.size[1]} px)")
    print("Consejo: Imprimir sobre una superficie clara y probar antes de plastificar.")
    print("-" * 50)


if __name__ == "__main__":
    main()