import {
  enviarAvisoConfirmacion,
  tokenConfirmacionValido,
  type TipoCorreo,
} from "@/lib/correos";
import { confirmarReservaPorCorreo } from "@/lib/reservas";

const tipos: TipoCorreo[] = ["RESERVA", "CITA", "DEVOLUCION"];

function esTipoCorreo(valor: string): valor is TipoCorreo {
  return tipos.includes(valor as TipoCorreo);
}

function escaparHtml(valor: string): string {
  return valor
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fechaBonita(iso: string | undefined): string {
  if (iso === undefined || iso === "") return "la fecha acordada";
  const [anio, mes, dia] = iso.split("-");
  if (anio === undefined || mes === undefined || dia === undefined) return iso;
  return `${dia}/${mes}/${anio}`;
}

function pagina({
  titulo,
  mensaje,
  detalle,
  estado,
}: {
  titulo: string;
  mensaje: string;
  detalle?: string;
  estado: number;
}): Response {
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escaparHtml(titulo)} · Polleras de Mi Tierra</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf7f2;color:#4c1d24;font-family:Arial,sans-serif;padding:24px}
    main{max-width:520px;background:white;border:1px solid #e7d9c6;border-radius:20px;padding:32px;text-align:center}
    h1{color:#7f1d3a;font-size:24px;margin:0 0 12px}
    p{line-height:1.7;margin:0;font-size:17px}
    p + p{margin-top:12px}
    .detalle{margin-top:18px;padding:14px;border-radius:14px;background:#fdf6ec;font-size:16px}
  </style>
</head>
<body>
  <main>
    <h1>${escaparHtml(titulo)}</h1>
    <p>${escaparHtml(mensaje)}</p>
    ${detalle === undefined ? "" : `<p class="detalle">${detalle}</p>`}
  </main>
</body>
</html>`;

  return new Response(html, {
    status: estado,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function origenDelClic(headers: Headers): string {
  const referer = headers.get("referer") ?? "";
  const userAgent = headers.get("user-agent") ?? "";
  const desdeGmail = /mail\.google\.com/.test(referer) ? "Gmail detectado" : "origen no confirmado";
  return [desdeGmail, referer === "" ? "sin referencia" : referer, userAgent === "" ? "sin navegador" : userAgent]
    .join(" | ")
    .slice(0, 300);
}

// Procesa el enlace del correo una sola vez: valida la firma, confirma la
// reserva, aparta la fecha y deja la notificación para el equipo.
export async function procesarConfirmacion({
  reservaId,
  tipo,
  token,
  headers,
}: {
  reservaId: string;
  tipo: string;
  token: string;
  headers: Headers;
}): Promise<Response> {
  if (
    reservaId.trim() === "" ||
    !esTipoCorreo(tipo) ||
    !tokenConfirmacionValido(reservaId, tipo, token)
  ) {
    return pagina({
      titulo: "Enlace no válido",
      mensaje: "Este enlace de confirmación no es válido o ya no puede usarse.",
      estado: 400,
    });
  }

  const resultado = await confirmarReservaPorCorreo(reservaId);
  const reserva = resultado.reserva;
  const detalle =
    reserva === undefined
      ? undefined
      : `<strong>${escaparHtml(reserva.polleraNombre)}</strong><br>Fecha: ${escaparHtml(fechaBonita(reserva.fecha))}`;

  if (!resultado.ok) {
    return pagina({
      titulo: "No se pudo confirmar",
      mensaje: resultado.mensaje,
      detalle,
      estado: 409,
    });
  }

  if (resultado.yaConfirmada === true) {
    return pagina({
      titulo: "Reserva ya confirmada",
      mensaje: "Tu reserva ya estaba confirmada. No necesitas hacer nada más.",
      detalle,
      estado: 200,
    });
  }

  // El aviso por correo es un extra: si falla, la notificación ya quedó en la
  // base y el equipo la verá en su panel.
  let correoEnviado = true;
  try {
    correoEnviado = await enviarAvisoConfirmacion(reservaId, origenDelClic(headers));
  } catch {
    correoEnviado = false;
  }

  return pagina({
    titulo: "Reserva confirmada",
    mensaje: correoEnviado
      ? "Tu reserva quedó confirmada y el equipo ya recibió el aviso."
      : "Tu reserva quedó confirmada. El equipo verá el aviso en su panel de notificaciones.",
    detalle,
    estado: 200,
  });
}
