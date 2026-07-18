import app from "./app.js";
import { connectDB } from "./db.js";
import { PORT, MAIL_HABILITADO } from "./config.js";

await connectDB();

if (!MAIL_HABILITADO) {
  console.warn(
    ">>> Aviso: falta MAIL_USER / MAIL_PASS en el .env. Las solicitudes se guardaran, pero no se enviara ningun correo."
  );
}

app.listen(PORT, () => {
  console.log(`Server on port ${PORT}`);
});
