// En desarrollo VITE_API_URL no existe y la ruta queda relativa, asi que la
// peticion pasa por el proxy de Vite (ver vite.config.js) y no hay CORS.
// En produccion se define VITE_API_URL con la URL publica del servidor.
const API = import.meta.env.VITE_API_URL ?? "";

export const postValoracion = async (datos) => {
  const res = await fetch(`${API}/api/valoraciones`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.errores?.join(" ") ?? "Error al enviar la solicitud");
  }

  return data;
};
