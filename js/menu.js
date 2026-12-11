/* ============================================================
   SIBARITA — Datos de la carta
   ------------------------------------------------------------
   Este archivo es la ÚNICA fuente de datos de la web.
   Para cambiar la carta, edita solo este archivo:

   - Cambiar un precio  -> edita el número "precio"
   - Quitar un plato    -> pon "disponible: false" (o borra la línea)
   - Añadir un plato    -> copia un objeto { ... } y cámbialo
   - Añadir una sección -> copia un bloque de "secciones" con un id único

   Etiquetas (tags) admitidas: "vegana", "veggie", "singluten"
   Alérgenos: alergenos: ["gluten", "huevos", ...] con las claves del bloque "alergenos"
   Tipo de plato: tipo: "carne" | "vegetariano" (icono antes de los alérgenos)
   Nota de sección en varias líneas: separa las líneas con \n
   Lista dentro de una sección (p. ej. leches del café):
     intro: { texto: "...", lista: ["...", "..."] }
   Precios por tamaño (p. ej. cafés): en lugar de "precio", pon
     tamanos: [{ nombre: "Pequeño", precio: 1.8 }, { nombre: "Grande", precio: 3.0 }]
     Junto al nombre se ve el rango ("1,80 – 3,00 €") y debajo cada tamaño.
   Lista dentro de un plato (p. ej. toppings de la crepe):
     opciones: { texto: "A elegir entre:", lista: ["...", "..."] }

   Alérgenos, platos, textos y precios: copiados de la carta física
   definitiva (cartaDefinitiva.pdf), en el mismo orden.

   ⚠ Teléfono, WhatsApp y horarios siguen siendo DE EJEMPLO
     (no vienen en el PDF). Sustitúyelos antes de publicar.
   ============================================================ */

