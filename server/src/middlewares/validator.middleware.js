// Valida req.body contra un schema de zod. Si pasa, reemplaza req.body por los
// datos ya parseados y casteados (numeros, fechas) para el controlador.

export const validateSchema = (schema) => (req, res, next) => {
  const resultado = schema.safeParse(req.body);

  if (!resultado.success) {
    return res.status(400).json({
      errores: resultado.error.issues.map((issue) => issue.message),
    });
  }

  req.body = resultado.data;
  next();
};
