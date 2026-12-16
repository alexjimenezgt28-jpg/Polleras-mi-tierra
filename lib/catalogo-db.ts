import { io } from "next/cache";
import { db } from "@/src/prisma/db";
import { polleras as pollerasEjemplo, type Pollera } from "@/lib/catalogo";
import { reservasEnMemoria } from "@/lib/memoria";
import { prendasVenta as prendasEjemplo, type PrendaVenta } from "@/lib/ventas";

type Origen = "real" | "ejemplo";

export type ResultadoCatalogo = {
  polleras: Pollera[];
  origen: Origen;
};

export type ResultadoVentas = {
  prendas: PrendaVenta[];
  origen: Origen;
};

// Trata los valores de ejemplo como "sin conexión": una instalación recién
// clonada no debe intentar conectarse a una base inexistente y la demo siempre
// arranca en modo ejemplo.
export function hayConexionConfigurada() {
  const url = process.env["DATABASE_URL"] ?? "";
  return url !== "" && !url.includes("user:password@localhost") && !url.includes("mydb");
}

export function fechaIso(valor: unknown): string {
  if (valor instanceof Date) {
    return valor.toISOString().slice(0, 10);
  }
  return String(valor).slice(0, 10);
}

export function horaIso(valor: unknown): string | null {
  if (valor === null || valor === undefined || valor === "") {
    return null;
  }
  return String(valor).slice(0, 5);
}

export function fechaHoraIso(valor: unknown): string | null {
  if (valor === null || valor === undefined || valor === "") {
    return null;
  }
  const fecha = valor instanceof Date ? valor : new Date(String(valor));
  return Number.isNaN(fecha.getTime()) ? null : fecha.toISOString();
}

// Une las fechas ocupadas del catálogo con las reservas confirmadas en memoria:
// una confirmación reciente debe verse ocupada aunque la base no esté disponible.
function conBloqueosEnMemoria(polleras: Pollera[]): Pollera[] {
  return polleras.map((pollera) => ({
    ...pollera,
    fechasOcupadas: [
      ...new Set([
        ...pollera.fechasOcupadas,
        ...reservasEnMemoria
          .filter(
            (reserva) =>
              reserva.polleraId === pollera.id && reserva.estado === "CONFIRMADA",
          )
          .map((reserva) => reserva.fecha),
      ]),
    ],
  }));
}

export async function obtenerPolleras(): Promise<ResultadoCatalogo> {
  if (!hayConexionConfigurada()) {
    return { polleras: conBloqueosEnMemoria(pollerasEjemplo), origen: "ejemplo" };
  }

  // Desactiva la caché de esta petición: la disponibilidad cambia al confirmar
  // reservas y no debe mostrarse una fecha ya ocupada desde una respuesta vieja.
  await io();

  try {
    const filas = await db.orm.public.Pollera
      .select(
        "id",
        "nombre",
        "talla",
        "color",
        "descripcion",
        "tecnica",
        "estilo",
        "precio",
        "precioCombo",
        "imagenUrl",
      )
      .include("bloqueos", (bloqueo) => bloqueo.select("fecha"))
      .where({ activa: true })
      .orderBy((pollera) => pollera.nombre.asc())
      .all();

    return {
      polleras: filas.map((fila) => ({
        id: fila.id,
        nombre: fila.nombre,
        talla: fila.talla,
        color: fila.color,
        descripcion: fila.descripcion,
        tecnica: fila.tecnica,
        estilo: fila.estilo,
        precioSola: Number(fila.precio),
        precioCombo: Number(fila.precioCombo),
        imagenUrl: fila.imagenUrl ?? null,
        fechasOcupadas: fila.bloqueos.map((bloqueo) => fechaIso(bloqueo.fecha)),
      })),
      origen: "real",
    };
  } catch {
    // Si la consulta falla (credenciales, red o tabla ausente), el catálogo cae
    // al modo ejemplo en lugar de mostrar una página rota durante la demo.
    return { polleras: conBloqueosEnMemoria(pollerasEjemplo), origen: "ejemplo" };
  }
}

/**
 * Carga las prendas de venta desde BD. Si no hay conexi?n o la tabla falla,
 * usa el cat?logo local para que la vitrina no quede vacA-a.
 */
export async function obtenerPrendasVenta(): Promise<ResultadoVentas> {
  if (!hayConexionConfigurada()) {
    return { prendas: prendasEjemplo, origen: "ejemplo" };
  }

  await io();

  try {
    const filas = await db.orm.public.PrendaVenta
      .select(
        "id",
        "nombre",
        "categoria",
        "talla",
        "color",
        "descripcion",
        "estilo",
        "precio",
        "imagenUrl",
        "vendida",
      )
      .where({ activa: true })
      .orderBy((prenda) => prenda.nombre.asc())
      .all();

    return {
      prendas: filas.map((fila) => ({
        id: fila.id,
        nombre: fila.nombre,
        categoria: fila.categoria,
        talla: fila.talla,
        color: fila.color,
        descripcion: fila.descripcion,
        estilo: fila.estilo,
        precio: Number(fila.precio),
        imagenUrl: fila.imagenUrl ?? null,
        estado: fila.vendida ? "VENDIDA" : "DISPONIBLE",
        vendida: fila.vendida,
      })),
      origen: "real",
    };
  } catch {
    // Fallback seguro: mantiene la vitrina operativa aunque falte la tabla/datos.
    return { prendas: prendasEjemplo, origen: "ejemplo" };
  }
}
