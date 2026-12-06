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
   Tipo de plato: tipo: "carne" | "pescado" | "vegetariano"

   ⚠ ALÉRGENOS: BORRADOR SIN VERIFICAR. Se han deducido de los ingredientes
     de cada plato y de cómo se suelen preparar, NO de las fichas técnicas.
     Revisa cada lista con tus recetas y las etiquetas de tus proveedores
     (sobre todo caldos, salsas, panes, masas, encurtidos y toppings)
     antes de publicar. Las cremas, el café y los refrescos no llevan
     ninguno en el borrador porque no hay datos suficientes.

   Platos y precios: carta para clientes (PDF) de Sibarita · Plaza Moyúa.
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
    cacahuetes: { icono: "05_cacahuetes.svg", nombre: "Cacahuetes" },
    soja: { icono: "06_soja.svg", nombre: "Soja" },
    lacteos: { icono: "07_lacteos.svg", nombre: "Lácteos" },
    frutos_cascara: { icono: "08_frutos_de_cascara.svg", nombre: "Frutos de cáscara" },
    apio: { icono: "09_apio.svg", nombre: "Apio" },
    mostaza: { icono: "10_mostaza.svg", nombre: "Mostaza" },
    sesamo: { icono: "11_sesamo.svg", nombre: "Sésamo" },
    sulfitos: { icono: "12_sulfitos.svg", nombre: "Sulfitos" },
    altramuces: { icono: "14_altramuces.svg", nombre: "Altramuces" },
    moluscos: { icono: "15_moluscos.svg", nombre: "Moluscos" }
  },

  secciones: [
    {
      id: "principales",
      titulo: "Principales",
      nota: "Cocina caliente preparada al momento.",
      items: [
        { nombre: "Salmón a baja temperatura", alergenos: ["pescado"], tipo: "pescado", descripcion: "Salsa cítrica con un toque de eneldo, arroz salvaje y bimi.", precio: 16.5 },
        { nombre: "Taco de merluza a baja temperatura", alergenos: ["pescado", "soja", "lacteos", "sesamo"], tipo: "pescado", descripcion: "Mantequilla de miso, puré de patata y sésamo y espárrago verde.", precio: 15.0 },
        { nombre: "Carrillera a baja temperatura", alergenos: ["lacteos", "sulfitos"], tipo: "carne", descripcion: "Salsa de vino tinto y chocolate negro, parmentier y gajo de col asada.", precio: 15.5 },
        { nombre: "Pechuga de pollo a baja temperatura", alergenos: ["lacteos"], tipo: "carne", descripcion: "Salsa de setas, arroz y bimi o espárrago verde.", precio: 10.5 },
        { nombre: "Tofu ahumado al miso y sésamo", alergenos: ["soja", "sesamo"], descripcion: "Escalivada asada y quinoa.", precio: 12.5, tags: ["vegana"] }
      ]
    },
    {
      id: "cremas",
      titulo: "Cremas",
      nota: "Calientes, para entrar en calor.",
      items: [
        { nombre: "Crema de calabaza asada", descripcion: "Cremosa, 100 % vegetal y con sabor a calabaza asada.", precio: 5.5 },
        { nombre: "Crema de coliflor tostada", descripcion: "Suave y sedosa con un punto tostado.", precio: 6.0 }
      ]
    },
    {
      id: "quiches",
      titulo: "Quiches",
      nota: "Precio por porción.",
      items: [
        { nombre: "Pato, cebolla caramelizada y calabaza", alergenos: ["gluten", "huevos", "lacteos"], tipo: "carne", descripcion: "Pato confitado, cebolla caramelizada y calabaza.", precio: 6.5 },
        { nombre: "Col, queso azul y nueces", alergenos: ["gluten", "huevos", "lacteos", "frutos_cascara"], descripcion: "Col, queso azul y nueces.", precio: 6.0 },
        { nombre: "Puerro y queso Idiazabal DOP", alergenos: ["gluten", "huevos", "lacteos"], descripcion: "Puerro y queso Idiazabal DOP.", precio: 7.0 },
        { nombre: "Beicon, trufa y cebolla caramelizada", alergenos: ["gluten", "huevos", "lacteos"], tipo: "carne", descripcion: "Beicon, trufa y cebolla caramelizada.", precio: 6.5 },
        { nombre: "Clásica de bacon y queso", alergenos: ["gluten", "huevos", "lacteos"], tipo: "carne", descripcion: "Bacon y queso fundente.", precio: 5.8 },
        { nombre: "Vegana de calabaza, piquillo, tofu y nueces", alergenos: ["gluten", "soja", "frutos_cascara"], descripcion: "Calabaza asada, piquillo, tofu ahumado y nueces.", precio: 6.5, tags: ["vegana"] }
      ]
    },
    {
      id: "bocadillos",
      titulo: "Bocadillos",
      nota: "En pan de masa madre.",
      items: [
        { nombre: "Pato confitado deshilachado", alergenos: ["gluten", "sulfitos"], tipo: "carne", descripcion: "Cebolla morada encurtida y eneldo.", precio: 11.0 },
        { nombre: "Pollo a baja temperatura", alergenos: ["gluten", "lacteos", "mostaza", "frutos_cascara"], tipo: "carne", descripcion: "Manzana, salsa de mostaza de Dijon con miel y crema de queso, fruto seco y mezclum.", precio: 10.5 },
        { nombre: "Heura", alergenos: ["gluten", "soja", "sulfitos"], descripcion: "Crema de piquillo y calabaza asada, cebolla morada encurtida y rúcula.", precio: 11.5, tags: ["vegana"] },
        { nombre: "Carrillera a baja temperatura (caliente)", alergenos: ["gluten", "sulfitos"], tipo: "carne", descripcion: "Salsa brava y rúcula.", precio: 11.5 }
      ]
    },
    {
      id: "postres",
      titulo: "Postres y café",
      nota: "Café de filtro de Colombia o Kenia.",
      items: [
        { nombre: "Mousse de chocolate blanco y haba tonka", alergenos: ["huevos", "lacteos"], descripcion: "Suave y aromática.", precio: 5.5 },
        { nombre: "Cookies de chocolate y avellanas", alergenos: ["gluten", "huevos", "lacteos", "frutos_cascara"], descripcion: "Con trozos de chocolate y avellanas.", precio: 4.0 },
        { nombre: "Coulant de chocolate", alergenos: ["gluten", "huevos", "lacteos"], descripcion: "Bizcocho de chocolate con interior fundente.", precio: 6.5 },
        { nombre: "Crema / natilla de castaña", alergenos: ["huevos", "lacteos"], descripcion: "Elaborada con castaña.", precio: 6.0 },
        { nombre: "Café de filtro — Colombia / Kenia", descripcion: "Preparado en filtro (Colombia 2,80 € · Kenia 3,00 €).", precioTexto: "2,80 € / 3,00 €" }
      ]
    },
    {
      id: "crepes",
      titulo: "Crepes",
      nota: "Solo por la tarde · de trigo sarraceno, dulces y saladas.",
      items: [
        { nombre: "Crepe dulce con 2 toppings a elegir", alergenos: ["huevos", "lacteos", "frutos_cascara", "cacahuetes"], descripcion: "Elige dos entre crema de chocolate, caramelo, praliné de pistacho, praliné/crema de avellana, sirope de arce, mermelada, castañas, crema de cacahuete, nueces, almendras tostadas, plátano, fresas o manzana/pera.", precio: 5.5 },
        { nombre: "Queso Idiazabal DOP, manzana laminada y nueces tostadas", alergenos: ["huevos", "lacteos", "frutos_cascara"], precio: 6.5 },
        { nombre: "Pollo a baja temperatura con crema de queso trufada", alergenos: ["huevos", "lacteos"], tipo: "carne", precio: 7.0 },
        { nombre: "Calabaza asada, queso de cabra, miel y almendras tostadas", alergenos: ["huevos", "lacteos", "frutos_cascara"], precio: 6.5 }
      ]
    },
    {
      id: "bebidas",
      titulo: "Bebidas",
      nota: "Para tomar aquí o llevarte a casa.",
      items: [
        { nombre: "Vino tinto / Vino blanco", alergenos: ["sulfitos"], descripcion: "Botellita individual (187,5 ml).", precio: 3.8 },
        { nombre: "Cerveza clásica o especial / Cerveza tostada o 0,0", alergenos: ["gluten"], descripcion: "Servicio en mesa o para llevar.", precioTexto: "2,50 € / 2,70 €" },
        { nombre: "Refrescos / Agua mineral", descripcion: "Refresco 2,20 € · Agua 1,80 €.", precioTexto: "2,20 € / 1,80 €" },
        { nombre: "Cervezas con alcohol para llevar (3 opciones)", alergenos: ["gluten"], descripcion: "Tostada/artesana (3,20 €) · Rubia/IPA (3,40 €) · Abadía/reserva (4,20 €).", precioTexto: "3,20 € – 4,20 €" },
        { nombre: "Vinos de 750 ml para llevar (3 opciones)", alergenos: ["sulfitos"], descripcion: "Tinto crianza (13,50 €) · Blanco/txakoli (13,00 €) · Espumoso/cava o rosado (14,50 €).", precioTexto: "13,00 € – 14,50 €" }
      ]
    }
  ]
};
