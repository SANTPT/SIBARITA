/* ============================================================
   SIBARITA — Renderizado de la carta
   Lee los datos de js/menu.js (objeto MENU) y construye la web.
   No hace falta tocar este archivo para actualizar la carta.
   (Basado en el motor de la carta del Chiringuito del Río Cofío.)
   ============================================================ */

(function () {
  "use strict";

  var ETIQUETAS = { vegana: "Vegana", veggie: "Veggie", singluten: "Sin gluten" };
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
    return precio.toFixed(2).replace(".", ",");   // sin €, como en el diseño
  }

  /* ---------- Cabecera y pie ---------- */
  function renderizarLocal(local) {
    document.getElementById("lema").textContent = local.lema || "";
    document.getElementById("aviso").textContent = local.aviso || "";

    var pedido = document.getElementById("pie-pedido");
    if (local.whatsapp) {
      var wa = crear("a", "boton", "Pedir por WhatsApp");
      wa.href = "https://wa.me/" + encodeURIComponent(local.whatsapp);
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      pedido.appendChild(wa);
    }
    if (local.telefono) {
      var tel = crear("a", "boton boton--claro", "Llamar · " + local.telefono);
      tel.href = "tel:" + local.telefono.replace(/\s+/g, "");
      pedido.appendChild(tel);
    }

    var horarios = document.getElementById("pie-horarios");
    (local.horarios || []).forEach(function (h) {
      horarios.appendChild(crear("dt", null, h.dias));
      horarios.appendChild(crear("dd", null, h.horas));
    });

    document.getElementById("pie-direccion").textContent = local.direccion || "";
    document.getElementById("pie-maps").href = local.mapsUrl || "#";
  }

  /* ---------- Carta ---------- */
  function renderizarPlato(item) {
    var plato = crear("article", "plato");

    var linea = crear("div", "plato__linea");
    var nombre = crear("h3", "plato__nombre", item.nombre);
    nombre.title = item.nombre;
    linea.appendChild(nombre);

    var precio = "";
    if (typeof item.precio === "number") precio = formatearPrecio(item.precio);
    else if (item.precioTexto) precio = item.precioTexto;
    linea.appendChild(crear("span", "plato__precio", precio));
    plato.appendChild(linea);

    if (item.descripcion) plato.appendChild(crear("p", "plato__descripcion", item.descripcion));

    var extras = crear("div", "plato__extras");
    (item.tags || []).forEach(function (t) {
      if (ETIQUETAS[t]) extras.appendChild(crear("span", "etiqueta", ETIQUETAS[t]));
    });
    (item.alergenos || []).forEach(function (clave) {
      var al = MENU.alergenos && MENU.alergenos[clave];
      if (!al) return;
      var b = crear("span", "alergeno", al.simbolo);
      b.title = al.nombre;
      b.setAttribute("aria-label", "Alérgeno: " + al.nombre);
      extras.appendChild(b);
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

  function renderizarLeyenda(alergenos) {
    var caja = crear("section", "leyenda");
    caja.id = "alergenos";
    caja.appendChild(crear("h2", null, "Alérgenos"));
    var lista = crear("ul");
    Object.keys(alergenos).forEach(function (clave) {
      var li = crear("li");
      li.appendChild(crear("span", "alergeno", alergenos[clave].simbolo));
      li.appendChild(document.createTextNode(alergenos[clave].nombre));
      lista.appendChild(li);
    });
    caja.appendChild(lista);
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
      if (activo) nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2;
    });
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

  /* ---------- Arranque ---------- */
  function iniciar() {
    renderizarLocal(MENU.local);
    renderizarNavegacion(MENU.secciones);
    var carta = document.getElementById("carta");
    MENU.secciones.forEach(function (s) { carta.appendChild(renderizarSeccion(s)); });
    if (MENU.alergenos) carta.appendChild(renderizarLeyenda(MENU.alergenos));
    window.addEventListener("scroll", seguirScroll, { passive: true });
    window.addEventListener("resize", seguirScroll);
    seguirScroll();
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();
