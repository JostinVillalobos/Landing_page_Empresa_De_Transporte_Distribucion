import Valoracion from "../models/valoracion.model.js";
import { enviarCorreoValoracion } from "../libs/mailer.js";
import { folioDe } from "../libs/templates.js";

export const crearValoracion = async (req, res) => {
  try {
    // Primero se guarda: la solicitud no se puede perder aunque falle el correo.
    const valoracion = new Valoracion(req.body);
    await valoracion.save();

    try {
      await enviarCorreoValoracion(valoracion);
      valoracion.correoEnviado = true;
      await valoracion.save();
    } catch (error) {
      console.error(
        `>>> No se pudo enviar el correo de la valoracion ${valoracion._id}:`,
        error.message
      );
    }

    res.status(201).json({
      id: valoracion._id,
      folio: folioDe(valoracion),
      correoEnviado: valoracion.correoEnviado,
      mensaje: "Solicitud recibida",
    });
  } catch (error) {
    console.error(">>> Error creando la valoracion:", error.message);
    res.status(500).json({
      errores: ["No pudimos procesar tu solicitud. Intenta de nuevo mas tarde."],
    });
  }
};

// Solo para verificar en local que las solicitudes se estan guardando.
export const listarValoraciones = async (req, res) => {
  try {
    const valoraciones = await Valoracion.find().sort({ createdAt: -1 });
    res.json(valoraciones);
  } catch (error) {
    console.error(">>> Error listando las valoraciones:", error.message);
    res.status(500).json({ errores: ["Error al obtener las valoraciones"] });
  }
};
