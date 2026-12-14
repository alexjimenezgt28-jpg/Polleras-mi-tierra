import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { db } from "@/src/prisma/db";
import { hayConexionConfigurada } from "@/lib/catalogo-db";
import { marcarCorreoEnviado, obtenerReserva, type Reserva } from "@/lib/reservas";

export type TipoCorreo = "RESERVA" | "CITA" | "DEVOLUCION";

type ResultadoEnvio = {
  enviados: number;
  fallidos: number;
};

type ConfiguracionCorreo =
  | { proveedor: "resend"; apiKey: string; remitente: string }
  | { proveedor: "mailjet"; apiKey: string; apiSecret: string; remitente: string };

function valorEnv(nombre: string): string {
  const valor = process.env[nombre]?.trim() ?? "";
  if (valor === "") return "";
  if (valor.includes("...") || valor.includes("XXXX") || valor.includes("example")) return "";
  return valor;
}

// Secreto dedicado para firmar los enlaces de confirmación. Sin él no se emiten
// enlaces verificables (mejor desactivarlos que firmar con una clave por defecto).
function secretoConfirmacion(): string {
  return valorEnv("SECRETO_CONFIRMACION");
}

export function tokenConfirmacionCorreo(reservaId: string, tipo: TipoCorreo): string {
  const secreto = secretoConfirmacion();
  if (secreto === "") return "";
  const valor = `${reservaId}:${tipo}`;
  return createHmac("sha256", secreto).update(valor).digest("hex").slice(0, 32);
}

export function tokenConfirmacionValido(
  reservaId: string,
  tipo: TipoCorreo,
  token: string,
): boolean {
  if (!/^[0-9a-f]{32}$/.test(token)) return false;
  const esperado = tokenConfirmacionCorreo(reservaId, tipo);
  if (esperado === "" || token.length !== esperado.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(esperado));
}

function urlConfirmacion(reservaId: string, tipo: TipoCorreo): string {
  const token = tokenConfirmacionCorreo(reservaId, tipo);
  if (token === "") return "";
  const base = valorEnv("SITE_URL").replace(/\/+$/, "") || "http://localhost:3000";
  const parametros = new URLSearchParams({ tipo, token });
  return `${base}/api/confirmar-reserva/${encodeURIComponent(reservaId)}?${parametros.toString()}`;
}

function mensajeError(error: unknown): string {
  if (error instanceof Error) return error.message.slice(0, 500);
  if (typeof error === "object" && error !== null && "message" in error) {
    return String(error.message).slice(0, 500);
  }
  return "No se pudo enviar el correo.";
}

function configuracionCorreo(): ConfiguracionCorreo | null {
  if (valorEnv("CORREO_PROVEEDOR").toLowerCase() === "mailjet") {
    const apiKey = valorEnv("MAILJET_API_KEY");
    const apiSecret = valorEnv("MAILJET_API_SECRET");
    const remitente = valorEnv("MAILJET_REMITENTE");
    if (apiKey === "" || apiSecret === "" || remitente === "") return null;
    return { proveedor: "mailjet", apiKey, apiSecret, remitente };
  }

  const apiKey = valorEnv("RESEND_API_KEY");
  const remitente = valorEnv("CORREO_REMITENTE");
  if (apiKey === "" || remitente === "") return null;
  return { proveedor: "resend", apiKey, remitente };
}

function remitenteMailjet(valor: string): { Email: string; Name: string } {
  const coincidencia = /^(.*?)\s*<([^>]+)>$/.exec(valor);
  const Email = (coincidencia?.[2] ?? valor).trim().toLowerCase();
  const nombre = (coincidencia?.[1] ?? "Polleras de Mi Tierra").trim().replaceAll('"', "");
  return { Email, Name: nombre === "" ? "Polleras de Mi Tierra" : nombre };
}

