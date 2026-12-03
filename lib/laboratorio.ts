import { randomUUID } from "node:crypto";
import type { Pollera } from "@/lib/catalogo";
import type { Reserva } from "@/lib/memoria";
import { hoyPanama, sumarDias } from "@/lib/fechas";

export type Mantenimiento = {
  id: string;
  polleraId: string;
  polleraNombre: string;
  desde: string;
  hasta: string;
  motivo: string;
};

export type CitaPrueba = {
  id: string;
  polleraId: string;
  polleraNombre: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string;
  fecha: string;
  hora: string;
  notas: string;
  creadaEn: string;
};

const globalMemoria = globalThis as typeof globalThis & {
  __mantenimientos?: Mantenimiento[];
  __citasPrueba?: CitaPrueba[];
};

export const mantenimientos: Mantenimiento[] =
  globalMemoria.__mantenimientos ?? (globalMemoria.__mantenimientos = []);

export const citasPrueba: CitaPrueba[] =
  globalMemoria.__citasPrueba ?? (globalMemoria.__citasPrueba = []);

export function agregarMantenimiento(datos: {
  polleraId: string;
  polleraNombre: string;
  desde: string;
  hasta: string;
  motivo: string;
}): Mantenimiento {
  const mantenimiento: Mantenimiento = { id: randomUUID(), ...datos };
  mantenimientos.unshift(mantenimiento);
  return mantenimiento;
}

export function quitarMantenimiento(id: string): boolean {
  const indice = mantenimientos.findIndex((item) => item.id === id);
  if (indice === -1) {
    return false;
  }
  mantenimientos.splice(indice, 1);
  return true;
}

export function dentroDeRango(fecha: string, desde: string, hasta: string): boolean {
  return fecha >= desde && fecha <= hasta;
}

export function mantenimientoDe(
  polleraId: string,
  fecha: string,
  lista: Mantenimiento[] = mantenimientos,
): Mantenimiento | undefined {
  return lista.find(
    (item) => item.polleraId === polleraId && dentroDeRango(fecha, item.desde, item.hasta),
  );
}

export function estaOcupada(
  pollera: Pollera,
  fecha: string,
  reservas: Reserva[],
): boolean {
  if (pollera.fechasOcupadas.includes(fecha)) {
    return true;
  }
  return reservas.some(
    (reserva) =>
      reserva.polleraId === pollera.id &&
      reserva.fecha === fecha &&
      reserva.estado === "CONFIRMADA",
  );
}

export function disponiblesEn(
  fecha: string,
  polleras: Pollera[],
  reservas: Reserva[],
): Pollera[] {
  return polleras.filter((pollera) => {
    if (estaOcupada(pollera, fecha, reservas)) {
      return false;
    }
    return mantenimientoDe(pollera.id, fecha) === undefined;
  });
}

export function agregarCitaPrueba(datos: {
  polleraId: string;
  polleraNombre: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string;
  fecha: string;
  hora: string;
  notas: string;
}): CitaPrueba {
  const cita: CitaPrueba = {
    id: randomUUID(),
    ...datos,
    creadaEn: new Date().toISOString(),
  };
  citasPrueba.unshift(cita);
  return cita;
}

export type ClienteHistorial = {
  clave: string;
  nombre: string;
  telefono: string;
  correo: string | null;
  total: number;
  confirmadas: number;
  pendientes: number;
  devueltas: number;
  totalPagado: number;
  ultimaFecha: string;
  reservas: Reserva[];
};

function claveCliente(reserva: Reserva): string {
  const digitos = reserva.clienteTelefono.replace(/\D/g, "");
  return `${reserva.clienteNombre.trim().toLowerCase()}|${digitos}`;
}

export function agruparClientes(reservas: Reserva[]): ClienteHistorial[] {
  const mapa = new Map<string, ClienteHistorial>();

  for (const reserva of reservas) {
    const clave = claveCliente(reserva);
    const actual = mapa.get(clave);

    if (actual === undefined) {
      mapa.set(clave, {
        clave,
        nombre: reserva.clienteNombre,
        telefono: reserva.clienteTelefono,
        correo: reserva.clienteCorreo,
        total: 1,
        confirmadas: reserva.estado === "CONFIRMADA" ? 1 : 0,
        pendientes: reserva.estado === "PENDIENTE" ? 1 : 0,
        devueltas: reserva.estado === "DEVUELTA" ? 1 : 0,
        totalPagado: reserva.monto ?? 0,
        ultimaFecha: reserva.fecha,
        reservas: [reserva],
      });
      continue;
    }

    actual.total += 1;
    if (reserva.estado === "CONFIRMADA") actual.confirmadas += 1;
    if (reserva.estado === "PENDIENTE") actual.pendientes += 1;
    if (reserva.estado === "DEVUELTA") actual.devueltas += 1;
    actual.totalPagado += reserva.monto ?? 0;
    if (reserva.fecha > actual.ultimaFecha) actual.ultimaFecha = reserva.fecha;
    actual.reservas.push(reserva);
  }

  return [...mapa.values()]
    .map((cliente) => ({
      ...cliente,
      reservas: [...cliente.reservas].sort((a, b) => b.fecha.localeCompare(a.fecha)),
    }))
    .sort((a, b) => b.ultimaFecha.localeCompare(a.ultimaFecha));
}

