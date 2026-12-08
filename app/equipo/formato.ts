import type { Reserva } from "@/lib/reservas";

export const formatoPrecio = new Intl.NumberFormat("es-PA", {
  style: "currency",
  currency: "PAB",
});

export function fechaBonita(fecha: string): string {
  return new Date(`${fecha}T00:00:00Z`).toLocaleDateString("es-PA", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function mesBonito(mes: string): string {
  return new Date(`${mes}-01T00:00:00Z`).toLocaleDateString("es-PA", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });
}

export function etiquetaEstado(estado: Reserva["estado"]): string {
  if (estado === "CONFIRMADA") return "Confirmada";
  if (estado === "CANCELADA") return "Cerrada";
  if (estado === "DEVUELTA") return "Devuelta";
  return "Pendiente de depósito";
}
