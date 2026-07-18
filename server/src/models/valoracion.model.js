import mongoose from "mongoose";

export const SERVICIOS = [
  "distribucion",
  "ltl",
  "ftl",
  "bodegaje",
  "cadena-frio",
  "logistica-inversa",
];

export const TIPOS_CARGA = [
  "general",
  "fragil",
  "refrigerada",
  "peligrosa",
  "voluminosa",
];

const valoracionSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    empresa: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    telefono: {
      type: String,
      required: true,
      trim: true,
    },
    servicio: {
      type: String,
      required: true,
      enum: SERVICIOS,
    },
    origen: {
      type: String,
      required: true,
      trim: true,
    },
    destino: {
      type: String,
      required: true,
      trim: true,
    },
    tipoCarga: {
      type: String,
      required: true,
      enum: TIPOS_CARGA,
    },
    pesoKg: {
      type: Number,
      required: true,
      min: 1,
    },
    fechaEstimada: {
      type: Date,
    },
    mensaje: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    estado: {
      type: String,
      enum: ["pendiente", "contactado", "cotizado", "cerrado"],
      default: "pendiente",
    },
    correoEnviado: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Valoracion", valoracionSchema);
