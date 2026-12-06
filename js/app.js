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
    if (typeof item.precio === "number") return formatearPrecio(item.precio);
    if (!item.precioTexto) return "";
    return item.precioTexto.replace(/(\d+(?:[.,]\d+)?)(?![\d.,]|\s*€)/g, "$1 €");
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
      extras.appendChild(icono(al, "alergeno", "Contiene "));
    });
    if (extras.childNodes.length) plato.appendChild(extras);

    return plato;
  }

  function renderizarSeccion(seccion) {
    var bloque = crear("section", "seccion");
    bloque.id = seccion.id;
    bloque.appendChild(crear("h2", "seccion__titulo", seccion.titulo));
    if (seccion.nota) bloque.appendChild(crear("p", "seccion__nota", seccion.nota));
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
    actualizarFundidos();
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();
