"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { accesoValido, codigoEquipo, marcaAcceso } from "@/lib/acceso";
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

  try {
    const reserva = await crearReserva({
      polleraId,
      clienteNombre,
      clienteTelefono,
      clienteCorreo,
      fecha,
      modalidad,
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
  const codigo = codigoEquipo();
  if (codigo === "") {
    redirect("/equipo?mensaje=configura");
  }
  if (texto(formData, "codigo") !== codigo) {
    redirect("/equipo?mensaje=incorrecto");
  }

  const almacen = await cookies();
  almacen.set("equipo_acceso", marcaAcceso(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env["NODE_ENV"] === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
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
    !correoValido(datos.clienteCorreo)
  ) {
    redirigirEquipo(formData, "datos");
  }

  const resultado = await crearReservaManual(datos);
  if (resultado.ok && resultado.reservaId !== undefined) {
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
    !fechaValida(datos.fecha, true)
  ) {
    redirigirEquipo(formData, "datos");
  }

  const resultado = await actualizarSolicitud(datos);
  revalidarTodo();
  redirigirEquipo(formData, resultado.mensaje);
}