async function entregarCorreo(
  configuracion: ConfiguracionCorreo,
  destinatario: string,
  asuntoCorreo: string,
  plantilla: { html: string; texto: string },
): Promise<void> {
  const responderA = valorEnv("CORREO_EQUIPO");

  if (configuracion.proveedor === "resend") {
    const resend = new Resend(configuracion.apiKey);
    const respuesta = await resend.emails.send({
      from: configuracion.remitente,
      to: destinatario,
      replyTo: responderA === "" ? undefined : responderA,
      subject: asuntoCorreo,
      html: plantilla.html,
      text: plantilla.texto,
    });
    if (respuesta.error !== null && respuesta.error !== undefined) {
      throw new Error(respuesta.error.message ?? "Resend rechazó el correo.");
    }
    return;
  }

  const credenciales = Buffer.from(`${configuracion.apiKey}:${configuracion.apiSecret}`).toString("base64");
  const respuesta = await fetch("https://api.mailjet.com/v3.1/send", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credenciales}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      Messages: [
        {
          From: remitenteMailjet(configuracion.remitente),
          To: [{ Email: destinatario }],
          ...(responderA === "" ? {} : { ReplyTo: { Email: responderA } }),
          Subject: asuntoCorreo,
          HTMLPart: plantilla.html,
          TextPart: plantilla.texto,
        },
      ],
    }),
  });
  const cuerpo = await respuesta.text();
  if (!respuesta.ok) {
    throw new Error(`Mailjet ${respuesta.status}: ${cuerpo.slice(0, 300)}`);
  }

  const datos = JSON.parse(cuerpo) as {
    Messages?: Array<{ Status?: string; Errors?: Array<{ ErrorMessage?: string }> }>;
  };
  const mensaje = datos.Messages?.[0];
  if (mensaje === undefined || mensaje.Status === "success") return;

  const detalle = mensaje.Errors?.map((error) => error.ErrorMessage ?? "")
    .filter((texto) => texto !== "")
    .join("; ");
  throw new Error(detalle === "" ? `Mailjet rechazó el correo: ${mensaje.Status ?? "estado desconocido"}` : detalle);
}

