import { randomUUID } from "node:crypto";
import { db } from "@/src/prisma/db";
import { fechaHoraIso, fechaIso, hayConexionConfigurada } from "@/lib/catalogo-db";
import {
  notificacionesEnMemoria,
  type Notificacion,
} from "@/lib/memoria";

type Origen = "real" | "ejemplo";

export type DatosNotificacion = {
  reservaId: string;
  clienteNombre: string;
  clienteCorreo: string | null;
  polleraNombre: string;
  fechaReserva: string;
};

type FilaNotificacion = {
  id: string;
  tipo: string;
  mensaje: string;
  correo: string | null;
  clienteNombre: string;
  polleraNombre: string;
  fechaReserva: unknown;
  reservaId: string | null;
  origen: string;
  leida: boolean;
  creadaEn: unknown;
};

function aNotificacion(fila: FilaNotificacion): Notificacion {
  return {
    id: fila.id,
    tipo: "CONFIRMACION",
    mensaje: fila.mensaje,
    correo: fila.correo,
    clienteNombre: fila.clienteNombre,
    polleraNombre: fila.polleraNombre,
    fechaReserva: fechaIso(fila.fechaReserva),
    reservaId: fila.reservaId,
    origen: fila.origen,
    leida: fila.leida,
    creadaEn: fechaHoraIso(fila.creadaEn) ?? new Date().toISOString(),
  };
}

function notificacionEnMemoria(datos: DatosNotificacion): Notificacion {
  return {
    id: randomUUID(),
    tipo: "CONFIRMACION",
    mensaje: `${datos.clienteNombre} confirmó su reserva para ${datos.polleraNombre}.`,
    correo: datos.clienteCorreo,
    clienteNombre: datos.clienteNombre,
    polleraNombre: datos.polleraNombre,
    fechaReserva: datos.fechaReserva,
    reservaId: datos.reservaId,
    origen: "correo",
    leida: false,
    creadaEn: new Date().toISOString(),
  };
}

// Se guarda también en memoria cuando la base no está disponible para que el
// panel del equipo nunca se quede sin el aviso durante una caída temporal.
export async function crearNotificacionConfirmacion(
  datos: DatosNotificacion,
): Promise<boolean> {
  const notificacion = notificacionEnMemoria(datos);

  if (!hayConexionConfigurada()) {
    notificacionesEnMemoria.unshift(notificacion);
    return true;
  }

  try {
    await db.transaction(async (tx) => {
      await tx.orm.public.Notificacion.create({
        id: notificacion.id,
        tipo: notificacion.tipo,
        mensaje: notificacion.mensaje,
        correo: notificacion.correo,
        clienteNombre: notificacion.clienteNombre,
        polleraNombre: notificacion.polleraNombre,
        fechaReserva: datos.fechaReserva,
        reservaId: datos.reservaId,
        origen: notificacion.origen,
        leida: false,
      });
    });
    return true;
  } catch (error) {
    // El detalle técnico queda en el servidor; el aviso igual se muestra en memoria.
    console.error("No se pudo guardar la notificación en la base.", error);
    notificacionesEnMemoria.unshift(notificacion);
    return true;
  }
}

export async function listarNotificaciones(
  limite = 30,
): Promise<{ notificaciones: Notificacion[]; origen: Origen }> {
  const tope = Math.min(Math.max(Math.trunc(limite), 1), 100);

  if (!hayConexionConfigurada()) {
    return {
      notificaciones: notificacionesEnMemoria.slice(0, tope),
      origen: "ejemplo",
    };
  }

  try {
    const filas = await db.orm.public.Notificacion
      .select(
        "id",
        "tipo",
        "mensaje",
        "correo",
        "clienteNombre",
        "polleraNombre",
        "fechaReserva",
        "reservaId",
        "origen",
        "leida",
        "creadaEn",
      )
      .orderBy((notificacion) => notificacion.creadaEn.desc())
      .limit(tope)
      .all();

    return {
      notificaciones: filas.map(aNotificacion),
      origen: "real",
    };
  } catch {
    return {
      notificaciones: notificacionesEnMemoria.slice(0, tope),
      origen: "ejemplo",
    };
  }
}
