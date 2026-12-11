/* ============================================================
   SIBARITA — Renderizado de la carta
   Lee los datos de js/menu.js (objeto MENU) y construye la web.
   No hace falta tocar este archivo para actualizar la carta.
   (Basado en el motor de la carta del Chiringuito del Río Cofío.)
   ============================================================ */

(function () {
  "use strict";

  var ETIQUETAS = { vegana: "Vegana", veggie: "Veggie", singluten: "Sin gluten" };
  var RUTA_ICONOS = "assets/alergenos/";
  var scrollProgramado = false;
  var temporizador = null;

  // Todo el texto se inserta con textContent: nunca como HTML.
  function crear(tag, clase, texto) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  }

  function formatearPrecio(precio) {
    return precio.toFixed(2).replace(".", ",") + " €";
  }

  function obtenerPrecio(item) {
    var texto;
    if (item.tamanos && item.tamanos.length) {
      // precios por tamaño: junto al nombre solo el rango, p. ej. "1,80 – 3,00 €"
      var precios = item.tamanos.map(function (t) { return t.precio; });
      var min = Math.min.apply(null, precios), max = Math.max.apply(null, precios);
      texto = min === max ? formatearPrecio(min)
        : formatearPrecio(min).replace(" €", "") + " – " + formatearPrecio(max);
    }
    else if (typeof item.precio === "number") texto = formatearPrecio(item.precio);
    else if (!item.precioTexto) return "";
    else texto = item.precioTexto.replace(/(\d+(?:[.,]\d+)?)(?![\d.,]|\s*€)/g, "$1 €");
    // espacio fijo antes de "€": el número y su € nunca se separan de renglón
    return texto.replace(/ €/g, "\u00a0€");
  }

  /* ---------- Cabecera y pie ---------- */
  // Si un elemento no está en el HTML (p. ej. quitaste el lema o el pie),
  // se salta sin romper el resto de la carta.
  function porId(id) { return document.getElementById(id); }

  function renderizarLocal(local) {
    var lema = porId("lema");
    if (lema) lema.textContent = local.lema || "";
    var aviso = porId("aviso");
    if (aviso) aviso.textContent = local.aviso || "";

    var pedido = porId("pie-pedido");
    if (pedido && local.whatsapp) {
      var wa = crear("a", "boton", "Pedir por WhatsApp");
      wa.href = "https://wa.me/" + encodeURIComponent(local.whatsapp);
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      pedido.appendChild(wa);
    }
    if (pedido && local.telefono) {
      var tel = crear("a", "boton boton--claro", "Llamar · " + local.telefono);
      tel.href = "tel:" + local.telefono.replace(/\s+/g, "");
      pedido.appendChild(tel);
    }

    var horarios = porId("pie-horarios");
    if (horarios) {
      (local.horarios || []).forEach(function (h) {
        horarios.appendChild(crear("dt", null, h.dias));
        horarios.appendChild(crear("dd", null, h.horas));
      });
    }

    var direccion = porId("pie-direccion");
    if (direccion) direccion.textContent = local.direccion || "";
    var maps = porId("pie-maps");
    if (maps) maps.href = local.mapsUrl || "#";
  }

  /* ---------- Iconos de alérgenos y tipo de plato ---------- */
  function icono(dato, clase, prefijo) {
    var img = document.createElement("img");
    img.className = clase;
    img.src = RUTA_ICONOS + dato.icono;
    img.alt = prefijo + dato.nombre;      // lo leen los lectores de pantalla
    img.title = dato.nombre;              // se ve al pasar el ratón
    img.width = 64;
    img.height = 64;
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  // Icono de alérgeno de un plato: botón que al tocarlo (o pasar el ratón)
  // muestra el nombre al final de la fila. Solo uno a la vez en toda la carta.
  function botonAlergeno(dato) {
    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "alergeno-boton";
    boton.setAttribute("aria-label", "Contiene " + dato.nombre);
    boton.dataset.nombre = dato.nombre;
    var img = icono(dato, "alergeno", "");
    img.alt = "";
    img.removeAttribute("title");
    boton.appendChild(img);
    boton.addEventListener("click", function (e) {
      e.stopPropagation();
      var yaVisible = boton.classList.contains("ver");
      ocultarNombreAlergeno();
      if (!yaVisible) mostrarNombreAlergeno(boton);
    });
    // En pantallas táctiles un toque simula "mouseenter" antes del clic y
    // el nombre se abriría y cerraría a la vez: el hover solo con ratón.
    if (window.matchMedia("(hover: hover)").matches) {
      boton.addEventListener("mouseenter", function () { mostrarNombreAlergeno(boton); });
      boton.addEventListener("mouseleave", ocultarNombreAlergeno);
    }
    return boton;
  }

  function mostrarNombreAlergeno(boton) {
    ocultarNombreAlergeno();
    boton.classList.add("ver");
    var hueco = boton.parentNode.querySelector(".plato__alergeno-nombre");
    if (hueco) hueco.textContent = boton.dataset.nombre;
  }

  function ocultarNombreAlergeno() {
    document.querySelectorAll(".alergeno-boton.ver").forEach(function (b) {
      b.classList.remove("ver");
      var hueco = b.parentNode.querySelector(".plato__alergeno-nombre");
      if (hueco) hueco.textContent = "";
    });
  }

  /* ---------- Carta ---------- */
  function renderizarPlato(item) {
    var plato = crear("article", "plato");

    var linea = crear("div", "plato__linea");
    var nombre = crear("h3", "plato__nombre", item.nombre);
    nombre.title = item.nombre;
    linea.appendChild(nombre);

    var precio = obtenerPrecio(item);
    linea.appendChild(crear("span", "plato__precio", precio));
    plato.appendChild(linea);

    if (item.descripcion) plato.appendChild(crear("p", "plato__descripcion", item.descripcion));
    if (item.tamanos) plato.appendChild(renderizarTamanos(item.tamanos));
    if (item.opciones) plato.appendChild(renderizarLista(item.opciones, "plato__opciones"));

    var extras = crear("div", "plato__extras");
    (item.tags || []).forEach(function (t) {
      if (ETIQUETAS[t]) extras.appendChild(crear("span", "etiqueta", ETIQUETAS[t]));
    });
    var tipo = item.tipo && MENU.tipos && MENU.tipos[item.tipo];
    if (tipo) extras.appendChild(icono(tipo, "alergeno alergeno--tipo", "Plato de "));
    (item.alergenos || []).forEach(function (clave) {
      var al = MENU.alergenos && MENU.alergenos[clave];
      if (!al) {
        console.warn("Alérgeno desconocido en «" + item.nombre + "»: " + clave);
        return;
      }
      extras.appendChild(botonAlergeno(al));
    });
    if (item.alergenos && item.alergenos.length) {
      var etiquetaNombre = crear("span", "plato__alergeno-nombre");
      etiquetaNombre.setAttribute("aria-live", "polite");
      extras.appendChild(etiquetaNombre);
    }
    if (extras.childNodes.length) plato.appendChild(extras);

    return plato;
  }

  // Precios por tamaño (cafés): una pastilla por tamaño con su precio
  function renderizarTamanos(tamanos) {
    var lista = crear("ul", "plato__tamanos");
    lista.setAttribute("aria-label", "Precios por tamaño");
    tamanos.forEach(function (t) {
      var li = crear("li");
      li.appendChild(crear("span", "plato__tamano-nombre", t.nombre));
      li.appendChild(crear("span", "plato__tamano-precio", formatearPrecio(t.precio).replace(" €", " €")));
      lista.appendChild(li);
    });
    return lista;
  }

  // Texto corto seguido de una lista en columnas (leches del café,
  // toppings de la crepe dulce...): { texto: "...", lista: ["...", ...] }
  function renderizarLista(datos, clase) {
    var caja = crear("div", clase);
    if (datos.texto) caja.appendChild(crear("p", clase + "-texto", datos.texto));
    var lista = crear("ul", clase + "-lista");
    (datos.lista || []).forEach(function (texto) { lista.appendChild(crear("li", null, texto)); });
    caja.appendChild(lista);
    return caja;
  }

  function renderizarSeccion(seccion) {
    var bloque = crear("section", "seccion");
    bloque.id = seccion.id;
    bloque.appendChild(crear("h2", "seccion__titulo", seccion.titulo));
    if (seccion.nota) bloque.appendChild(crear("p", "seccion__nota", seccion.nota));
    if (seccion.intro) bloque.appendChild(renderizarLista(seccion.intro, "seccion__intro"));
    (seccion.items || [])
      .filter(function (item) { return item.disponible !== false; })
      .forEach(function (item) { bloque.appendChild(renderizarPlato(item)); });
    return bloque;
  }

  // Leyenda: primero los 14 alérgenos, después el tipo de plato.
  function listaIconos(datos) {
    var lista = crear("ul");
    Object.keys(datos).forEach(function (clave) {
      var li = crear("li");
      var img = icono(datos[clave], "alergeno", "");
      img.alt = "";                       // el nombre ya está escrito al lado
      li.appendChild(img);
      li.appendChild(crear("span", null, datos[clave].nombre));
      lista.appendChild(li);
    });
    return lista;
  }

  function renderizarLeyenda(alergenos, tipos) {
    var caja = crear("section", "leyenda");
    caja.id = "alergenos";
    caja.appendChild(crear("p", "leyenda__aviso",
      "Si tienes alguna alergia o intolerancia, avísanos antes de pedir."));
    caja.appendChild(listaIconos(alergenos));
    if (tipos) {
      caja.appendChild(listaIconos(tipos));
    }
    return caja;
  }

  /* ---------- Navegación con seguimiento de sección ---------- */
  function renderizarNavegacion(secciones) {
    var nav = document.getElementById("navegacion");
    secciones.forEach(function (s) {
      var a = crear("a", null, s.titulo);
      a.href = "#" + s.id;
      a.addEventListener("click", function (e) {
        var destino = document.getElementById(s.id);
        if (!destino) return;
        e.preventDefault();
        scrollProgramado = true;
        clearTimeout(temporizador);
        marcarActivo(s.id);
        var y = destino.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 12;
        window.scrollTo({ top: y, behavior: "smooth" });
        history.replaceState(null, "", "#" + s.id);
        temporizador = setTimeout(function () { scrollProgramado = false; }, 800);
      });
      nav.appendChild(a);
    });
  }

  var activaId = null;
  function marcarActivo(id) {
    if (activaId === id) return;
    activaId = id;
    var nav = document.getElementById("navegacion");
    nav.querySelectorAll("a").forEach(function (a) {
      var activo = a.getAttribute("href") === "#" + id;
      a.classList.toggle("activa", activo);
      if (activo) centrarPastilla(nav, a);
    });
  }

  // Lleva la pastilla activa al centro de la barra, con suavidad y solo
  // si hace falta (si ya se ve entera, no mueve nada).
  function centrarPastilla(nav, a) {
    var izq = a.offsetLeft - nav.scrollLeft;
    var visible = izq >= 16 && izq + a.offsetWidth <= nav.clientWidth - 16;
    if (visible) return;
    var destino = a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2;
    var suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (nav.scrollTo) nav.scrollTo({ left: destino, behavior: suave ? "smooth" : "auto" });
    else nav.scrollLeft = destino;
  }

  // Fundido solo en el lado donde quedan pastillas por ver
  function actualizarFundidos() {
    var nav = document.getElementById("navegacion");
    var max = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle("mas-izq", nav.scrollLeft > 4);
    nav.classList.toggle("mas-der", nav.scrollLeft < max - 4);
  }

  function seguirScroll() {
    if (scrollProgramado) return;
    var secciones = document.querySelectorAll(".seccion");
    if (!secciones.length) return;
    var umbral = document.getElementById("navegacion").offsetHeight + 24;
    var id = secciones[0].id;
    for (var i = 0; i < secciones.length; i++) {
      if (secciones[i].getBoundingClientRect().top <= umbral) id = secciones[i].id;
      else break;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
      id = secciones[secciones.length - 1].id;
    }
    marcarActivo(id);
  }

  /* ---------- Renglones de los nombres ----------
     Máximo 2 renglones por nombre con el precio siempre al lado: si ocupa
     más, se reduce poco a poco la letra de ese nombre (--escala) hasta que
     quepa, sin bajar de ESCALA_MINIMA. */
  var MAX_RENGLONES = 2;
  var ESCALA_MINIMA = 0.7;
  function contarRenglones(nombre) {
    var alto = parseFloat(getComputedStyle(nombre).lineHeight);
    return Math.round(nombre.getBoundingClientRect().height / alto);
  }
  function ajustarRenglones() {
    document.querySelectorAll(".plato__nombre").forEach(function (nombre) {
      var escala = 1;
      nombre.style.setProperty("--escala", escala);
      while (contarRenglones(nombre) > MAX_RENGLONES && escala > ESCALA_MINIMA) {
        escala = Math.round((escala - 0.04) * 100) / 100;
        nombre.style.setProperty("--escala", escala);
      }
    });
  }

  // En el móvil, al hacer scroll la barra de direcciones aparece/desaparece y
  // lanza "resize" sin cambiar el ancho: solo se vuelve a medir si cambia el
  // ancho (giro de pantalla o ventana redimensionada), así no hay saltos.
  var temporizadorRenglones;
  var anchoMedido = window.innerWidth;
  function alCambiarTamano() {
    actualizarFundidos();
    if (window.innerWidth === anchoMedido) return;
    anchoMedido = window.innerWidth;
    clearTimeout(temporizadorRenglones);
    temporizadorRenglones = setTimeout(ajustarRenglones, 150);
  }

  /* ---------- Botón flotante "Volver al inicio" ----------
     Se muestra al haber bajado más de una pantalla (y medio) y se oculta
     arriba del todo. Sube con suavidad salvo que el móvil tenga activado
     "reducir movimiento", y deja el foco en la barra de categorías para
     quien navega con teclado o lector de pantalla. */
  function iniciarVolverArriba() {
    var boton = porId("volver-arriba");
    if (!boton) return;
    var pendiente = false;

    function actualizar() {
      pendiente = false;
      boton.classList.toggle("visible", window.scrollY > window.innerHeight * 1.5);
    }

    window.addEventListener("scroll", function () {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(actualizar);
    }, { passive: true });

    boton.addEventListener("click", function () {
      var suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: suave ? "smooth" : "auto" });
      history.replaceState(null, "", location.pathname + location.search);
      var primera = document.querySelector("#navegacion a");
      if (primera) primera.focus({ preventScroll: true });
    });

    actualizar();
  }

  /* ---------- Arranque ---------- */
  function iniciar() {
    renderizarLocal(MENU.local);
    renderizarNavegacion(MENU.secciones);
    var carta = document.getElementById("carta");
    MENU.secciones.forEach(function (s) { carta.appendChild(renderizarSeccion(s)); });
    if (MENU.alergenos) carta.appendChild(renderizarLeyenda(MENU.alergenos, MENU.tipos));
    window.addEventListener("scroll", seguirScroll, { passive: true });
    window.addEventListener("resize", seguirScroll);
    seguirScroll();
    ajustarRenglones();
    // vuelve a medir cuando cargan las fuentes y al girar o cambiar el tamaño
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarRenglones);
    window.addEventListener("resize", alCambiarTamano);
    var nav = document.getElementById("navegacion");
    nav.addEventListener("scroll", actualizarFundidos, { passive: true });
    // tocar fuera de un icono de alérgeno (o pulsar Esc) oculta su nombre
    document.addEventListener("click", ocultarNombreAlergeno);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") ocultarNombreAlergeno();
    });
    actualizarFundidos();
    iniciarVolverArriba();
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();
