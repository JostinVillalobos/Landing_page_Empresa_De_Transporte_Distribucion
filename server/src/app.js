import express from "express";
import morgan from "morgan";
import cors from "cors";
import { CLIENT_ORIGIN } from "./config.js";
import valoracionesRoutes from "./routes/valoraciones.routes.js";

const app = express();

app.use(morgan("dev"));
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// Todas las rutas del servidor tienen que empezar con /api
app.use("/api", valoracionesRoutes);

app.use((req, res) => {
  res.status(404).json({ errores: ["Ruta no encontrada"] });
});

export default app;
