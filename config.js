/**
 * ============================================================
 *  MI PRIMER LINK — config.js
 * ============================================================
 *  Editá este archivo para personalizar la mini app para cada
 *  bebé / familia. No hace falta tocar index.html, styles.css
 *  ni script.js para cambiar el contenido.
 *
 *  Guía rápida:
 *  - Cambiá los textos entre comillas "..."
 *  - Para las fotos, respetá los nombres de archivo sugeridos
 *    o cambiá el "src" por el nombre real de tu foto.
 *  - Si una foto no existe todavía, dejala como está: la app
 *    va a mostrar automáticamente un placeholder premium en
 *    vez de un error técnico.
 * ============================================================
 */

const CONFIG = {

  // ---------------------------------------------------------
  // MARCA / IDENTIDAD DE LA APP
  // ---------------------------------------------------------
  marca: {
    nombre: "Mi Primer Link",
    subtitulo: "La primera mini app de su historia.",
    frase: "Lo tierno también puede vivir en un link.",
  },

  // ---------------------------------------------------------
  // DATOS DEL BEBÉ
  // ---------------------------------------------------------
  bebe: {
    nombre: "Emilia",
    apodo: "Emi",
  },

  // ---------------------------------------------------------
  // CONTACTO
  // ---------------------------------------------------------
  // Número en formato internacional, sin + ni espacios. Ej: 5493874123456
  whatsapp: "5491165671459",
  mensajeWhatsapp: "¡Hola! Vi la mini app de Mi Primer Link y quería escribirles 💙",

  // ---------------------------------------------------------
  // MÚSICA
  // ---------------------------------------------------------
  musica: {
    archivo: "assets/musica/cancion.mp3",
    titulo: "Una canción para vos",
  },

  // ---------------------------------------------------------
  // TEXTOS GENERALES
  // ---------------------------------------------------------
  textos: {
    bienvenidaBoton: "Abrir mi historia",
    bienvenidaMusica: "Escuchar música",
    heroTexto: "Un ratito de amor, guardado para siempre en un link.",
    heroImagen: "assets/fotos-fotografo/foto-pro-01.png",
    heroImagenAlt: "Foto principal",
    historiaTitulo: "Su historia, contada con amor",
    historiaTexto: "Cada foto es un instante que ya es para siempre.",
    newbornTitulo: "Sesión Newborn",
    newbornTexto: "Los primeros retratos profesionales de su vida.",
    newbornVacioTitulo: "Esta sección puede usarse para fotos de estudio newborn",
    newbornVacioTexto: "Acá el fotógrafo puede sumar la sesión profesional completa.",
    casaTitulo: "Momentos de casa",
    casaTexto: "Los pequeños instantes del día a día, en familia.",
    casaVacioTitulo: "Esta sección puede usarse para fotos familiares",
    casaVacioTexto: "Fotos tomadas con el celular, llenas de amor y espontaneidad.",
    detallesTitulo: "Detalles de nacimiento",
    detallesTexto: "Los números y datos que nunca queremos olvidar.",
    cartitaTitulo: "Cartita para cuando seas grande",
    guiaTitulo: "Fotos que pueden enviarnos",
    guiaTexto: "Si todavía no tenés sesión profesional, estas ideas te ayudan a sumar tus propias fotos a la historia.",
    galeriaTitulo: "Galería completa",
    galeriaTexto: "Todos los recuerdos, juntos en un solo lugar.",
    galeriaVaciaTitulo: "La galería se va a ir llenando de recuerdos",
    finalTitulo: "Siempre será un recuerdo hermoso",
    finalTexto: "Gracias por dejarnos ser parte de tu historia.",
    finalBoton: "Responder por WhatsApp",
  },

  // ---------------------------------------------------------
  // MENÚ DE SECCIONES (chips/tarjetas)
  // ---------------------------------------------------------
  menu: [
    { icono: "sonajero.svg", texto: "Primeros días", ancla: "#historia" },
    { icono: "camara.svg", texto: "Sesión Newborn", ancla: "#newborn" },
    { icono: "casita.svg", texto: "Momentos de casa", ancla: "#casa" },
    { icono: "cinta-metrica.svg", texto: "Detalles", ancla: "#detalles" },
    { icono: "sobre-carta.svg", texto: "Cartita", ancla: "#cartita" },
    { icono: "nube.svg", texto: "Galería", ancla: "#galeria" },
  ],

  // ---------------------------------------------------------
  // DETALLES DE NACIMIENTO
  // ---------------------------------------------------------
  detallesNacimiento: [
    { icono: "calendario.svg", titulo: "Fecha", valor: "12 de Julio, 2026" },
    { icono: "reloj.svg", titulo: "Hora", valor: "03:45 hs" },
    { icono: "balanza.svg", titulo: "Peso", valor: "3.250 kg" },
    { icono: "cinta-metrica.svg", titulo: "Medida", valor: "50 cm" },
    { icono: "ubicacion.svg", titulo: "Lugar", valor: "Salta, Argentina" },
    { icono: "corazon.svg", titulo: "Apodo", valor: "Emi" },
  ],

  // ---------------------------------------------------------
  // CARTITA PARA CUANDO SEAS GRANDE
  // ---------------------------------------------------------
  cartita: {
    texto: `Hoy el mundo se hizo un poquito más lindo porque llegaste vos.
Todavía no sabés leer, ni caminar, ni decir tu nombre, pero ya cambiaste
todo para siempre. Cuando seas grande y leas esto, quiero que sepas que
cada foto de esta mini app fue tomada con muchísimo amor, y que el día
que naciste fue uno de los más felices de nuestras vidas.

Con todo nuestro corazón,
tu familia.`,
    firma: "Con amor, tu familia",
  },

  // ---------------------------------------------------------
  // FOTOS DEL FOTÓGRAFO (sesión newborn profesional)
  // Carpeta: assets/fotos-fotografo/
  // ---------------------------------------------------------
  fotosFotografo: [
    { src: "assets/fotos-fotografo/foto-pro-01.png", titulo: "Primer retrato", frase: "Un ratito recién llegado." },
    { src: "assets/fotos-fotografo/foto-pro-02.png", titulo: "Manitos", frase: "Tan pequeñas, tan perfectas." },
    { src: "assets/fotos-fotografo/foto-pro-03.png", titulo: "Descanso", frase: "Soñando su primer sueño." },
    { src: "assets/fotos-fotografo/foto-pro-04.png", titulo: "En brazos", frase: "El lugar más seguro del mundo." },
    { src: "assets/fotos-fotografo/foto-pro-05.png", titulo: "Detalles", frase: "Pestañas, piecitos y ternura." },
    { src: "assets/fotos-fotografo/foto-pro-06.png", titulo: "Retrato final", frase: "Una foto para toda la vida." },
  ],

  // ---------------------------------------------------------
  // FOTOS DE FAMILIA (celular, casa, mamá y papá)
  // Carpeta: assets/fotos-familia/
  // ---------------------------------------------------------
  fotosFamilia: [
    { src: "assets/fotos-familia/foto-fam-01.png", titulo: "En casa", frase: "El primer día en su hogar." },
    { src: "assets/fotos-familia/foto-fam-02.png", titulo: "Con mamá", frase: "Piel con piel." },
    { src: "assets/fotos-familia/foto-fam-03.png", titulo: "Con papá", frase: "Su primer héroe." },
    { src: "assets/fotos-familia/foto-fam-04.png", titulo: "Hermanitos", frase: "La familia creció." },
    { src: "assets/fotos-familia/foto-fam-05.png", titulo: "Siesta", frase: "Descansando en casa." },
    { src: "assets/fotos-familia/foto-fam-06.png", titulo: "Primer paseo", frase: "Conociendo el mundo." },
    { src: "assets/fotos-familia/foto-fam-07.png", titulo: "Ropita", frase: "Cada detalle, tan tierno." },
    { src: "assets/fotos-familia/foto-fam-08.png", titulo: "Abuelos", frase: "El amor de toda la familia." },
    { src: "assets/fotos-familia/foto-fam-09.png", titulo: "Momento en casa", frase: "Los días simples también se guardan." },
  ],

  // ---------------------------------------------------------
  // GUÍA DE FOTOS PARA LA FAMILIA
  // (ideas para cuando no hay sesión profesional)
  // ---------------------------------------------------------
  guiaFotos: [
    { icono: "sonajero.svg", titulo: "Piecitos o manitos", texto: "Un primer plano bien cerquita, sin flash." },
    { icono: "luna.svg", titulo: "Bebé durmiendo", texto: "Con luz suave y natural, de costado." },
    { icono: "estrella.svg", titulo: "Sonrisa o gesto", texto: "Ese gesto espontáneo que lo dice todo." },
    { icono: "corazon.svg", titulo: "En brazos", texto: "Con mamá, papá o hermanitos." },
    { icono: "osito.svg", titulo: "Detalle especial", texto: "Manta, osito, ropita o pulsera." },
    { icono: "casita.svg", titulo: "Momento de casa", texto: "Una escena cotidiana y real." },
    { icono: "camara.svg", titulo: "Primer plano", texto: "Carita, pestañas o perfil." },
    { icono: "sobre-carta.svg", titulo: "Foto familiar", texto: "Todos juntos, aunque sea con el celular." },
  ],

  // ---------------------------------------------------------
  // FOOTER
  // ---------------------------------------------------------
  footer: {
    frase: "Lo tierno también puede vivir en un link.",
    creditos: "Realizado con amor por Filmarte Audiovisuales · Escuela Creativa Filmarte · Digital Carmelo",
  },

  // ---------------------------------------------------------
  // COLORES (paleta editable — se aplican como variables CSS)
  // ---------------------------------------------------------
  colores: {
    crema: "#FBF6EC",
    salvia: "#AFC4A0",
    durazno: "#F7D9BE",
    lila: "#DCCBEA",
    celeste: "#BFE3EE",
    beige: "#EFE3D0",
    blancoCalido: "#FFFDF8",
    azulFilmarte: "#2F5C8A",
    texto: "#4A4038",
  },
};
