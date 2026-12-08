"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  accesoValido,
  codigoCorrecto,
  codigoEquipo,
  crearSesion,
  DURACION_SESION_MS,
} from "@/lib/acceso";
import { limpiarIntentos, registrarFallo, segundosBloqueado } from "@/lib/limite-intentos";
import {
  enviarCorreoCita,
  enviarCorreoDevolucion,
  enviarCorreoReserva,
  enviarCorreoSegunEstado,
} from "@/lib/correos";
import {
  actualizarAgenda,
  actualizarSolicitud,
  cancelarReserva,
  crearReserva,
  crearReservaManual,
  confirmarDeposito,
  marcarAvisoEnviado,
  marcarDevuelta,
  type MetodoPago,
  type Modalidad,
  type Resultado,
} from "@/lib/reservas";
import { fechaMinimaReserva } from "@/lib/fechas";
import { documentosAceptados, registrarConsentimiento } from "@/lib/consentimiento";

function texto(formData: FormData, nombre: string): string {
  const valor = formData.get(nombre);
  return typeof valor === "string" ? valor.trim() : "";
}

function fechaValida(fecha: string, permitirPasada = false): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false;
  }
  const valor = new Date(`${fecha}T00:00:00Z`);
  return (
    !Number.isNaN(valor.getTime()) &&
    valor.toISOString().slice(0, 10) === fecha &&
    (permitirPasada || fecha >= fechaMinimaReserva())
  );
}

function telefonoValido(telefono: string): boolean {
  const digitos = telefono.replace(/\D/g, "");
  return digitos.length === 8 || (digitos.length === 11 && digitos.startsWith("507"));
}

