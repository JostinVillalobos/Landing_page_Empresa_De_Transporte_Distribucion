import { Router } from "express";
import {
  crearValoracion,
  listarValoraciones,
} from "../controllers/valoraciones.controller.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import { crearValoracionSchema } from "../schemas/valoracion.schema.js";

const router = Router();

router.post(
  "/valoraciones",
  validateSchema(crearValoracionSchema),
  crearValoracion
);

router.get("/valoraciones", listarValoraciones);

export default router;
