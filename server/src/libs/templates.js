// Plantilla HTML del correo de valoracion que recibe el solicitante.

// El mensaje y los lugares son texto libre del usuario: hay que escaparlos
// antes de interpolarlos en el HTML del correo.
const esc = (valor = "") =>
  String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const ETIQUETAS_SERVICIO = {
  distribucion: "Distribucion de ultima milla",
  ltl: "Carga consolidada (LTL)",
  ftl: "Carga completa (FTL)",
  bodegaje: "Almacenamiento y bodegaje",
  "cadena-frio": "Cadena de frio",
  "logistica-inversa": "Logistica inversa",
};

const ETIQUETAS_CARGA = {
  general: "Carga general",
  fragil: "Carga fragil",
  refrigerada: "Carga refrigerada",
  peligrosa: "Mercancia peligrosa",
  voluminosa: "Carga voluminosa",
};

export const folioDe = (valoracion) =>
  String(valoracion._id).slice(-6).toUpperCase();

// El input date del formulario manda "2026-08-01", que se parsea como
// medianoche UTC. Hay que formatear en UTC o en husos negativos el correo
// mostraria el dia anterior al que eligio el cliente.
const formatearFecha = (fecha) =>
  fecha
    ? new Date(fecha).toLocaleDateString("es-CR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Sin fecha definida";

const fila = (etiqueta, valor) => `
  <tr>
    <td style="padding:10px 14px;border-bottom:1px solid #e9ecef;color:#6c757d;font-size:14px;">${etiqueta}</td>
    <td style="padding:10px 14px;border-bottom:1px solid #e9ecef;color:#212529;font-size:14px;font-weight:600;">${valor}</td>
  </tr>`;

export const plantillaValoracion = (v) => {
  const folio = folioDe(v);

  return `<!DOCTYPE html>
<html lang="es">
  <body style="margin:0;padding:24px 12px;background:#f4f6f8;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border-collapse:collapse;width:100%;box-shadow:0 2px 12px rgba(0,0,0,.06);">
      <tr>
        <td style="background:#0d3b66;padding:28px 24px;">
          <p style="margin:0;color:#ffd166;font-size:13px;letter-spacing:1.5px;text-transform:uppercase;">TransVia Logistica S.A.</p>
          <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;">Recibimos tu solicitud de valoracion</h1>
          <p style="margin:8px 0 0;color:#c9d8e8;font-size:14px;">Folio <strong style="color:#ffffff;">#${folio}</strong></p>
        </td>
      </tr>

      <tr>
        <td style="padding:24px;">
          <p style="margin:0 0 6px;color:#212529;font-size:16px;">Hola ${esc(v.nombre)},</p>
          <p style="margin:0 0 20px;color:#495057;font-size:14px;line-height:1.6;">
            Gracias por contactarnos. Este es el resumen de la informacion que nos enviaste.
            Nuestro equipo comercial la esta revisando y te enviara la cotizacion detallada
            dentro de las proximas <strong>24 horas habiles</strong>.
          </p>

          <table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #e9ecef;border-radius:8px;overflow:hidden;">
            ${fila("Servicio", esc(ETIQUETAS_SERVICIO[v.servicio] ?? v.servicio))}
            ${fila("Origen", esc(v.origen))}
            ${fila("Destino", esc(v.destino))}
            ${fila("Tipo de carga", esc(ETIQUETAS_CARGA[v.tipoCarga] ?? v.tipoCarga))}
            ${fila("Peso aproximado", `${esc(v.pesoKg)} kg`)}
            ${fila("Fecha estimada", esc(formatearFecha(v.fechaEstimada)))}
            ${v.empresa ? fila("Empresa", esc(v.empresa)) : ""}
            ${fila("Telefono de contacto", esc(v.telefono))}
          </table>

          ${
            v.mensaje
              ? `<div style="margin-top:18px;padding:14px 16px;background:#f8f9fa;border-left:4px solid #0d3b66;border-radius:4px;">
                   <p style="margin:0 0 4px;color:#6c757d;font-size:12px;text-transform:uppercase;letter-spacing:.5px;">Tu mensaje</p>
                   <p style="margin:0;color:#212529;font-size:14px;line-height:1.6;white-space:pre-wrap;">${esc(v.mensaje)}</p>
                 </div>`
              : ""
          }

          <p style="margin:22px 0 0;color:#6c757d;font-size:13px;line-height:1.6;">
            Si algun dato no es correcto, respondenos a este mismo correo indicando el folio
            <strong>#${folio}</strong> y lo actualizamos.
          </p>
        </td>
      </tr>

      <tr>
        <td style="background:#f8f9fa;padding:20px 24px;border-top:1px solid #e9ecef;">
          <p style="margin:0 0 4px;color:#212529;font-size:14px;font-weight:600;">TransVia Logistica S.A.</p>
          <p style="margin:0;color:#6c757d;font-size:13px;line-height:1.7;">
            Zona Franca Metropolitana, Barreal de Heredia, Costa Rica<br />
            Tel. +506 2100 4500&nbsp;&nbsp;|&nbsp;&nbsp;contacto@transvialogistica.cr<br />
            Lunes a viernes de 7:00 a. m. a 6:00 p. m. &middot; Sabados de 8:00 a. m. a 12:00 m. d.
          </p>
        </td>
      </tr>
    </table>

    <p style="max-width:640px;margin:16px auto 0;color:#adb5bd;font-size:11px;text-align:center;">
      Recibiste este correo porque solicitaste una valoracion en transvialogistica.cr
    </p>
  </body>
</html>`;
};
