import { NextRequest } from "next/server";
import {
  enviarAvisoConfirmacion,
  tokenConfirmacionValido,
  type TipoCorreo,
} from "@/lib/correos";

const tipos: TipoCorreo[] = ["RESERVA", "CITA", "DEVOLUCION"];

function pagina(titulo: string, mensaje: string, estado: number): Response {
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${titulo} · Polleras de Mi Tierra</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf7f2;color:#4c1d24;font-family:Arial,sans-serif;padding:24px}
    main{max-width:520px;background:white;border:1px solid #e7d9c6;border-radius:20px;padding:32px;text-align:center}
    h1{color:#7f1d3a;font-size:24px;margin:0 0 12px}
    p{line-height:1.6;margin:0}
  </style>
</head>
<body>
  <main>
    <h1>${titulo}</h1>
    <p>${mensaje}</p>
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

export async function GET(request: NextRequest) {
  const parametros = request.nextUrl.searchParams;
  const reserva = parametros.get("reserva") ?? "";
  const tipoTexto = parametros.get("tipo") ?? "";
  const token = parametros.get("token") ?? "";

  if (
    reserva === "" ||
    !tipos.includes(tipoTexto as TipoCorreo) ||
    !tokenConfirmacionValido(reserva, tipoTexto as TipoCorreo, token)
  ) {
    return pagina("Enlace no válido", "Este enlace de confirmación no es válido o ya no puede usarse.", 400);
  }

  const referer = request.headers.get("referer") ?? "";
  const userAgent = request.headers.get("user-agent") ?? "";
  const desdeGmail = /mail\.google\.com/.test(referer) ? "Gmail detectado" : "origen no confirmado";
  const origen = [desdeGmail, referer === "" ? "sin referencia" : referer, userAgent === "" ? "sin navegador" : userAgent]
    .join(" | ")
    .slice(0, 300);

  try {
    const enviado = await enviarAvisoConfirmacion(reserva, origen);
    if (!enviado) {
      return pagina("No pudimos avisar", "Recibimos tu confirmación, pero no pudimos avisar al equipo. Intenta de nuevo más tarde.", 502);
    }
  } catch {
    return pagina("No pudimos avisar", "Recibimos tu confirmación, pero no pudimos avisar al equipo. Intenta de nuevo más tarde.", 502);
  }

  return pagina(
    "Recibido",
    "El equipo de trabajo de Polleras de Mi Tierra confirma que su reserva fue hecha de forma exitosa. Agradecemos su confianza.",
    200,
  );
}
