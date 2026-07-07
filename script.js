/* ============================================================
   MI PRIMER LINK — script.js
   Toda la lógica lee el contenido desde CONFIG (config.js).
   Si falta una foto, se omite en silencio (o se esconde la
   sección completa si queda vacía): nunca se muestra un error.
   ============================================================ */

(function () {
  "use strict";

  const DECOR = "assets/decor/";

  /* ---------------- Utilidades ---------------- */

  function icono(nombre, alt) {
    const img = document.createElement("img");
    img.src = DECOR + nombre;
    img.alt = alt || "";
    return img;
  }

  function cargarImagen(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  }

  async function filtrarDisponibles(lista) {
    const ok = await Promise.all(lista.map((f) => cargarImagen(f.src)));
    return lista.filter((_, i) => ok[i]);
  }

  function setTexto(id, valor) {
    const el = document.getElementById(id);
    if (el && valor != null) el.textContent = valor;
  }

  function placeholderPremium(texto, ilustracion) {
    const div = document.createElement("div");
    div.className = "placeholder-premium";
    div.appendChild(icono(ilustracion || "foto-placeholder.svg"));
    const span = document.createElement("span");
    span.className = "titulo-ph";
    span.textContent = texto;
    div.appendChild(span);
    return div;
  }

  /* ---------------- Textos generales ---------------- */

  function pintarTextos() {
    document.title = CONFIG.producto;

    setTexto("bienvenidaKicker", CONFIG.producto);
    setTexto("bienvenidaTitulo", CONFIG.tituloPrincipal);
    setTexto("bienvenidaSubtitulo", CONFIG.subtituloPrincipal);
    setTexto("bienvenidaFrase", CONFIG.fraseMarca);

    setTexto("heroKicker", CONFIG.producto);
    setTexto("heroTitulo", CONFIG.tituloPrincipal);
    setTexto("heroTexto", CONFIG.frasePrincipal);

    setTexto("cartitaTitulo", CONFIG.cartita.titulo);
    setTexto("cartitaSubtitulo", CONFIG.cartita.subtitulo);

    const cartitaTexto = document.getElementById("cartitaTexto");
    CONFIG.cartita.parrafos.forEach((parrafo) => {
      const p = document.createElement("p");
      p.textContent = parrafo;
      cartitaTexto.appendChild(p);
    });

    setTexto("footerFrase", CONFIG.fraseMarca);
    setTexto("footerCreditos", CONFIG.creditos);

    const wa = document.getElementById("btnWhatsapp");
    const numero = (CONFIG.numeroWhatsapp || "").replace(/\D/g, "");
    wa.href = `https://wa.me/${numero}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp || "")}`;
  }

  /* ---------------- Datos de nacimiento ---------------- */

  function pintarDetalles() {
    const grid = document.getElementById("gridDetalles");
    const campos = [
      { clave: "fecha", icono: "calendario.svg", titulo: "Fecha" },
      { clave: "hora", icono: "reloj.svg", titulo: "Hora" },
      { clave: "peso", icono: "balanza.svg", titulo: "Peso" },
      { clave: "medida", icono: "cinta-metrica.svg", titulo: "Medida" },
      { clave: "lugar", icono: "ubicacion.svg", titulo: "Lugar" },
      { clave: "padrinos", icono: "corazon.svg", titulo: "Mis padrinos son" },
    ];

    campos.forEach((campo) => {
      const valor = CONFIG.nacimiento[campo.clave];
      if (!valor) return; // campo opcional vacío (ej. apodo): no se muestra
      const card = document.createElement("div");
      card.className = "detalle-card";
      card.appendChild(icono(campo.icono));
      const titulo = document.createElement("div");
      titulo.className = "detalle-titulo";
      titulo.textContent = campo.titulo;
      const valorEl = document.createElement("div");
      valorEl.className = "detalle-valor";
      valorEl.textContent = valor;
      card.appendChild(titulo);
      card.appendChild(valorEl);
      grid.appendChild(card);
    });
  }

  /* ---------------- Portada ---------------- */

  async function pintarHero() {
    const cont = document.getElementById("heroImagenContenedor");
    const ok = await cargarImagen(CONFIG.fotoPortada);
    if (ok) {
      const img = document.createElement("img");
      img.src = CONFIG.fotoPortada;
      img.alt = CONFIG.nombreBebe || "";
      cont.appendChild(img);
    } else {
      cont.appendChild(placeholderPremium("Foto principal pendiente", "osito.svg"));
    }
  }

  /* ---------------- Carruseles de fotos ---------------- */

  function crearTarjetaCarrusel(item, onClick) {
    const card = document.createElement("div");
    card.className = "foto-card";
    const media = document.createElement("div");
    media.className = "foto-media";
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = item.titulo || "";
    img.src = item.src;
    media.appendChild(img);
    card.appendChild(media);

    if (item.titulo || item.frase) {
      const caption = document.createElement("div");
      caption.className = "foto-caption";
      if (item.titulo) {
        const tit = document.createElement("div");
        tit.className = "foto-titulo";
        tit.textContent = item.titulo;
        caption.appendChild(tit);
      }
      if (item.frase) {
        const fr = document.createElement("div");
        fr.className = "foto-frase";
        fr.textContent = item.frase;
        caption.appendChild(fr);
      }
      card.appendChild(caption);
    }

    if (onClick) card.addEventListener("click", onClick);
    return card;
  }

  async function pintarCarruselHistoria() {
    const seccion = document.getElementById("historia");
    const cont = document.getElementById("carruselHistoria");
    const disponibles = await filtrarDisponibles(CONFIG.fotosHistoria || []);

    if (!disponibles.length) {
      seccion.style.display = "none";
      return;
    }

    disponibles.forEach((item) => cont.appendChild(crearTarjetaCarrusel(item)));
  }

  /* ---------------- Sesión newborn + lightbox ---------------- */

  let fotosNewborn = [];
  let indiceActual = 0;

  function abrirLightbox(i) {
    if (!fotosNewborn.length) return;
    indiceActual = ((i % fotosNewborn.length) + fotosNewborn.length) % fotosNewborn.length;
    const item = fotosNewborn[indiceActual];
    document.getElementById("lightboxImagen").src = item.src;
    document.getElementById("lightboxImagen").alt = item.titulo || "";
    document.getElementById("lightboxCaption").textContent = [item.titulo, item.frase].filter(Boolean).join(" — ");
    document.getElementById("lightbox").classList.add("abierto");
  }

  function cerrarLightbox() {
    document.getElementById("lightbox").classList.remove("abierto");
  }

  function configurarLightbox() {
    document.getElementById("lightboxCerrar").addEventListener("click", cerrarLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") cerrarLightbox();
    });
    document.getElementById("lightboxPrev").addEventListener("click", () => abrirLightbox(indiceActual - 1));
    document.getElementById("lightboxNext").addEventListener("click", () => abrirLightbox(indiceActual + 1));
    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("lightbox").classList.contains("abierto")) return;
      if (e.key === "Escape") cerrarLightbox();
      if (e.key === "ArrowLeft") abrirLightbox(indiceActual - 1);
      if (e.key === "ArrowRight") abrirLightbox(indiceActual + 1);
    });
  }

  async function pintarCarruselNewborn() {
    const seccion = document.getElementById("newborn");
    const cont = document.getElementById("carruselNewborn");
    fotosNewborn = await filtrarDisponibles(CONFIG.fotosProfesionales || []);

    if (!fotosNewborn.length) {
      seccion.style.display = "none";
      return;
    }

    fotosNewborn.forEach((item, i) => {
      cont.appendChild(crearTarjetaCarrusel(item, () => abrirLightbox(i)));
    });
  }

  /* ---------------- Música ---------------- */

  let sonando = false;

  function actualizarBotonesMusica() {
    const texto = sonando ? "Pausar música" : "Escuchar música";
    setTexto("txtMusicaHero", texto);
    setTexto("txtMusicaBienvenida", texto);
    document.querySelectorAll("#btnMusicaHero, #btnMusicaBienvenida, #btnMusicaFlotante").forEach((b) => {
      b.setAttribute("aria-pressed", String(sonando));
    });
    document.getElementById("btnMusicaFlotante").classList.toggle("sonando", sonando);
  }

  function alternarMusica() {
    const audio = document.getElementById("audioMusica");
    if (!sonando) {
      audio
        .play()
        .then(() => {
          sonando = true;
          actualizarBotonesMusica();
        })
        .catch(() => {
          sonando = false;
          actualizarBotonesMusica();
        });
    } else {
      audio.pause();
      sonando = false;
      actualizarBotonesMusica();
    }
  }

  function configurarMusica() {
    const audio = document.getElementById("audioMusica");
    audio.src = CONFIG.rutaMusica;
    ["btnMusicaHero", "btnMusicaBienvenida", "btnMusicaFlotante"].forEach((id) => {
      document.getElementById(id).addEventListener("click", alternarMusica);
    });
  }

  /* ---------------- Pantalla de bienvenida ---------------- */

  function configurarBienvenida() {
    document.getElementById("btnAbrirHistoria").addEventListener("click", () => {
      document.getElementById("bienvenida").classList.add("salida");
      document.getElementById("appContenido").classList.remove("oculto");
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    });
  }

  /* ---------------- Init ---------------- */

  document.addEventListener("DOMContentLoaded", () => {
    pintarTextos();
    pintarDetalles();
    configurarLightbox();
    configurarMusica();
    configurarBienvenida();
    pintarHero();
    pintarCarruselHistoria();
    pintarCarruselNewborn();
  });
})();