function correoValido(correo: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

// Límites de longitud: evitan entradas desmedidas y abuso de almacenamiento.
function longitudValida(valor: string, maximo: number): boolean {
  return valor.length <= maximo;
}

// El equipo registra datos en nombre de la clienta: la casilla confirma que ella
// aceptó los documentos. El servidor vuelve a validarlo por si se altera el HTML.
function consentimientoEquipo(formData: FormData): boolean {
  return (
    formData.get("aceptaTerminos") === "on" && formData.get("aceptaPrivacidad") === "on"
  );
}

function redirigirEquipo(formData: FormData, mensaje: string): never {
  const filtros = [
    texto(formData, "tab") === "" ? "" : `tab=${encodeURIComponent(texto(formData, "tab"))}`,
    texto(formData, "q") === "" ? "" : `q=${encodeURIComponent(texto(formData, "q"))}`,
    texto(formData, "estado") === "TODOS"
      ? ""
      : `estado=${encodeURIComponent(texto(formData, "estado"))}`,
  ].filter((parte) => parte !== "");

  const params = filtros.length === 0 ? "" : `${filtros.join("&")}&`;
  redirect(`/equipo?${params}mensaje=${encodeURIComponent(mensaje)}`);
}

export async function solicitarReserva(
  _estadoAnterior: Resultado,
  formData: FormData,
): Promise<Resultado> {
  const polleraId = texto(formData, "polleraId");
  const clienteNombre = texto(formData, "clienteNombre");
  const clienteTelefono = texto(formData, "clienteTelefono");
  const clienteCorreo = texto(formData, "clienteCorreo");
  const fecha = texto(formData, "fecha");
  const modalidad: Modalidad =
    texto(formData, "modalidad") === "POLLERA_CON_PRENDAS"
      ? "POLLERA_CON_PRENDAS"
      : "POLLERA_SOLA";
  // Resumen del Look Builder (accesorios elegidos). Es opcional: las solicitudes
  // normales lo envían vacío. Se limita para evitar notas desmedidas.
  const accesorios = texto(formData, "accesorios");

  if (polleraId === "" || clienteNombre === "" || clienteTelefono === "") {
    return { ok: false, mensaje: "Faltan datos. Escribe tu nombre y tu teléfono." };
  }
  if (!fechaValida(fecha)) {
    return {
      ok: false,
      mensaje: "Escoge una fecha con al menos 3 días de anticipación.",
    };
  }
  if (!telefonoValido(clienteTelefono)) {
    return { ok: false, mensaje: "Escribe un teléfono de 8 dígitos (o con el 507)." };
  }
  if (!correoValido(clienteCorreo)) {
    return { ok: false, mensaje: "Escribe un correo válido para enviarte la confirmación." };
  }
  if (
    !longitudValida(clienteNombre, 80) ||
    !longitudValida(clienteTelefono, 25) ||
    !longitudValida(clienteCorreo, 160) ||
    !longitudValida(accesorios, 400)
  ) {
    return { ok: false, mensaje: "Revisa los datos: hay un campo con demasiados caracteres." };
  }
  // Doble consentimiento obligatorio: Términos y Privacidad por separado.
  const aceptaTerminos = formData.get("aceptaTerminos") === "on";
  const aceptaPrivacidad = formData.get("aceptaPrivacidad") === "on";
  if (!aceptaTerminos || !aceptaPrivacidad) {
    return {
      ok: false,
      mensaje:
        "Debes aceptar los Términos y Condiciones y la Política de Privacidad para enviar tu solicitud.",
    };
  }

  try {
    const reserva = await crearReserva({
      polleraId,
      clienteNombre,
      clienteTelefono,
      clienteCorreo,
      fecha,
      modalidad,
      notas: accesorios === "" ? null : `Look: ${accesorios}`,
    });
    // Evidencia trazable de lo aceptado (fecha, IP, navegador, versión y hash).
    await registrarConsentimiento({
      origen: "reserva_publica",
      correo: clienteCorreo,
      reservaId: reserva.id,
      documentos: documentosAceptados(["terminos", "privacidad"]),
    });
    const envio = await enviarCorreoReserva(reserva.id);
    revalidatePath("/equipo");
    return {
      ok: true,
      mensaje:
        envio.enviados > 0
          ? `Solicitud registrada. ${envio.enviados === 1 ? "Enviamos el detalle a 1 destinatario" : `Enviamos el detalle a ${envio.enviados} destinatarios`}; la pollera sigue libre hasta que se confirme el depósito.`
          : "Solicitud registrada, pero no pudimos enviar el correo. Revisa la configuración o usa el botón de reenvío.",
    };
  } catch {
    return { ok: false, mensaje: "No se pudo registrar la solicitud. Intenta de nuevo." };
  }
}

export async function entrarEquipo(formData: FormData) {
  // Limita la fuerza bruta por IP: 5 fallos bloquean 15 minutos.
  const cabeceras = await headers();
  const reenviada = cabeceras.get("x-forwarded-for") ?? "";
  const ip = reenviada.split(",")[0]?.trim() || cabeceras.get("x-real-ip") || "desconocida";
  const clave = `login:${ip}`;
  const espera = segundosBloqueado(clave);
  if (espera > 0) {
    const minutos = Math.ceil(espera / 60);
    redirect(
      `/equipo?mensaje=${encodeURIComponent(`Demasiados intentos. Espera ${minutos} minuto(s) e intenta de nuevo.`)}`,
    );
  }

  const codigo = codigoEquipo();
  if (codigo === "") {
    redirect("/equipo?mensaje=configura");
  }
  if (!codigoCorrecto(texto(formData, "codigo"))) {
    registrarFallo(clave);
    redirect("/equipo?mensaje=incorrecto");
  }
  limpiarIntentos(clave);

  const almacen = await cookies();
  almacen.set("equipo_acceso", crearSesion(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env["NODE_ENV"] === "production",
    path: "/",
    maxAge: DURACION_SESION_MS / 1000,
  });
  redirect("/equipo");
}

export async function salirEquipo() {
  const almacen = await cookies();
  almacen.delete("equipo_acceso");
  redirect("/equipo");
}

export async function confirmarDepositoForm(formData: FormData) {
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    throw new Error("Acceso no permitido.");
  }

  const id = texto(formData, "id");
  const metodo: MetodoPago =
    texto(formData, "metodo") === "TRANSFERENCIA" ? "TRANSFERENCIA" : "YAPPY";
  const monto = Number(texto(formData, "monto"));

  if (id === "" || !Number.isFinite(monto) || monto <= 0) {
    redirigirEquipo(formData, "datos");
  }

  const resultado = await confirmarDeposito(id, metodo, monto);
  revalidatePath("/equipo");
  revalidatePath("/");
  redirigirEquipo(formData, resultado.mensaje);
}