const MENU = {
  local: {
    nombre: "Sibarita",
    lema: "Platos calientes al momento · Bocadillos de masa madre · Postres · Crepes de trigo sarraceno por la tarde",
    aviso: "A cualquier hora: cocina caliente preparada al momento. Por la tarde: estrenamos nuestras crepes de trigo sarraceno dulces y saladas.",
    direccion: "Plaza Moyúa · Bilbao",
    mapsUrl: "https://maps.google.com/?q=Plaza+Moyúa+Bilbao",
    telefono: "600 000 000",
    whatsapp: "34600000000",   // con prefijo de país, sin espacios ni +
    instagram: "",             // p. ej. "@sibarita.bilbao"
    horarios: [
      { dias: "Lunes a viernes", horas: "12:00 – 16:00" },
      { dias: "Sábados", horas: "12:00 – 15:00" }
    ]
  },

  /* ---------- Alérgenos ----------
     Los 14 alérgenos de declaración obligatoria (Reglamento UE 1169/2011,
     anexo II), en el orden oficial. Iconos en assets/alergenos/.
     En cada plato: alergenos: ["gluten", "huevos", "lacteos"]            */
  alergenos: {
    gluten: { icono: "01_gluten.svg", nombre: "Gluten" },
    crustaceos: { icono: "02_crustaceos.svg", nombre: "Crustáceos" },
    huevos: { icono: "03_huevos.svg", nombre: "Huevos" },
    pescado: { icono: "04_pescado.svg", nombre: "Pescado" },
    cacahuetes: { icono: "05_cacahuetes.svg", nombre: "Cacahuete" },
    soja: { icono: "06_soja.svg", nombre: "Soja" },
    lacteos: { icono: "07_lacteos.svg", nombre: "Leche" },
    frutos_cascara: { icono: "08_frutos_de_cascara.svg", nombre: "Frutos de cáscara" },
    apio: { icono: "09_apio.svg", nombre: "Apio" },
    mostaza: { icono: "10_mostaza.svg", nombre: "Mostaza" },
    sesamo: { icono: "11_sesamo.svg", nombre: "Sésamo" },
    sulfitos: { icono: "12_sulfitos.svg", nombre: "Sulfitos" },
    altramuces: { icono: "14_altramuces.svg", nombre: "Altramuces" },
    moluscos: { icono: "15_moluscos.svg", nombre: "Moluscos" }
  },

  /* ---------- Tipo de plato ----------
     Iconos que en la carta física van delante de los alérgenos.
     En cada plato: tipo: "carne" o tipo: "vegetariano"                  */
  tipos: {
    vegetariano: { icono: "16_vegetariano.svg", nombre: "Vegetariano" },
    carne: { icono: "17_carne.svg", nombre: "Carne" }
  },

  secciones: [
    {
      id: "principales",
      titulo: "Principales",
      nota: "Cocina caliente preparada a baja temperatura.",
      items: [
        { nombre: "Salmón", descripcion: "Salsa cítrica con un toque de eneldo, arroz salvaje y tomate cherry asado.", alergenos: ["pescado", "lacteos", "sulfitos"], precio: 16.0 },
        { nombre: "Bacalao marinado", descripcion: "Mantequilla de miso, puré de patata, sésamo y bimi.", alergenos: ["pescado", "soja", "lacteos", "sesamo"], precio: 15.5 },
        { nombre: "Carrillera de cerdo", tipo: "carne", descripcion: "Salsa de vino tinto con chocolate negro, parmentier y col asada.", alergenos: ["sulfitos", "lacteos"], precio: 15.5 },
        { nombre: "Pechuga de pollo", descripcion: "Salsa de setas, arroz salvaje y bimi.", alergenos: ["lacteos"], precio: 11.5 }
      ]
    },
    {
      id: "cremas",
      titulo: "Cremas",
      nota: "Calientes, para entrar en calor.",
      items: [
        { nombre: "Crema de calabaza asada", tipo: "vegetariano", descripcion: "Cremosa, 100% vegetal y con sabor a calabaza asada.", alergenos: ["lacteos"], precio: 6.0 },
        { nombre: "Crema de coliflor tostada", tipo: "vegetariano", descripcion: "Suave y sedosa con un punto tostado.", alergenos: ["lacteos"], precio: 6.0 },
        { nombre: "Sopa de miso", tipo: "vegetariano", descripcion: "Huevo a baja temperatura, tofu, col y sésamo.", alergenos: ["huevos", "sulfitos", "sesamo", "soja"], precio: 6.5 }
      ]
    },
    {
      id: "quiches",
      titulo: "Quiches",
      nota: "Porciones individuales completamente artesanales.\nUnidades familiares por encargo.",
      items: [
        { nombre: "Pato confitado y calabaza", descripcion: "Pato confitado, queso Emmental, cebolla caramelizada y calabaza.", alergenos: ["gluten", "huevos", "lacteos"], precio: 5.5 },
        { nombre: "Col, queso azul y nueces", descripcion: "Col, queso azul, queso Emmental y nueces.", alergenos: ["gluten", "huevos", "lacteos", "frutos_cascara"], precio: 5.5 },
        { nombre: "Puerro y queso Idiazabal DOP", descripcion: "Puerro y queso Idiazabal DOP.", alergenos: ["gluten", "huevos", "lacteos"], precio: 5.5 },
        { nombre: "Beicon, trufa y cebolla caramelizada", descripcion: "Beicon, trufa, queso Emmental y cebolla caramelizada.", alergenos: ["gluten", "huevos", "lacteos"], precio: 5.5 },
        { nombre: "Pollo, queso de cabra y miel", descripcion: "Bacon y rulo de queso de cabra.", alergenos: ["gluten", "huevos", "lacteos"], precio: 5.5 },
        { nombre: "Tofu, calabaza y nueces", tipo: "vegetariano", descripcion: "Calabaza asada, piquillo, tofu ahumado y nueces.", alergenos: ["gluten", "huevos", "lacteos", "soja", "frutos_cascara"], precio: 5.5 }
      ]
    },
    {
      id: "bocadillos",
      titulo: "Bocadillos",
      nota: "Preparados al momento.",
      items: [
        { nombre: "Pato deshilachado", descripcion: "Cebolla morada encurtida, rúcula y eneldo.", alergenos: ["gluten"], precio: 11.0 },
        { nombre: "Pollo a baja temperatura", descripcion: "Manzana, salsa de mostaza de Dijon con miel y crema de queso, almendras y rúcula.", alergenos: ["gluten", "mostaza", "lacteos", "frutos_cascara", "sulfitos"], precio: 10.5 },
        { nombre: "Heura", tipo: "vegetariano", descripcion: "Crema de piquillo, calabaza asada, cebolla morada encurtida y rúcula.", alergenos: ["gluten", "soja", "sulfitos"], precio: 11.5 },
        { nombre: "Ternera a baja temperatura", descripcion: "Salsa brava y rúcula.", alergenos: ["gluten", "sulfitos", "frutos_cascara"], precio: 11.5 }
      ]
    },
    {
      id: "postres",
      titulo: "Postres",
      nota: "Cocinados con mucho mimo.",
      items: [
        { nombre: "Mousse de chocolate negro", descripcion: "Mousse de huevo casera.", alergenos: ["huevos", "lacteos"], precio: 4.5 },
        { nombre: "Cookie de chocolate y avellanas", descripcion: "Cookies americanas con trozos de chocolate y avellanas.", alergenos: ["gluten", "huevos", "lacteos", "frutos_cascara"], precio: 4.0 },
        { nombre: "Coulant de queso manchego y frutos rojos", descripcion: "Bizcocho de queso con interior fundente y coulis de frutos rojos.", alergenos: ["gluten", "huevos", "lacteos"], precio: 4.5 },
        { nombre: "Natillas de castaña", descripcion: "Natillas caseras de castaña.", alergenos: ["huevos", "lacteos", "frutos_cascara"], precio: 4.0 }
      ]
    },
    {
      id: "crepes",
      titulo: "Crepes",
      nota: "Solo por la tarde - de trigo sarraceno, dulces y saladas.",
      items: [
        {
          nombre: "Crepe dulce con topping a elegir",
          opciones: {
            texto: "A elegir entre:",
            lista: ["crema de chocolate", "sirope de arce", "mermelada de frutos rojos", "castañas", "crema de cacahuete y miel", "nueces", "almendras tostadas", "plátano", "fresas", "manzana", "azúcar y limón", "crema Lotus", "dulce de leche"]
          },
          alergenos: ["gluten", "huevos", "lacteos", "frutos_cascara", "cacahuetes"],
          precio: 5.5
        },
        { nombre: "Queso Idiazabal DOP, manzana y nueces tostadas", descripcion: "Queso Idiazabal DOP, manzana laminada y nueces.", alergenos: ["gluten", "huevos", "lacteos", "frutos_cascara"], precio: 7.5 },
        { nombre: "Pollo a baja temperatura con crema de queso trufada", descripcion: "Pollo, queso crema y trufa.", alergenos: ["gluten", "huevos", "frutos_cascara"], precio: 7.0 },
        { nombre: "Calabaza asada, queso de cabra, miel y almendras", descripcion: "Calabaza asada, queso de cabra, miel y almendras.", alergenos: ["gluten", "huevos", "sulfitos", "frutos_cascara"], precio: 7.5 }
      ]
    },
    {
      id: "cafe",
      titulo: "Café",
      nota: "Café de especialidad tostado en Km 0.",
      intro: {
        texto: "Servidos con o sin leche de:",
        lista: ["Vaca", "Sin lactosa", "Avena", "Arroz y avellanas"]
      },
      items: [
        { nombre: "Café de filtro - Honduras", descripcion: "Con o sin leche.", tamanos: [{ nombre: "Pequeño", precio: 1.8 }, { nombre: "Mediano", precio: 2.5 }, { nombre: "Grande", precio: 3.0 }] },
        { nombre: "Café del mes - Colombia / Kenia", descripcion: "Con o sin leche.", tamanos: [{ nombre: "Pequeño", precio: 2.0 }, { nombre: "Mediano", precio: 2.7 }, { nombre: "Grande", precio: 3.2 }] }
      ]
    },
    {
      id: "bebidas",
      titulo: "Bebidas",
      nota: "Para ti o para compartir.",
      items: [
        { nombre: "Refrescos / Agua mineral", descripcion: "Refresco 2,40 € - Agua 1,80 €.", precioTexto: "2,40 € / 1,80 €" },
        { nombre: "Bebida energética", descripcion: "Red Bull te da aaalas.", precio: 3.0 },
        { nombre: "Cerveza clásica / Cerveza tostada o 0,0", descripcion: "Pregunta en barra.", alergenos: ["gluten"], precio: 2.5 },
        { nombre: "Vino tinto y blanco botella individual", descripcion: "Botellita individual 25 cl.", alergenos: ["sulfitos"], precio: 3.8 },
        { nombre: "Botella a compartir", descripcion: "Botella 75 cl.", alergenos: ["sulfitos"], precioTexto: "A consultar" }
      ]
    }
  ]
};
