// Variables de entorno. Se cargan con --env-file=.env (nativo de Node 20+).

export const PORT = process.env.PORT || 3000;

export const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/transportedb";

export const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

// Por defecto Gmail. Se pueden sobrescribir para usar otro proveedor SMTP
// o un servidor de pruebas sin tocar el codigo.
export const MAIL_HOST = process.env.MAIL_HOST || "smtp.gmail.com";
export const MAIL_PORT = Number(process.env.MAIL_PORT) || 465;

export const MAIL_USER = process.env.MAIL_USER;
export const MAIL_PASS = process.env.MAIL_PASS;
export const MAIL_FROM =
  process.env.MAIL_FROM || `"TransVia Logistica" <${process.env.MAIL_USER}>`;

// Si faltan las credenciales el servidor igual arranca: las solicitudes se
// guardan en la base de datos y el envio del correo se omite con un aviso.
export const MAIL_HABILITADO = Boolean(MAIL_USER && MAIL_PASS);