export async function guardarAgendaForm(formData: FormData) {
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    throw new Error("Acceso no permitido.");
  }

  const datos = {
    id: texto(formData, "id"),
    fechaPrueba: texto(formData, "fechaPrueba"),
    horaPrueba: texto(formData, "horaPrueba"),
    fechaEntrega: texto(formData, "fechaEntrega"),
    fechaDevolucion: texto(formData, "fechaDevolucion"),
    notas: texto(formData, "notas"),
  };

  if (datos.id === "") {
    redirect("/calendario?mensaje=datos");
  }
  if (!longitudValida(datos.notas, 1000)) {
    redirect(
      `/calendario?id=${encodeURIComponent(datos.id)}&mensaje=${encodeURIComponent("Las notas son demasiado largas (máximo 1000 caracteres).")}`,
    );
  }

  const resultado = await actualizarAgenda(datos);
  if (resultado.ok) {
    await enviarCorreoCita(datos.id);
  }
  revalidatePath("/calendario");
  revalidatePath("/hoy");
  revalidatePath("/equipo");
  redirect(
    `/calendario?id=${encodeURIComponent(datos.id)}&mensaje=${encodeURIComponent(resultado.mensaje)}`,
  );
}

export async function registrarAvisoForm(formData: FormData) {
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    throw new Error("Acceso no permitido.");
  }

  const id = texto(formData, "id");
  if (id === "") {
    redirigirEquipo(formData, "datos");
  }

  const resultado = await marcarAvisoEnviado(id);
  revalidatePath("/equipo");
  revalidatePath("/hoy");
  revalidatePath("/calendario");
  redirigirEquipo(formData, resultado.mensaje);
}

function revalidarTodo() {
  revalidatePath("/");
  revalidatePath("/equipo");
  revalidatePath("/hoy");
  revalidatePath("/calendario");
}

async function idsAutorizados(formData: FormData): Promise<string> {
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    throw new Error("Acceso no permitido.");
  }
  const id = texto(formData, "id");
  if (id === "") {
    redirigirEquipo(formData, "datos");
  }
  return id;
}

export async function cancelarReservaForm(formData: FormData) {
  const id = await idsAutorizados(formData);
  const resultado = await cancelarReserva(id);
  revalidarTodo();
  redirigirEquipo(formData, resultado.mensaje);
}

export async function marcarDevueltaForm(formData: FormData) {
  const id = await idsAutorizados(formData);
  const resultado = await marcarDevuelta(id);
  if (resultado.ok) {
    await enviarCorreoDevolucion(id);
  }
  revalidarTodo();
  redirigirEquipo(formData, resultado.mensaje);
}

export async function reenviarCorreoForm(formData: FormData) {
  const id = await idsAutorizados(formData);
  const envio = await enviarCorreoSegunEstado(id);
  const mensaje =
    envio.enviados === 0 && envio.fallidos === 0
      ? "No se envió correo. Revisa la configuración y el correo de la clienta."
      : `Correo enviado a ${envio.enviados} destinatario(s).${
          envio.fallidos === 0
            ? ""
            : ` No se pudo enviar a ${envio.fallidos} destinatario(s).`
        }`;
  revalidarTodo();
  redirigirEquipo(formData, mensaje);
}

