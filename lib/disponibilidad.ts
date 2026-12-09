import type { Pollera } from "@/lib/catalogo";
import { hoyPanama } from "@/lib/fechas";

export type EstadoReserva = "sin-fecha" | "muy-pronto" | "ocupada" | "libre";

type ConFechasOcupadas = Pick<Pollera, "fechasOcupadas">;

/**
 * Centraliza la comparación con la fecha de Panamá para que las tarjetas y las
 * fichas muestren "En uso" con la misma regla, sin depender del reloj del navegador.
 */
export function estaEnUso(pollera: ConFechasOcupadas, hoy = hoyPanama()): boolean {
  return pollera.fechasOcupadas.includes(hoy);
}

export function estaOcupadaEnFecha(
  pollera: ConFechasOcupadas,
  fecha: string,
): boolean {
  return fecha !== "" && pollera.fechasOcupadas.includes(fecha);
}

/**
 * Resume el estado de una fecha en un solo valor para evitar repetir la misma
 * cascada de condiciones en cada tarjeta del catálogo.
 */
export function estadoReserva(
  pollera: ConFechasOcupadas,
  fecha: string,
  fechaMinima: string,
): EstadoReserva {
  if (fecha === "") {
    return "sin-fecha";
  }

  if (fecha < fechaMinima) {
    return "muy-pronto";
  }

  return estaOcupadaEnFecha(pollera, fecha) ? "ocupada" : "libre";
}

export function puedeReservar(
  pollera: ConFechasOcupadas,
  fecha: string,
  fechaMinima: string,
): boolean {
  return estadoReserva(pollera, fecha, fechaMinima) === "libre";
}
