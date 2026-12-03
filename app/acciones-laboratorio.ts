"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { obtenerPolleras } from "@/lib/catalogo-db";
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

function volver(mensaje: string): never {
  revalidatePath("/laboratorio");
  redirect(`/laboratorio?mensaje=${encodeURIComponent(mensaje)}`);
}

export async function agendarMantenimientoForm(formData: FormData) {
  const polleraId = texto(formData, "polleraId");
  const desde = texto(formData, "desde");
  const hasta = texto(formData, "hasta");
  const motivo = texto(formData, "motivo");

  if (polleraId === "" || !esFecha(desde) || !esFecha(hasta) || desde > hasta) {
    volver("Revisa la pollera y el rango de fechas (desde no puede ser mayor que hasta).");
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
  const id = texto(formData, "id");
  if (id === "" || !quitarMantenimiento(id)) {
    volver("No encontramos ese mantenimiento.");
  }
  volver("Mantenimiento eliminado.");
}

export async function solicitarCitaPruebaForm(formData: FormData) {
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
    !/^\d{2}:\d{2}$/.test(hora)
  ) {
    volver("Revisa los datos de la cita: nombre, teléfono, correo, fecha y hora.");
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

  volver(`Cita de prueba anotada para ${clienteNombre} el ${fecha} a las ${hora}.`);
}

export async function marcarRecordatorioForm(formData: FormData) {
  const id = texto(formData, "id");
  if (id === "") {
    volver("No encontramos esa reserva.");
  }

  const resultado = await marcarAvisoEnviado(id);
  volver(resultado.mensaje);
}