export async function nuevaReservaForm(formData: FormData) {
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    throw new Error("Acceso no permitido.");
  }

  const modalidad: Modalidad =
    texto(formData, "modalidad") === "POLLERA_CON_PRENDAS"
      ? "POLLERA_CON_PRENDAS"
      : "POLLERA_SOLA";
  const metodo: MetodoPago =
    texto(formData, "metodo") === "TRANSFERENCIA" ? "TRANSFERENCIA" : "YAPPY";

  const datos = {
    polleraId: texto(formData, "polleraId"),
    clienteNombre: texto(formData, "clienteNombre"),
    clienteTelefono: texto(formData, "clienteTelefono"),
    clienteCorreo: texto(formData, "clienteCorreo"),
    fecha: texto(formData, "fecha"),
    modalidad,
    confirmada: formData.get("confirmada") === "on",
    metodo,
    monto: Number(texto(formData, "monto")),
  };

  if (
    datos.polleraId === "" ||
    datos.clienteNombre === "" ||
    datos.clienteTelefono === "" ||
    !fechaValida(datos.fecha) ||
    !telefonoValido(datos.clienteTelefono) ||
    !correoValido(datos.clienteCorreo) ||
    !longitudValida(datos.clienteNombre, 80) ||
    !longitudValida(datos.clienteTelefono, 25) ||
    !longitudValida(datos.clienteCorreo, 160)
  ) {
    redirigirEquipo(formData, "datos");
  }
  if (!consentimientoEquipo(formData)) {
    redirigirEquipo(
      formData,
      "Confirma que la clienta aceptó los Términos y la Política de Privacidad.",
    );
  }

  const resultado = await crearReservaManual(datos);
  if (resultado.ok && resultado.reservaId !== undefined) {
    // Deja evidencia de que el equipo registró la aceptación de la clienta.
    await registrarConsentimiento({
      origen: "reserva_interna",
      correo: datos.clienteCorreo,
      reservaId: resultado.reservaId,
      documentos: documentosAceptados(["terminos", "privacidad"]),
    });
    await enviarCorreoReserva(resultado.reservaId);
    if (datos.confirmada) {
      await enviarCorreoCita(resultado.reservaId);
    }
  }
  revalidarTodo();
  redirigirEquipo(formData, resultado.mensaje);
}

export async function editarSolicitudForm(formData: FormData) {
  const id = await idsAutorizados(formData);
  const modalidad: Modalidad =
    texto(formData, "modalidad") === "POLLERA_CON_PRENDAS"
      ? "POLLERA_CON_PRENDAS"
      : "POLLERA_SOLA";
  const datos = {
    id,
    polleraId: texto(formData, "polleraId"),
    clienteNombre: texto(formData, "clienteNombre"),
    clienteTelefono: texto(formData, "clienteTelefono"),
    clienteCorreo: texto(formData, "clienteCorreo"),
    fecha: texto(formData, "fecha"),
    modalidad,
  };

  if (
    datos.polleraId === "" ||
    datos.clienteNombre === "" ||
    !telefonoValido(datos.clienteTelefono) ||
    !correoValido(datos.clienteCorreo) ||
    !fechaValida(datos.fecha, true) ||
    !longitudValida(datos.clienteNombre, 80) ||
    !longitudValida(datos.clienteTelefono, 25) ||
    !longitudValida(datos.clienteCorreo, 160)
  ) {
    redirigirEquipo(formData, "datos");
  }
  if (!consentimientoEquipo(formData)) {
    redirigirEquipo(
      formData,
      "Confirma que la clienta mantiene su aceptación de los Términos y la Privacidad.",
    );
  }

  const resultado = await actualizarSolicitud(datos);
  if (resultado.ok) {
    await registrarConsentimiento({
      origen: "edicion_interna",
      correo: datos.clienteCorreo,
      reservaId: datos.id,
      documentos: documentosAceptados(["terminos", "privacidad"]),
    });
  }
  revalidarTodo();
  redirigirEquipo(formData, resultado.mensaje);
}
