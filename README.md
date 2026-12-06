# Sibarita - Web y carta digital

Web estática de **Sibarita** (Plaza Moyúa, Bilbao): platos calientes al momento, bocadillos de masa madre, crepes de trigo sarraceno, postres, café y bebidas.

Está desarrollada con HTML, CSS y JavaScript sin frameworks, sin dependencias externas ni proceso de compilación, pensada para publicarse directamente en GitHub Pages. Reutiliza el motor de carta del proyecto *Chiringuito del Río Cofío* con una identidad visual propia: mantel de cuadros vichy en acuarela, tipografía caligráfica y platos dispuestos sobre una pauta de cuaderno escolar.

## Características principales

- **Carta centralizada en un único archivo:** toda la información del local y los platos se gestiona desde `js/menu.js`.
- **Renderizado seguro y ligero:** `js/app.js` genera el DOM mediante `textContent` (sin insertar HTML dinámico) e incluye barra de navegación con seguimiento automático de la sección visible al hacer scroll.
- **Gestión de disponibilidad y etiquetas:** permite ocultar platos agotados (`disponible: false`), mostrar etiquetas dietéticas (`vegana`, `veggie`, `singluten`) y generar automáticamente la leyenda de alérgenos.
- **Tipografías autoalojadas:** las fuentes se sirven en formato `.woff2` desde `assets/fonts/` en lugar de cargarse desde CDN externos, lo que mejora la velocidad de carga, evita fallos si cae un servicio externo y evita enviar la IP del visitante a terceros (RGPD).
- **Generador de código QR:** incluye `generar_qr.py` para crear un QR listo para imprimir en mostrador, mesas o packaging.

## Estructura del proyecto

```text
SIBARITA/
├── index.html          Estructura HTML de la carta y el pie de página
├── css/
│   └── styles.css      Estilos, paleta de colores, tipografías y pauta de cuaderno
├── js/
│   ├── menu.js         Datos de la carta y del local (archivo principal de edición)
│   └── app.js          Motor que construye la web a partir de MENU en js/menu.js
├── assets/
│   ├── favicon.svg     Icono de la pestaña del navegador
│   ├── vichy.svg       Patrón del mantel de cuadros en SVG escalable
│   └── fonts/          Tipografías locales en formato .woff2
└── generar_qr.py       Script en Python para generar el código QR de la carta
```

## Cómo actualizar la carta

Toda la información editable se encuentra en el objeto `MENU` dentro de [js/menu.js](js/menu.js). No es necesario modificar `index.html` ni `js/app.js` para cambios habituales.

| Qué quieres hacer | Cómo hacerlo en `js/menu.js` |
| --- | --- |
| Cambiar un precio fijo | Edita el valor numérico de `precio` (ejemplo: `precio: 7.5`) |
| Mostrar varios precios o un rango | Usa `precioTexto` en lugar de `precio` (ejemplo: `precioTexto: "2,80 / 3,00"`) |
| Ocultar un plato agotado | Añade `disponible: false` dentro del objeto del plato |
| Añadir un plato nuevo | Copia un objeto `{ ... }` dentro de `items` y actualiza sus campos |
| Añadir etiquetas dietéticas | Usa `tags: ["vegana"]`, `["veggie"]` o `["singluten"]` |
| Indicar alérgenos | Añade `alergenos: [...]` con claves definidas en el bloque `alergenos` |
| Añadir o reordenar secciones | Copia o mueve un bloque dentro de `secciones` usando un `id` único |
| Actualizar contacto u horarios | Edita las propiedades del bloque `local` (`telefono`, `whatsapp`, `horarios`, `direccion`, `mapsUrl`) |

### Claves de alérgenos disponibles

En `MENU.alergenos` están definidas las siguientes claves:

`gluten`, `huevo`, `lacteos`, `pescado`, `frutos_secos`, `apio`, `mostaza`, `sulfitos`, `soja`.

> **Aviso antes de publicar:** los platos y precios de `js/menu.js` corresponden a la carta de Sibarita (Plaza Moyúa, Bilbao), pero los datos de contacto (`telefono`, `whatsapp`, `instagram`) y `horarios` son valores de ejemplo. Sustitúyelos por los reales antes de poner la web en producción.

## Tipografías y personalización visual

- **Tipografías incluidas en `assets/fonts/`:**
  - `Sofia`: títulos y encabezados.
  - `Playwrite ES` (Playwrite España): nombres de los platos.
  - `Cizgili` (UlusalOkul Çizgili): precios.
  - `Comfortaa`: descripciones y textos secundarios.
- Conviene revisar la licencia de cada tipografía antes de su uso comercial definitivo.
- Las variables de color, ancho máximo (`--ancho`) y grosor del trazo de los platos (`--grosor-platos`) se pueden ajustar en el bloque `:root` de [css/styles.css](css/styles.css).

## Probar en local

Si abres `index.html` directamente con doble clic (`file://`), el navegador puede bloquear la carga de fuentes locales por seguridad. Para probar la web correctamente, levanta un servidor estático desde la raíz del proyecto:

```bash
# Linux / macOS
python3 -m http.server 8000

# Windows (PowerShell o CMD)
python -m http.server 8000
```

Después abre `http://localhost:8000` en tu navegador.

## Publicar en GitHub Pages

1. Sube el proyecto a tu repositorio de GitHub (por ejemplo, `SIBARITA`):

```bash
git add .
git commit -m "Actualiza la web de Sibarita"
git push origin main
```

2. Si partes de un repositorio nuevo:

```bash
git init
git add .
git commit -m "Web de Sibarita"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/SIBARITA.git
git push -u origin main
```

3. En GitHub, entra en **Settings > Pages**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`, y guarda. En 1 o 2 minutos la web estará disponible en `https://TU_USUARIO.github.io/SIBARITA/`.

## Generar el código QR

El script [generar_qr.py](generar_qr.py) genera `qr_sibarita.svg`, un código QR **vectorial**, en **negro** y **sin fondo** (transparente), que apunta a la carta en `https://sibarita.eus/`. Al ser vectorial se puede ampliar a cualquier tamaño sin perder calidad y abrir en Illustrator, Inkscape, Canva o Figma. Usa corrección de errores `H` (sigue leyéndose con hasta un 30 % dañado).

1. Instala la dependencia necesaria:

```bash
pip install qrcode
```

2. Ejecuta el script:

```bash
python generar_qr.py
```

Para otra dirección: `python generar_qr.py https://otra-url.com/`

Imprímelo sobre una superficie clara a un tamaño mínimo de `4 x 4 cm` y comprueba su lectura con varios teléfonos antes de plastificarlo o colocarlo en mesas y envases.
