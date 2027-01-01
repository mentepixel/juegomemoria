/* Pantallas de inicio y final comunes a los juegos.
   Uso: PantallaJuego.mostrar({ titulo, texto:[...], boton, alCerrar, boton2, alCerrar2, tipo })
   - texto: lista de líneas (se escriben como texto, no como HTML).
   - boton: texto del botón principal; alCerrar: se ejecuta al pulsarlo.
   - boton2 / alCerrar2: botón secundario opcional (por ejemplo «Ver el tablero»). */
(function () {
  "use strict";
  // Dentro de «Cuida a Candy» los juegos se abren con ?candy=1: sin barra de la web y avisando a Candy al terminar.
  var EN_CANDY = /[?&]candy=1/.test(location.search);
  if (EN_CANDY) document.documentElement.classList.add("en-candy");
  var capa = null, anterior = null;
  function cerrar() {
    if (!capa) return;
    window.removeEventListener("keydown", teclas, true);
    capa.remove(); capa = null; PantallaJuego.abierta = false;
    if (anterior && anterior.focus) { try { anterior.focus({ preventScroll: true }); } catch (e) { /* nada */ } }
  }
  function teclas(e) {
    if (!capa) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); cerrar(); return; }
    // Mientras la pantalla está abierta, las flechas no llegan al juego.
    if (e.key.indexOf("Arrow") === 0) e.stopImmediatePropagation();
    if (e.key === "Tab") {
      var bs = capa.querySelectorAll("button");
      if (!bs.length) return;
      var primero = bs[0], ultimo = bs[bs.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  }
  function boton(texto, clase, accion) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pj-boton " + clase; b.textContent = texto;
    b.addEventListener("click", function () { cerrar(); if (accion) accion(); });
    return b;
  }
  var PantallaJuego = {
    abierta: false,
    enCandy: EN_CANDY,
    // Avisa a Candy de que ha acabado una partida (datos = resultado del juego)
    avisarCandy: function (datos) { try { datos.candy = "fin"; parent.postMessage(datos, location.origin); } catch (e) { /* nada */ } },
    cerrar: cerrar,
    mostrar: function (o) {
      cerrar();
      anterior = document.activeElement;
      capa = document.createElement("div");
      capa.className = "pj-capa" + (o.tipo ? " pj-" + o.tipo : "");
      var caja = document.createElement("div");
      caja.className = "pj-caja"; caja.setAttribute("role", "dialog"); caja.setAttribute("aria-modal", "true");
      var h = document.createElement("h2"); h.className = "pj-titulo"; h.id = "pj-titulo"; h.textContent = o.titulo || "";
      caja.setAttribute("aria-labelledby", "pj-titulo");
      caja.appendChild(h);
      (o.texto || []).forEach(function (t) { var p = document.createElement("p"); p.className = "pj-texto"; p.textContent = t; caja.appendChild(p); });
      var fila = document.createElement("div"); fila.className = "pj-fila";
      var principal = boton(o.boton || "Jugar", "pj-principal", o.alCerrar);
      fila.appendChild(principal);
      if (o.boton2) fila.appendChild(boton(o.boton2, "pj-secundario", o.alCerrar2));
      caja.appendChild(fila);
      capa.appendChild(caja); document.body.appendChild(capa);
      PantallaJuego.abierta = true;
      window.addEventListener("keydown", teclas, true);
      principal.focus({ preventScroll: true });
    }
  };
  window.PantallaJuego = PantallaJuego;
})();