export type TipoRecordatorio = "Prueba" | "Entrega" | "Devolución" | "Reserva";

export type Recordatorio = {
  reserva: Reserva;
  tipo: TipoRecordatorio;
  fecha: string;
  avisoEnviado: boolean;
};

export function recordatorios(reservas: Reserva[], dias = 7): Recordatorio[] {
  const hoy = hoyPanama();
  const limite = sumarDias(hoy, dias);
  const lista: Recordatorio[] = [];

  for (const reserva of reservas) {
    if (reserva.estado === "CANCELADA") {
      continue;
    }
    const eventos: Array<{ tipo: TipoRecordatorio; fecha: string | null }> = [
      { tipo: "Prueba", fecha: reserva.fechaPrueba },
      { tipo: "Entrega", fecha: reserva.fechaEntrega },
      { tipo: "Devolución", fecha: reserva.fechaDevolucion },
      { tipo: "Reserva", fecha: reserva.fecha },
    ];
    for (const evento of eventos) {
      if (evento.fecha === null || evento.fecha < hoy || evento.fecha > limite) {
        continue;
      }
      lista.push({
        reserva,
        tipo: evento.tipo,
        fecha: evento.fecha,
        avisoEnviado: reserva.avisoEnviadoEn !== null,
      });
    }
  }

  return lista.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export type Reporte = {
  total: number;
  pendientes: number;
  confirmadas: number;
  devueltas: number;
  cerradas: number;
  ingresoConfirmado: number;
  proximas7: number;
  porMes: Array<{ mes: string; total: number }>;
  topPolleras: Array<{ nombre: string; total: number }>;
  ocupacion: Array<{ fecha: string; ocupadas: number; total: number }>;
};

export function generarReporte(
  reservas: Reserva[],
  polleras: Pollera[],
  diasOcupacion = 14,
): Reporte {
  const hoy = hoyPanama();
  const limite = sumarDias(hoy, 7);
  const porMes = new Map<string, number>();
  const porPollera = new Map<string, number>();
  let ingresoConfirmado = 0;
  let proximas7 = 0;

  for (const reserva of reservas) {
    const mes = reserva.fecha.slice(0, 7);
    porMes.set(mes, (porMes.get(mes) ?? 0) + 1);

    if (reserva.estado !== "CANCELADA") {
      porPollera.set(reserva.polleraNombre, (porPollera.get(reserva.polleraNombre) ?? 0) + 1);
      if (reserva.fecha >= hoy && reserva.fecha <= limite) {
        proximas7 += 1;
      }
    }

    if (reserva.estado === "CONFIRMADA" || reserva.estado === "DEVUELTA") {
      ingresoConfirmado += reserva.monto ?? 0;
    }
  }

  const ocupacion = Array.from({ length: diasOcupacion }, (_, indice) => {
    const fecha = sumarDias(hoy, indice);
    const libres = disponiblesEn(fecha, polleras, reservas).length;
    return {
      fecha,
      ocupadas: polleras.length - libres,
      total: polleras.length,
    };
  });

  return {
    total: reservas.length,
    pendientes: reservas.filter((item) => item.estado === "PENDIENTE").length,
    confirmadas: reservas.filter((item) => item.estado === "CONFIRMADA").length,
    devueltas: reservas.filter((item) => item.estado === "DEVUELTA").length,
    cerradas: reservas.filter((item) => item.estado === "CANCELADA").length,
    ingresoConfirmado,
    proximas7,
    porMes: [...porMes.entries()]
      .map(([mes, total]) => ({ mes, total }))
      .sort((a, b) => a.mes.localeCompare(b.mes)),
    topPolleras: [...porPollera.entries()]
      .map(([nombre, total]) => ({ nombre, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5),
    ocupacion,
  };
}
