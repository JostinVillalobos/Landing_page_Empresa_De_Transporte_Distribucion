// TODO el texto de la landing vive aqui. Para adaptar la pagina a otra empresa
// basta con editar este archivo: no hay que tocar ningun componente.
//
// Los iconos se escriben como texto (ej. "FaTruckFast") y se resuelven en
// src/components/iconos.js. Los nombres disponibles estan listados ahi.

export const content = {
  empresa: {
    nombre: "TransVia Logistica",
    nombreLegal: "TransVia Logistica S.A.",
    tagline: "Distribucion que llega a tiempo, siempre",
  },

  nav: [
    { id: "inicio", etiqueta: "Inicio" },
    { id: "nosotros", etiqueta: "Nosotros" },
    { id: "servicios", etiqueta: "Servicios" },
    { id: "contacto", etiqueta: "Contacto" },
  ],

  hero: {
    eyebrow: "Operamos en toda Centroamerica",
    titulo: "Tu carga en movimiento, tu negocio en crecimiento",
    descripcion:
      "Somos el socio logistico de mas de 400 empresas en la region. Distribuimos, almacenamos y transportamos mercancia con trazabilidad en tiempo real y entregas puntuales.",
    ctaPrimario: { texto: "Solicitar valoracion", href: "#contacto" },
    ctaSecundario: { texto: "Ver servicios", href: "#servicios" },
    destacados: [
      { icono: "FaClock", texto: "Entregas en 24-48 h" },
      { icono: "FaLocationDot", texto: "Rastreo en tiempo real" },
      { icono: "FaShieldHalved", texto: "Carga asegurada" },
    ],
  },

  nosotros: {
    eyebrow: "Nosotros",
    titulo: "Mas de 20 anos moviendo la economia de la region",
    parrafos: [
      "TransVia Logistica nacio en 1998 como una pequena flota de tres camiones que distribuia abarrotes en el Valle Central. Hoy operamos mas de 180 unidades propias y tres centros de distribucion que conectan Costa Rica con el resto de Centroamerica.",
      "Nuestro crecimiento se apoya en algo simple: entender que detras de cada envio hay un negocio que depende de que la mercancia llegue completa y a tiempo. Por eso invertimos en tecnologia de rastreo, en mantenimiento preventivo de la flota y, sobre todo, en un equipo que conoce cada ruta de memoria.",
    ],
    estadisticas: [
      { valor: "20+", etiqueta: "Anos de experiencia" },
      { valor: "180", etiqueta: "Unidades en flota" },
      { valor: "400+", etiqueta: "Clientes activos" },
      { valor: "99.2%", etiqueta: "Entregas a tiempo" },
    ],
    valores: [
      {
        icono: "FaHandshake",
        titulo: "Compromiso",
        descripcion:
          "Cumplimos la fecha que prometemos. Si algo cambia en la ruta, te enteras antes que nadie.",
      },
      {
        icono: "FaEye",
        titulo: "Transparencia",
        descripcion:
          "Tarifas claras sin cargos ocultos y seguimiento del envio disponible las 24 horas.",
      },
      {
        icono: "FaLeaf",
        titulo: "Sostenibilidad",
        descripcion:
          "Optimizamos rutas y renovamos la flota para reducir el consumo de combustible por entrega.",
      },
    ],
  },

  servicios: {
    eyebrow: "Servicios",
    titulo: "Soluciones logisticas de punta a punta",
    descripcion:
      "Cubrimos toda la cadena: desde el almacenamiento de tu inventario hasta la entrega en la puerta de tu cliente final.",
    lista: [
      {
        id: "distribucion",
        icono: "FaTruckFast",
        titulo: "Distribucion de ultima milla",
        descripcion:
          "Entregamos directo al cliente final con ventanas horarias definidas, confirmacion de entrega digital y firma electronica.",
      },
      {
        id: "ltl",
        icono: "FaBoxesStacked",
        titulo: "Carga consolidada (LTL)",
        descripcion:
          "Compartes espacio y costo con otros envios. Ideal para volumenes pequenos y medianos que no llenan un camion completo.",
      },
      {
        id: "ftl",
        icono: "FaTruckMoving",
        titulo: "Carga completa (FTL)",
        descripcion:
          "Una unidad dedicada exclusivamente a tu mercancia, sin escalas ni trasiegos. La opcion mas rapida y segura para grandes volumenes.",
      },
      {
        id: "bodegaje",
        icono: "FaWarehouse",
        titulo: "Almacenamiento y bodegaje",
        descripcion:
          "Centros de distribucion con control de inventario, monitoreo 24/7 y preparacion de pedidos lista para despachar.",
      },
      {
        id: "cadena-frio",
        icono: "FaSnowflake",
        titulo: "Cadena de frio",
        descripcion:
          "Unidades refrigeradas con registro continuo de temperatura para productos perecederos, farmaceuticos y congelados.",
      },
      {
        id: "logistica-inversa",
        icono: "FaArrowRotateLeft",
        titulo: "Logistica inversa",
        descripcion:
          "Gestionamos devoluciones, cambios y recoleccion de material reciclable con la misma trazabilidad que una entrega.",
      },
    ],
  },

  contacto: {
    eyebrow: "Contacto",
    titulo: "Conversemos sobre tu operacion",
    descripcion:
      "Contanos que necesitas mover y te enviamos una valoracion sin costo directo a tu correo.",
    datos: [
      {
        icono: "FaLocationDot",
        etiqueta: "Oficinas centrales",
        valor: "Zona Franca Metropolitana, Barreal de Heredia, Costa Rica",
      },
      {
        icono: "FaPhone",
        etiqueta: "Telefono",
        valor: "+506 2100 4500",
        href: "https://wa.me/50621004500",
      },
      {
        icono: "FaWhatsapp",
        etiqueta: "WhatsApp",
        valor: "+506 8700 1122",
        href: "https://wa.me/50687001122",
      },
      {
        icono: "FaEnvelope",
        etiqueta: "Correo",
        valor: "contacto@transvialogistica.cr",
        href: "mailto:contacto@transvialogistica.cr",
      },
      {
        icono: "FaClock",
        etiqueta: "Horario de atencion",
        valor: "Lunes a viernes de 7:00 a. m. a 6:00 p. m. | Sabados de 8:00 a. m. a 12:00 m. d.",
      },
    ],
  },

  formulario: {
    titulo: "Solicitar una valoracion",
    descripcion:
      "Completa los datos y recibiras el resumen de tu solicitud en el correo. Nuestro equipo te envia la cotizacion detallada en menos de 24 horas habiles.",
    boton: "Enviar solicitud",
    botonEnviando: "Enviando...",
    exito:
      "Listo. Recibimos tu solicitud y te enviamos el resumen a tu correo. Revisa tambien la carpeta de spam.",
    exitoSinCorreo:
      "Recibimos tu solicitud y ya la estamos revisando. No pudimos enviarte el correo de confirmacion, pero nuestro equipo te contactara igual.",
    error: "No pudimos enviar tu solicitud. Revisa los datos e intenta de nuevo.",
    nota: "Al enviar aceptas que te contactemos por correo o telefono para dar seguimiento a esta solicitud.",
    campos: {
      nombre: { etiqueta: "Nombre completo", placeholder: "Ana Rojas Vargas" },
      empresa: { etiqueta: "Empresa (opcional)", placeholder: "Comercial Los Andes" },
      email: { etiqueta: "Correo electronico", placeholder: "ana@empresa.com" },
      telefono: { etiqueta: "Telefono", placeholder: "+506 8888 8888" },
      servicio: { etiqueta: "Servicio de interes", placeholder: "Selecciona un servicio" },
      origen: { etiqueta: "Origen", placeholder: "San Jose, Costa Rica" },
      destino: { etiqueta: "Destino", placeholder: "Liberia, Guanacaste" },
      tipoCarga: { etiqueta: "Tipo de carga", placeholder: "Selecciona el tipo" },
      pesoKg: { etiqueta: "Peso aproximado (kg)", placeholder: "250" },
      fechaEstimada: { etiqueta: "Fecha estimada (opcional)" },
      mensaje: {
        etiqueta: "Detalles adicionales (opcional)",
        placeholder: "Contanos cualquier detalle relevante: dimensiones, frecuencia del envio, requisitos especiales...",
      },
    },
    // Los value tienen que coincidir con los enum del modelo de Mongoose
    // (server/src/models/valoracion.model.js).
    opcionesServicio: [
      { value: "distribucion", label: "Distribucion de ultima milla" },
      { value: "ltl", label: "Carga consolidada (LTL)" },
      { value: "ftl", label: "Carga completa (FTL)" },
      { value: "bodegaje", label: "Almacenamiento y bodegaje" },
      { value: "cadena-frio", label: "Cadena de frio" },
      { value: "logistica-inversa", label: "Logistica inversa" },
    ],
    opcionesTipoCarga: [
      { value: "general", label: "Carga general" },
      { value: "fragil", label: "Carga fragil" },
      { value: "refrigerada", label: "Carga refrigerada" },
      { value: "peligrosa", label: "Mercancia peligrosa" },
      { value: "voluminosa", label: "Carga voluminosa" },
    ],
  },

  footer: {
    descripcion:
      "Operador logistico costarricense con cobertura regional. Distribucion, almacenamiento y transporte de carga desde 1998.",
    tituloEnlaces: "Navegacion",
    tituloContacto: "Contacto",
    redes: [
      { icono: "FaLinkedin", etiqueta: "LinkedIn", href: "https://linkedin.com" },
      { icono: "FaFacebook", etiqueta: "Facebook", href: "https://facebook.com" },
      { icono: "FaInstagram", etiqueta: "Instagram", href: "https://instagram.com" },
    ],
    copyright: "TransVia Logistica S.A. Todos los derechos reservados.",
  },
};
