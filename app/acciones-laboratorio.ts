"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { accesoValido } from "@/lib/acceso";
import { obtenerPolleras } from "@/lib/catalogo-db";
import { documentosAceptados, registrarConsentimiento } from "@/lib/consentimiento";
import { hoyPanama } from "@/lib/fechas";
import {
  agregarCitaPrueba,
  agregarMantenimiento,
  quitarMantenimiento,
} from "@/lib/laboratorio";
import { marcarAvisoEnviado } from "@/lib/reservas";

function texto(formData: FormData, nombre: string): string {
  const valor = formData.get(nombre);
  return typeof valor === "string" ? valor.trim() : "";
}

function esFecha(fecha: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false;
  }
  const valor = new Date(`${fecha}T00:00:00Z`);
  return !Number.isNaN(valor.getTime()) && valor.toISOString().slice(0, 10) === fecha;
}

function telefonoValido(telefono: string): boolean {
  const digitos = telefono.replace(/\D/g, "");
  return digitos.length === 8 || (digitos.length === 11 && digitos.startsWith("507"));
}

function correoValido(correo: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

// Límites de longitud para no almacenar entradas desmedidas.
function longitudValida(valor: string, maximo: number): boolean {
  return valor.length <= maximo;
}

// El equipo deja constancia de que la clienta aceptó Términos y Privacidad.
function consentimientoEquipo(formData: FormData): boolean {
  return (
    formData.get("aceptaTerminos") === "on" && formData.get("aceptaPrivacidad") === "on"
  );
}

function volver(mensaje: string): never {
  revalidatePath("/laboratorio");
  redirect(`/laboratorio?mensaje=${encodeURIComponent(mensaje)}`);
}

// Toda acción del laboratorio exige sesión de equipo: son operaciones internas
// que pueden tocar datos reales, así que no deben quedar invocables por el público.
async function exigirAcceso(): Promise<void> {
  const almacen = await cookies();
  if (!accesoValido(almacen.get("equipo_acceso")?.value)) {
    redirect("/equipo");
  }
}

export async function agendarMantenimientoForm(formData: FormData) {
  await exigirAcceso();
  const polleraId = texto(formData, "polleraId");
  const desde = texto(formData, "desde");
  const hasta = texto(formData, "hasta");
  const motivo = texto(formData, "motivo");

  if (polleraId === "" || !esFecha(desde) || !esFecha(hasta) || desde > hasta) {
    volver("Revisa la pollera y el rango de fechas (desde no puede ser mayor que hasta).");
  }
  if (!longitudValida(motivo, 200)) {
    volver("El motivo es demasiado largo (máximo 200 caracteres).");
  }

  const { polleras } = await obtenerPolleras();
  const pollera = polleras.find((item) => item.id === polleraId);
  if (!pollera) {
    volver("No encontramos esa pollera.");
  }

  agregarMantenimiento({
    polleraId: pollera.id,
    polleraNombre: pollera.nombre,
    desde,
    hasta,
    motivo: motivo === "" ? "Limpieza y revisión" : motivo,
  });

  volver(`Mantenimiento agendado para ${pollera.nombre}.`);
}

export async function quitarMantenimientoForm(formData: FormData) {
  await exigirAcceso();
  const id = texto(formData, "id");
  if (id === "" || !quitarMantenimiento(id)) {
    volver("No encontramos ese mantenimiento.");
  }
  volver("Mantenimiento eliminado.");
}

export async function solicitarCitaPruebaForm(formData: FormData) {
  await exigirAcceso();
  const polleraId = texto(formData, "polleraId");
  const clienteNombre = texto(formData, "clienteNombre");
  const clienteTelefono = texto(formData, "clienteTelefono");
  const clienteCorreo = texto(formData, "clienteCorreo");
  const fecha = texto(formData, "fecha");
  const hora = texto(formData, "hora");
  const notas = texto(formData, "notas");

  if (
    polleraId === "" ||
    clienteNombre === "" ||
    !telefonoValido(clienteTelefono) ||
    !correoValido(clienteCorreo) ||
    !esFecha(fecha) ||
    fecha < hoyPanama() ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)
  ) {
    volver("Revisa los datos de la cita: nombre, teléfono, correo, fecha y hora.");
  }
  if (
    !longitudValida(clienteNombre, 80) ||
    !longitudValida(clienteTelefono, 25) ||
    !longitudValida(clienteCorreo, 160) ||
    !longitudValida(notas, 1000)
  ) {
    volver("Hay un campo con demasiados caracteres.");
  }
  if (!consentimientoEquipo(formData)) {
    volver("Confirma que la clienta aceptó los Términos y la Política de Privacidad.");
  }

  const { polleras } = await obtenerPolleras();
  const pollera = polleras.find((item) => item.id === polleraId);
  if (!pollera) {
    volver("No encontramos esa pollera.");
  }

  agregarCitaPrueba({
    polleraId: pollera.id,
    polleraNombre: pollera.nombre,
    clienteNombre,
    clienteTelefono,
    clienteCorreo,
    fecha,
    hora,
    notas,
  });

  // Constancia de consentimiento para la cita de prueba (sin reserva asociada).
  await registrarConsentimiento({
    origen: "cita_prueba",
    correo: clienteCorreo,
    reservaId: null,
    documentos: documentosAceptados(["terminos", "privacidad"]),
  });

  volver(`Cita de prueba anotada para ${clienteNombre} el ${fecha} a las ${hora}.`);
}

export async function marcarRecordatorioForm(formData: FormData) {
  await exigirAcceso();
  const id = texto(formData, "id");
  if (id === "") {
    volver("No encontramos esa reserva.");
  }

  const resultado = await marcarAvisoEnviado(id);
  volver(resultado.mensaje);
}
