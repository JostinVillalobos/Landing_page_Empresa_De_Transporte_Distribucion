import { z } from "zod";
import { SERVICIOS, TIPOS_CARGA } from "../models/valoracion.model.js";

export const crearValoracionSchema = z.object({
  nombre: z
    .string({ error: "El nombre es obligatorio" })
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(80, "El nombre no puede superar los 80 caracteres"),

  empresa: z
    .string()
    .trim()
    .max(80, "El nombre de la empresa no puede superar los 80 caracteres")
    .optional()
    .or(z.literal("")),

  email: z.email({ error: "El correo electronico no es valido" }).trim(),

  telefono: z
    .string({ error: "El telefono es obligatorio" })
    .trim()
    .regex(/^[0-9+\-\s()]{8,20}$/, "El telefono no es valido"),

  servicio: z.enum(SERVICIOS, { error: "Selecciona un servicio valido" }),

  origen: z
    .string({ error: "El origen es obligatorio" })
    .trim()
    .min(2, "El origen debe tener al menos 2 caracteres")
    .max(120, "El origen no puede superar los 120 caracteres"),

  destino: z
    .string({ error: "El destino es obligatorio" })
    .trim()
    .min(2, "El destino debe tener al menos 2 caracteres")
    .max(120, "El destino no puede superar los 120 caracteres"),

  tipoCarga: z.enum(TIPOS_CARGA, { error: "Selecciona un tipo de carga valido" }),

  pesoKg: z.coerce
    .number({ error: "El peso debe ser un numero" })
    .positive("El peso debe ser mayor que 0")
    .max(50000, "Para cargas de mas de 50.000 kg contactanos por telefono"),

  fechaEstimada: z.coerce
    .date({ error: "La fecha estimada no es valida" })
    .optional()
    .or(z.literal("").transform(() => undefined)),

  mensaje: z
    .string()
    .trim()
    .max(1000, "El mensaje no puede superar los 1000 caracteres")
    .optional()
    .or(z.literal("")),
});
