import nodemailer from "nodemailer";
import {
  MAIL_HOST,
  MAIL_PORT,
  MAIL_USER,
  MAIL_PASS,
  MAIL_FROM,
  MAIL_HABILITADO,
} from "../config.js";
import { plantillaValoracion, folioDe } from "./templates.js";

// El transporter solo se crea si hay credenciales configuradas en el .env.
const transporter = MAIL_HABILITADO
  ? nodemailer.createTransport({
      host: MAIL_HOST,
      port: MAIL_PORT,
      // El 465 va sobre TLS directo; los demas (587, 1025...) usan STARTTLS.
      secure: MAIL_PORT === 465,
      auth: {
        user: MAIL_USER,
        pass: MAIL_PASS,
      },
    })
  : null;

export const enviarCorreoValoracion = async (valoracion) => {
  if (!transporter) {
    throw new Error(
      "Envio de correo deshabilitado: falta configurar MAIL_USER y MAIL_PASS en el .env"
    );
  }

  await transporter.sendMail({
    from: MAIL_FROM,
    to: valoracion.email,
    replyTo: MAIL_USER,
    subject: `Tu solicitud de valoracion #${folioDe(valoracion)} - TransVia Logistica`,
    html: plantillaValoracion(valoracion),
  });
};
