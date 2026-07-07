/**
 * ============================================================
 *  MI PRIMER LINK — config.js
 * ============================================================
 *  Editá este archivo para personalizar la mini app para cada
 *  bebé / familia. No hace falta tocar index.html, styles.css
 *  ni script.js para cambiar el contenido.
 *
 *  Si una foto todavía no existe, no pasa nada: la app la
 *  omite automáticamente (o esconde la sección si no hay
 *  ninguna foto cargada todavía). Nunca se muestra un error.
 * ============================================================
 */

const CONFIG = {

  // ---------------------------------------------------------
  // 1. DATOS GENERALES
  // ---------------------------------------------------------
  producto: "Mi Primer Link",
nombreBebe: "Emilia",
tituloPrincipal: "Emilia",
subtituloPrincipal: "Un ratito de amor, guardado para siempre en un link.",
  frasePrincipal: "Un ratito de amor, guardado para siempre en un link.",
  fotoPortada: "assets/fotos-fotografo/foto-pro-01.png",

  // ---------------------------------------------------------
  // 2. MÚSICA
  // ---------------------------------------------------------
  rutaMusica: "assets/musica/cancion.mp3",

  // ---------------------------------------------------------
  // 3. DATOS DE NACIMIENTO
  // ---------------------------------------------------------
  nacimiento: {
    fecha: "12 de Julio, 2026",
    hora: "03:45 hs",
    peso: "3.250 kg",
    medida: "50 cm",
    lugar: "Salta, Argentina",
    padrinos: "María y Juan", // opcional: dejar "" para no mostrar esta tarjeta
  },

  // ---------------------------------------------------------
  // 4. CARTITA (párrafos cortos y editables)
  // ---------------------------------------------------------
  cartita: {
    titulo: "El día que llegaste",
    subtitulo: "Hay días que cambian una vida para siempre.",
    parrafos: [
      "Antes de conocerte, ya eras parte de nuestra historia.",
      "Te imaginamos, te esperamos y soñamos muchas veces con este momento.",
      "Y entonces llegaste vos, para volverlo todo un poquito más hermoso.",
    ],
  },

  // ---------------------------------------------------------
  // 5. MI HISTORIA (previa al nacimiento — carrusel)
  // Carpeta: assets/fotos-historia/
  // ---------------------------------------------------------
  fotosHistoria: [
    { src: "assets/fotos-historia/historia-01.png", titulo: "La primera vez que te vimos", frase: "Todavía eras muy pequeño, pero ya ocupabas un lugar enorme." },
    { src: "assets/fotos-historia/historia-02.png", titulo: "Te estábamos esperando", frase: "Cada semana te sentíamos un poquito más cerca." },
    { src: "assets/fotos-historia/historia-03.png", titulo: "Preparando tu lugar", frase: "Todo listo para recibirte con amor." },
    { src: "assets/fotos-historia/historia-04.png", titulo: "Mamá y papá", frase: "Contando los días para conocerte." },
    { src: "assets/fotos-historia/historia-05.png", titulo: "Casi llegabas", frase: "Los últimos días de espera, los más largos de todos." },
  ],

  // ---------------------------------------------------------
  // 6. SESIÓN PROFESIONAL (5 a 10 fotos)
  // Carpeta: assets/fotos-fotografo/
  // ---------------------------------------------------------
  fotosProfesionales: [
    { src: "assets/fotos-fotografo/foto-pro-01.png", titulo: "Primer retrato", frase: "Un ratito recién llegado." },
    { src: "assets/fotos-fotografo/foto-pro-02.png", titulo: "Manitos", frase: "Tan pequeñas, tan perfectas." },
    { src: "assets/fotos-fotografo/foto-pro-03.png", titulo: "Descanso", frase: "Soñando su primer sueño." },
    { src: "assets/fotos-fotografo/foto-pro-04.png", titulo: "En brazos", frase: "El lugar más seguro del mundo." },
    { src: "assets/fotos-fotografo/foto-pro-05.png", titulo: "Detalles", frase: "Pestañas, piecitos y ternura." },
    { src: "assets/fotos-fotografo/foto-pro-06.png", titulo: "Retrato final", frase: "Una foto para toda la vida." },
  ],

  // ---------------------------------------------------------
  // 7. WHATSAPP
  // ---------------------------------------------------------
  // Número en formato internacional, sin + ni espacios. Ej: 5493874123456
  numeroWhatsapp: "5491165671459",
  mensajeWhatsapp: "¡Hola! Vi la mini app de Mi Primer Link y quería escribirles 💙",

  // ---------------------------------------------------------
  // 8. FOOTER
  // ---------------------------------------------------------
  fraseMarca: "Lo tierno también puede vivir en un link.",
  creditos: "Realizado con amor por Filmarte Audiovisuales · Escuela Creativa Filmarte · Digital Carmelo",
};