function escapar(valor: string | null): string {
  return (valor ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fechaBonita(iso: string | null): string {
  if (iso === null) return "por coordinar";
  const [anio, mes, dia] = iso.split("-");
  if (anio === undefined || mes === undefined || dia === undefined) return iso;
  return `${dia}/${mes}/${anio}`;
}

function horaBonita(iso: string | null): string {
  if (iso === null) return "";
  const [hora, minutos] = iso.split(":");
  if (hora === undefined || minutos === undefined) return iso;
  return `${hora}:${minutos}`;
}

function destinatarios(reserva: Reserva): string[] {
  const correoEquipo = valorEnv("CORREO_EQUIPO");
  const lista = [reserva.clienteCorreo, correoEquipo]
    .map((correo) => correo?.trim().toLowerCase() ?? "")
    .filter((correo) => correo !== "");
  return [...new Set(lista)];
}

function asunto(tipo: TipoCorreo, reserva: Reserva): string {
  if (tipo === "RESERVA") {
    return `Solicitud de reserva recibida · ${reserva.polleraNombre} · ${fechaBonita(reserva.fecha)}`;
  }
  if (tipo === "CITA") {
    return `Cita registrada · ${reserva.polleraNombre} · ${fechaBonita(reserva.fecha)}`;
  }
  return `Devolución registrada · ${reserva.polleraNombre}`;
}

function contenido(tipo: TipoCorreo, reserva: Reserva, paraEquipo: boolean): { html: string; texto: string } {
  const nombre = escapar(reserva.clienteNombre);
  const pollera = escapar(reserva.polleraNombre);
  const fecha = fechaBonita(reserva.fecha);
  const modalidad = reserva.modalidad === "POLLERA_SOLA" ? "Solo pollera" : "Con prendas y tembleques";
  const telefono = escapar(reserva.clienteTelefono);
  const correo = escapar(reserva.clienteCorreo);
  const identificador = escapar(reserva.id);

  const introduccion =
    tipo === "RESERVA"
      ? `Recibimos la solicitud de ${nombre} para ${pollera} el ${fecha}. La pollera queda pendiente: se aparta cuando se confirme el depósito.`
      : tipo === "CITA"
        ? `La cita de ${nombre} quedó registrada para ${pollera} el ${fecha}.`
        : `Registramos la devolución de ${pollera} de parte de ${nombre}.`;

  const detalles =
    tipo === "CITA"
      ? `<li>Prueba: ${fechaBonita(reserva.fechaPrueba)} ${horaBonita(reserva.horaPrueba)}</li>
         <li>Entrega: ${fechaBonita(reserva.fechaEntrega)}</li>
         <li>Devolución: ${fechaBonita(reserva.fechaDevolucion)}</li>`
      : `<li>Fecha del alquiler: ${fecha}</li><li>Modalidad: ${modalidad}</li>`;

  // Solo la reserva se confirma desde el correo. Las citas y devoluciones se
  // avisan, pero no deben alterar el estado de la reserva.
  const enlaceConfirmacion = tipo === "RESERVA" ? urlConfirmacion(reserva.id, tipo) : "";

  // Si no hay SECRETO_CONFIRMACION configurado, se omite el botón de confirmación.
  const bloqueConfirmacion =
    enlaceConfirmacion === ""
      ? ""
      : `<p><a href="${escapar(enlaceConfirmacion)}" style="display:inline-block;padding:12px 20px;border:1px solid #7f1d3a;border-radius:999px;color:#7f1d3a;text-decoration:none;font-weight:bold">Confirmar mi reserva</a></p>
       <p>Al tocar este botón, tu reserva queda confirmada y el equipo de Polleras de Mi Tierra recibe el aviso con tus datos.</p>
       <p>Guarda este correo. Si necesitas cambiar la fecha, responde a este mensaje o escríbenos por WhatsApp.</p>`;

  const bloqueConfirmacionTexto =
    enlaceConfirmacion === ""
      ? ""
      : `Confirma tu reserva aquí: ${enlaceConfirmacion}\nAl tocar el botón, tu reserva queda confirmada y el equipo de Polleras de Mi Tierra recibe el aviso con tus datos.\nGuarda este correo. Si necesitas cambiar la fecha, responde a este mensaje o escríbenos por WhatsApp.`;

  const notaEquipo = paraEquipo
    ? `<p><strong>Para el equipo:</strong> ${telefono} · ${correo || "sin correo"} · Solicitud ${identificador}.</p>`
    : `<p>Si el correo fue enviado a la sección de Spam, márcalo como <strong>"No es spam"</strong> para que sigamos en contacto.</p>
       ${bloqueConfirmacion}
       <p>Si necesitas cambiar algo, responde a este correo o escríbenos por WhatsApp.</p>`;


  const html = `<div style="font-family:Arial,sans-serif;color:#4c1d24;line-height:1.6">
    <h1 style="color:#7f1d3a">Polleras de Mi Tierra</h1>
    <p>${introduccion}</p>
    <ul>${detalles}</ul>
    ${notaEquipo}
    <p>Gracias,<br>Equipo Polleras de Mi Tierra</p>
  </div>`;

  const texto = [
    "Polleras de Mi Tierra",
    introduccion.replace(/<[^>]+>/g, "").replaceAll("&amp;", "&"),
    tipo === "CITA"
      ? `Prueba: ${fechaBonita(reserva.fechaPrueba)} ${horaBonita(reserva.horaPrueba)}\nEntrega: ${fechaBonita(reserva.fechaEntrega)}\nDevolución: ${fechaBonita(reserva.fechaDevolucion)}`
      : `Fecha: ${fecha}\nModalidad: ${modalidad}`,
    paraEquipo
      ? `Teléfono: ${reserva.clienteTelefono}\nCorreo: ${reserva.clienteCorreo ?? "sin correo"}\nSolicitud: ${reserva.id}`
      : `Si el correo fue enviado a la sección de Spam, márcalo como "No es spam".\n${bloqueConfirmacionTexto}`,
    "Gracias, Equipo Polleras de Mi Tierra",
  ]
    .filter((parte) => parte !== "")
    .join("\n\n");

  return { html, texto };
}

async function registrar(
  reservaId: string,
  tipo: TipoCorreo,
  destinatario: string,
  asuntoCorreo: string,
  estado: "ENVIADO" | "FALLIDO",
  error: string | null,
): Promise<void> {
  if (!hayConexionConfigurada()) return;

  try {
    await db.transaction(async (tx) => {
      await tx.orm.public.CorreoEnvio.create({
        id: randomUUID(),
        tipo,
        reservaId,
        destinatario,
        asunto: asuntoCorreo,
        estado,
        error,
      });
    });
  } catch {
    return;
  }
}

async function yaEnviado(reservaId: string, tipo: TipoCorreo): Promise<boolean> {
  if (!hayConexionConfigurada()) return false;

  try {
    const envio = await db.orm.public.CorreoEnvio.where({
      reservaId,
      tipo,
      estado: "ENVIADO",
    }).first();
    return envio !== null;
  } catch {
    return false;
  }
}

async function enviar(
  id: string,
  tipo: TipoCorreo,
  forzar: boolean,
): Promise<ResultadoEnvio> {
  const sinEnvio: ResultadoEnvio = { enviados: 0, fallidos: 0 };
  const configuracion = configuracionCorreo();

  if (configuracion === null) return sinEnvio;
  if (!forzar && (await yaEnviado(id, tipo))) return sinEnvio;

  const reserva = await obtenerReserva(id);
  if (reserva === null) return sinEnvio;

  const lista = destinatarios(reserva);
  if (lista.length === 0) return sinEnvio;

  const asuntoCorreo = asunto(tipo, reserva);
  const resultado: ResultadoEnvio = { enviados: 0, fallidos: 0 };

  for (const destinatario of lista) {
    const paraEquipo = destinatario === valorEnv("CORREO_EQUIPO").toLowerCase();
    const plantilla = contenido(tipo, reserva, paraEquipo);

    try {
      await entregarCorreo(configuracion, destinatario, asuntoCorreo, plantilla);

      resultado.enviados += 1;
      await registrar(reserva.id, tipo, destinatario, asuntoCorreo, "ENVIADO", null);
    } catch (error) {
      resultado.fallidos += 1;
      await registrar(reserva.id, tipo, destinatario, asuntoCorreo, "FALLIDO", mensajeError(error));
    }
  }

  if (resultado.enviados > 0) {
    await marcarCorreoEnviado(reserva.id);
  }

  return resultado;
}

export function enviarCorreoReserva(id: string, forzar = false): Promise<ResultadoEnvio> {
  return enviar(id, "RESERVA", forzar);
}

export function enviarCorreoCita(id: string, forzar = false): Promise<ResultadoEnvio> {
  return enviar(id, "CITA", forzar);
}

export function enviarCorreoDevolucion(id: string, forzar = false): Promise<ResultadoEnvio> {
  return enviar(id, "DEVOLUCION", forzar);
}

export async function enviarCorreoSegunEstado(id: string): Promise<ResultadoEnvio> {
  const reserva = await obtenerReserva(id);
  if (reserva === null) return { enviados: 0, fallidos: 0 };

  if (reserva.estado === "DEVUELTA") return enviarCorreoDevolucion(id, true);
  if (reserva.estado === "CONFIRMADA") return enviarCorreoCita(id, true);
  return enviarCorreoReserva(id, true);
}

export async function enviarAvisoConfirmacion(
  reservaId: string,
  origen: string,
): Promise<boolean> {
  const configuracion = configuracionCorreo();
  const destinatarios = [
    valorEnv("MAILJET_REMITENTE"),
    valorEnv("CORREO_EQUIPO"),
    remitenteMailjet(valorEnv("CORREO_REMITENTE")).Email,
  ]
    .map((correo) => correo.trim().toLowerCase())
    .filter((correo) => correo !== "");
  const reserva = await obtenerReserva(reservaId);
  const unicos = [...new Set(destinatarios)];
  if (configuracion === null || unicos.length === 0 || reserva === null) return false;

  const origenTexto = origen === "" ? "no disponible" : origen.slice(0, 300);
  const asuntoCorreo = `Reserva confirmada por correo · ${reserva.clienteNombre} · ${reserva.polleraNombre}`;
  const texto = [
    "Polleras de Mi Tierra",
    `La clienta ${reserva.clienteNombre} confirmó su reserva desde el botón del correo.`,
    `Reserva: ${reserva.id}`,
    `Pollera: ${reserva.polleraNombre}`,
    `Fecha: ${fechaBonita(reserva.fecha)}`,
    `Correo de la clienta: ${reserva.clienteCorreo ?? "sin correo"}`,
    `Origen del clic: ${origenTexto}`,
    "La fecha quedó apartada. Si el depósito aún no se ha registrado, el panel del equipo lo muestra como pendiente.",
  ].join("\n\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#4c1d24;line-height:1.6">
    <h1 style="color:#7f1d3a">Reserva confirmada por correo</h1>
    <p>La clienta ${escapar(reserva.clienteNombre)} confirmó su reserva desde el botón del correo.</p>
    <ul>
      <li>Reserva: ${escapar(reserva.id)}</li>
      <li>Pollera: ${escapar(reserva.polleraNombre)}</li>
      <li>Fecha: ${fechaBonita(reserva.fecha)}</li>
      <li>Correo de la clienta: ${escapar(reserva.clienteCorreo)}</li>
      <li>Origen del clic: ${escapar(origenTexto)}</li>
    </ul>
    <p>La fecha quedó apartada. Si el depósito aún no se ha registrado, el panel del equipo lo muestra como pendiente.</p>
  </div>`;
  const plantilla = { html, texto };

  let enviados = 0;
  for (const destinatario of unicos) {
    try {
      await entregarCorreo(configuracion, destinatario, asuntoCorreo, plantilla);
      enviados += 1;
    } catch {
      continue;
    }
  }

  return enviados > 0;
}
