/* ============================================================
   MI PRIMER LINK — script.js
   Toda la lógica lee el contenido desde CONFIG (config.js).
   Si falta una foto, nunca se muestra un error técnico: se
   reemplaza por un placeholder premium.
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

  /* ---------------- Textos generales ---------------- */

  function pintarTextos() {
    const t = CONFIG.textos;
    document.title = CONFIG.marca.nombre;

    setTexto("bienvenidaTitulo", CONFIG.marca.nombre);
    setTexto("bienvenidaSubtitulo", CONFIG.marca.subtitulo);
    setTexto("bienvenidaFrase", CONFIG.marca.frase);
    document.querySelector("#btnAbrirHistoria span").textContent = t.bienvenidaBoton;
    setTexto("txtMusicaBienvenida", t.bienvenidaMusica);

    setTexto("heroKicker", CONFIG.marca.nombre);
    setTexto("heroTitulo", CONFIG.marca.nombre);
    setTexto("heroTexto", t.heroTexto);
    setTexto("txtMusicaHero", t.bienvenidaMusica);

    setTexto("historiaTitulo", t.historiaTitulo);
    setTexto("historiaTexto", t.historiaTexto);
    setTexto("newbornTitulo", t.newbornTitulo);
    setTexto("newbornTexto", t.newbornTexto);
    setTexto("casaTitulo", t.casaTitulo);
    setTexto("casaTexto", t.casaTexto);
    setTexto("detallesTitulo", t.detallesTitulo);
    setTexto("detallesTexto", t.detallesTexto);
    setTexto("cartitaTitulo", t.cartitaTitulo);
    setTexto("guiaTitulo", t.guiaTitulo);
    setTexto("guiaTexto", t.guiaTexto);
    setTexto("galeriaTitulo", t.galeriaTitulo);
    setTexto("galeriaTexto", t.galeriaTexto);
    setTexto("finalTitulo", t.finalTitulo);
    setTexto("finalTexto", t.finalTexto);
    setTexto("finalBoton", t.finalBoton);

    setTexto("footerFrase", CONFIG.footer.frase);
    setTexto("footerCreditos", CONFIG.footer.creditos);

    setTexto("cartitaTexto", CONFIG.cartita.texto);

    const wa = document.getElementById("btnWhatsapp");
    const numero = (CONFIG.whatsapp || "").replace(/\D/g, "");
    wa.href = `https://wa.me/${numero}?text=${encodeURIComponent(CONFIG.mensajeWhatsapp || "")}`;
  }

  /* ---------------- Menú de secciones ---------------- */

  function pintarMenu() {
    const nav = document.getElementById("menuSecciones");
    CONFIG.menu.forEach((item) => {
      const a = document.createElement("a");
      a.className = "menu-chip";
      a.href = item.ancla;
      a.appendChild(icono(item.icono));
      const span = document.createElement("span");
      span.textContent = item.texto;
      a.appendChild(span);
      nav.appendChild(a);
    });
  }

  /* ---------------- Detalles de nacimiento ---------------- */

  function pintarDetalles() {
    const grid = document.getElementById("gridDetalles");
    CONFIG.detallesNacimiento.forEach((d) => {
      const card = document.createElement("div");
      card.className = "detalle-card";
      card.appendChild(icono(d.icono));
      const titulo = document.createElement("div");
      titulo.className = "detalle-titulo";
      titulo.textContent = d.titulo;
      const valor = document.createElement("div");
      valor.className = "detalle-valor";
      valor.textContent = d.valor;
      card.appendChild(titulo);
      card.appendChild(valor);
      grid.appendChild(card);
    });
  }

  /* ---------------- Guía de fotos ---------------- */

  function pintarGuia() {
    const grid = document.getElementById("gridGuia");
    CONFIG.guiaFotos.forEach((g) => {
      const card = document.createElement("div");
      card.className = "guia-card";
      card.appendChild(icono(g.icono));
      const h3 = document.createElement("h3");
      h3.textContent = g.titulo;
      const p = document.createElement("p");
      p.textContent = g.texto;
      card.appendChild(h3);
      card.appendChild(p);
      grid.appendChild(card);
    });
  }

  /* ---------------- Hero ---------------- */

  async function pintarHero() {
    const cont = document.getElementById("heroImagenContenedor");
    const src = CONFIG.textos.heroImagen;
    const ok = await cargarImagen(src);
    if (ok) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = CONFIG.textos.heroImagenAlt || "";
      cont.appendChild(img);
    } else {
      cont.appendChild(placeholderPremium("Foto principal pendiente", "osito.svg"));
    }
  }

  function placeholderPremium(texto, ilustracion, subtexto) {
    const div = document.createElement("div");
    div.className = "placeholder-premium";
    div.appendChild(icono(ilustracion || "foto-placeholder.svg"));
    const span = document.createElement("span");
    span.className = "titulo-ph";
    span.textContent = texto;
    div.appendChild(span);
    if (subtexto) {
      const sub = document.createElement("span");
      sub.className = "sub-ph";
      sub.textContent = subtexto;
      div.appendChild(sub);
    }
    return div;
  }

  /* ---------------- Tarjetas de foto ---------------- */

  function crearFotoCard(item, onClickAbrir) {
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

    if (onClickAbrir) {
      card.addEventListener("click", onClickAbrir);
    }
    return card;
  }

  function crearFotoCardConPlaceholder(item) {
    const card = document.createElement("div");
    card.className = "foto-card";
    const media = document.createElement("div");
    media.className = "foto-media";
    card.appendChild(media);

    const caption = document.createElement("div");
    caption.className = "foto-caption";
    const tit = document.createElement("div");
    tit.className = "foto-titulo";
    tit.textContent = item.titulo || "";
    caption.appendChild(tit);
    card.appendChild(caption);

    const img = new Image();
    img.onload = () => {
      const real = document.createElement("img");
      real.loading = "lazy";
      real.alt = item.titulo || "";
      real.src = item.src;
      media.innerHTML = "";
      media.appendChild(real);
      if (item.frase) {
        const fr = document.createElement("div");
        fr.className = "foto-frase";
        fr.textContent = item.frase;
        caption.appendChild(fr);
      }
      card.addEventListener("click", () => abrirLightboxPorSrc(item.src));
    };
    img.onerror = () => {
      card.classList.add("es-placeholder");
      media.appendChild(placeholderPremium("Acá va una foto especial", "foto-placeholder.svg"));
    };
    img.src = item.src;

    return card;
  }

  function tarjetaVacia(titulo, texto, ilustracion) {
    const div = document.createElement("div");
    div.className = "tarjeta-vacia";
    div.appendChild(icono(ilustracion || "sobre-carta.svg"));
    const h3 = document.createElement("h3");
    h3.textContent = titulo;
    const p = document.createElement("p");
    p.textContent = texto;
    div.appendChild(h3);
    div.appendChild(p);
    return div;
  }

  /* ---------------- Galería / Lightbox ---------------- */

  let galeriaFotos = [];
  let galeriaIndiceActual = 0;

  function abrirLightboxPorIndice(i) {
    if (!galeriaFotos.length) return;
    galeriaIndiceActual = ((i % galeriaFotos.length) + galeriaFotos.length) % galeriaFotos.length;
    const item = galeriaFotos[galeriaIndiceActual];
    document.getElementById("lightboxImagen").src = item.src;
    document.getElementById("lightboxImagen").alt = item.titulo || "";
    document.getElementById("lightboxCaption").textContent = [item.titulo, item.frase].filter(Boolean).join(" — ");
    document.getElementById("lightbox").classList.add("abierto");
  }

  function abrirLightboxPorSrc(src) {
    const i = galeriaFotos.findIndex((f) => f.src === src);
    if (i >= 0) abrirLightboxPorIndice(i);
  }

  function cerrarLightbox() {
    document.getElementById("lightbox").classList.remove("abierto");
  }

  function configurarLightbox() {
    document.getElementById("lightboxCerrar").addEventListener("click", cerrarLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") cerrarLightbox();
    });
    document.getElementById("lightboxPrev").addEventListener("click", () => abrirLightboxPorIndice(galeriaIndiceActual - 1));
    document.getElementById("lightboxNext").addEventListener("click", () => abrirLightboxPorIndice(galeriaIndiceActual + 1));
    document.addEventListener("keydown", (e) => {
      if (!document.getElementById("lightbox").classList.contains("abierto")) return;
      if (e.key === "Escape") cerrarLightbox();
      if (e.key === "ArrowLeft") abrirLightboxPorIndice(galeriaIndiceActual - 1);
      if (e.key === "ArrowRight") abrirLightboxPorIndice(galeriaIndiceActual + 1);
    });
  }

  /* ---------------- Secciones de fotos ---------------- */

  async function pintarSeccionFotos(lista, gridId, vacioTitulo, vacioTexto, vacioIcono) {
    const grid = document.getElementById(gridId);
    const disponibles = await filtrarDisponibles(lista);

    if (!disponibles.length) {
      grid.appendChild(tarjetaVacia(vacioTitulo, vacioTexto, vacioIcono));
      return [];
    }

    disponibles.forEach((item) => {
      const card = crearFotoCard(item, () => abrirLightboxPorSrc(item.src));
      grid.appendChild(card);
    });

    return disponibles;
  }

  function pintarDestacadas(combinadas) {
    const grid = document.getElementById("gridDestacadas");
    const slots = combinadas.slice(0, 6);
    if (!slots.length) {
      grid.appendChild(tarjetaVacia(
        "Su historia se irá completando",
        "A medida que se sumen fotos, esta sección va a mostrar los momentos más especiales.",
        "corazon.svg"
      ));
      return;
    }
    slots.forEach((item) => grid.appendChild(crearFotoCardConPlaceholder(item)));
  }

  async function pintarFotos() {
    const combinadas = [...CONFIG.fotosFotografo, ...CONFIG.fotosFamilia];
    pintarDestacadas(combinadas);

    const [newbornOk, casaOk] = await Promise.all([
      pintarSeccionFotos(
        CONFIG.fotosFotografo,
        "gridNewborn",
        CONFIG.textos.newbornVacioTitulo,
        CONFIG.textos.newbornVacioTexto,
        "camara.svg"
      ),
      pintarSeccionFotos(
        CONFIG.fotosFamilia,
        "gridCasa",
        CONFIG.textos.casaVacioTitulo,
        CONFIG.textos.casaVacioTexto,
        "casita.svg"
      ),
    ]);

    galeriaFotos = [...newbornOk, ...casaOk];
    const gridGaleria = document.getElementById("gridGaleria");
    if (!galeriaFotos.length) {
      gridGaleria.appendChild(tarjetaVacia(
        CONFIG.textos.galeriaVaciaTitulo,
        "Muy pronto este espacio se va a llenar de recuerdos.",
        "nube.svg"
      ));
      return;
    }
    galeriaFotos.forEach((item, i) => {
      const card = crearFotoCard(item, () => abrirLightboxPorIndice(i));
      gridGaleria.appendChild(card);
    });
  }

  /* ---------------- Música ---------------- */

  let sonando = false;

  function actualizarBotonesMusica() {
    const texto = sonando ? "Pausar música" : "Escuchar música";
    document.getElementById("txtMusicaBienvenida").textContent = texto;
    document.getElementById("txtMusicaHero").textContent = texto;
    document.querySelectorAll("#btnMusicaBienvenida, #btnMusicaHero, #btnMusicaFlotante").forEach((b) => {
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
    audio.src = CONFIG.musica.archivo;
    ["btnMusicaBienvenida", "btnMusicaHero", "btnMusicaFlotante"].forEach((id) => {
      document.getElementById(id).addEventListener("click", alternarMusica);
    });
  }

  /* ---------------- Bienvenida ---------------- */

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
    pintarMenu();
    pintarDetalles();
    pintarGuia();
    configurarLightbox();
    configurarMusica();
    configurarBienvenida();
    pintarHero();
    pintarFotos();
  });
})();
