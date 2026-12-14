import { randomUUID } from "node:crypto";
import { io } from "next/cache";
import { db } from "@/src/prisma/db";
import {
  fechaHoraIso,
  fechaIso,
  hayConexionConfigurada,
  horaIso,
  obtenerPolleras,
} from "@/lib/catalogo-db";
import { fechaMinimaReserva, hoyPanama } from "@/lib/fechas";
import { crearNotificacionConfirmacion } from "@/lib/notificaciones";

export { hoyPanama };
import {
  reservasEnMemoria,
  type EstadoReserva,
  type MetodoPago,
  type Modalidad,
  type Reserva,
} from "@/lib/memoria";

export type { EstadoReserva, MetodoPago, Modalidad, Reserva } from "@/lib/memoria";
export type Origen = "real" | "ejemplo";

export type DatosReserva = {
  polleraId: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo?: string | null;
  fecha: string;
  modalidad: Modalidad;
  // Resumen del Look Builder u otra nota inicial. Se guarda para que el equipo
  // sepa exactamente qué accesorios eligió la clienta.
  notas?: string | null;
};

export type Resultado = {
  ok: boolean;
  mensaje: string;
};

export type ResultadoConReserva = Resultado & {
  reservaId?: string;
};

export type DatosAgenda = {
  id: string;
  fechaPrueba: string;
  horaPrueba: string;
  fechaEntrega: string;
  fechaDevolucion: string;
  notas: string;
};

export type DatosReservaManual = DatosReserva & {
  confirmada: boolean;
  metodo: MetodoPago;
  monto: number;
};

export type DatosEdicionReserva = {
  id: string;
  polleraId: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string;
  fecha: string;
  modalidad: Modalidad;
};

const mensajeConfirmada = "Depósito confirmado. La pollera quedó apartada para esa fecha.";

type FilaReserva = {
  id: string;
  polleraId: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteCorreo: string | null;
  fechaReserva: unknown;
  modalidad: Modalidad;
  estado: EstadoReserva;
  metodoPago: MetodoPago | null;
  depositoMonto: unknown;
  depositoConfirmado: unknown;
  confirmacionCorreoEn: unknown;
  avisoEnviadoEn: unknown;
  correoEnviadoEn: unknown;
  fechaPrueba: unknown;
  horaPrueba: unknown;
  fechaEntrega: unknown;
  fechaDevolucion: unknown;
  notas: string | null;
  pollera?: { nombre: string } | null;
};

function aReserva(fila: FilaReserva): Reserva {
  return {
    id: fila.id,
    polleraId: fila.polleraId,
    polleraNombre: fila.pollera?.nombre ?? "Pollera",
    clienteNombre: fila.clienteNombre,
    clienteTelefono: fila.clienteTelefono,
    clienteCorreo: fila.clienteCorreo,
    fecha: fechaIso(fila.fechaReserva),
    modalidad: fila.modalidad,
    estado: fila.estado,
    metodoPago: fila.metodoPago,
    monto:
      fila.depositoMonto === null || fila.depositoMonto === undefined
        ? null
        : Number(fila.depositoMonto),
    confirmadaEn: fechaHoraIso(fila.depositoConfirmado),
    confirmacionCorreoEn: fechaHoraIso(fila.confirmacionCorreoEn),
    fechaPrueba: fila.fechaPrueba === null ? null : fechaIso(fila.fechaPrueba),
    horaPrueba: horaIso(fila.horaPrueba),
    fechaEntrega: fila.fechaEntrega === null ? null : fechaIso(fila.fechaEntrega),
    fechaDevolucion: fila.fechaDevolucion === null ? null : fechaIso(fila.fechaDevolucion),
    notas: fila.notas ?? null,
    avisoEnviadoEn: fechaHoraIso(fila.avisoEnviadoEn),
    correoEnviadoEn: fechaHoraIso(fila.correoEnviadoEn),
  };
}

export async function crearReserva(datos: DatosReserva): Promise<Reserva> {
  const { polleras, origen } = await obtenerPolleras();
  const pollera = polleras.find((item) => item.id === datos.polleraId);
  if (!pollera) {
    throw new Error("No encontramos esa pollera.");
  }
  if (datos.fecha < fechaMinimaReserva()) {
    throw new Error("Las reservas necesitan al menos 3 días de anticipación.");
  }

  const reserva: Reserva = {
    id: randomUUID(),
    polleraId: pollera.id,
    polleraNombre: pollera.nombre,
    clienteNombre: datos.clienteNombre,
    clienteTelefono: datos.clienteTelefono,
    clienteCorreo: datos.clienteCorreo ?? null,
    fecha: datos.fecha,
    modalidad: datos.modalidad,
    estado: "PENDIENTE",
    metodoPago: null,
    monto: null,
    confirmadaEn: null,
    confirmacionCorreoEn: null,
    fechaPrueba: null,
    horaPrueba: null,
    fechaEntrega: null,
    fechaDevolucion: null,
    notas: datos.notas?.trim() ? datos.notas.trim() : null,
    avisoEnviadoEn: null,
    correoEnviadoEn: null,
  };

  if (origen === "ejemplo" || !hayConexionConfigurada()) {
    reservasEnMemoria.unshift(reserva);
    return reserva;
  }

  return await db.transaction(async (tx) => {
    let usuario = await tx.orm.public.Usuario.where({ rol: "DUENA", activo: true }).first();
    if (!usuario) {
      usuario = await tx.orm.public.Usuario.where({ activo: true }).first();
    }
    if (!usuario) {
      throw new Error("Todavía no hay una persona de equipo registrada.");
    }

    await tx.orm.public.Reserva.create({
      id: reserva.id,
      clienteNombre: reserva.clienteNombre,
      clienteTelefono: reserva.clienteTelefono,
      clienteCorreo: reserva.clienteCorreo,
      fechaReserva: reserva.fecha,
      estado: "PENDIENTE",
      modalidad: reserva.modalidad,
      polleraId: reserva.polleraId,
      usuarioId: usuario.id,
      notas: reserva.notas,
    });

    return reserva;
  });
}

export async function listarReservas(): Promise<{ reservas: Reserva[]; origen: Origen }> {
  if (!hayConexionConfigurada()) {
    return { reservas: reservasEnMemoria, origen: "ejemplo" };
  }

  await io();

  try {
    const filas = await db.orm.public.Reserva
      .select(
        "id",
        "clienteNombre",
        "clienteTelefono",
        "clienteCorreo",
        "fechaReserva",
        "estado",
        "modalidad",
        "metodoPago",
        "depositoMonto",
        "depositoConfirmado",
        "confirmacionCorreoEn",
        "avisoEnviadoEn",
        "correoEnviadoEn",
        "fechaPrueba",
        "horaPrueba",
        "fechaEntrega",
        "fechaDevolucion",
        "notas",
        "polleraId",
      )
      .include("pollera", (pollera) => pollera.select("nombre"))
      .orderBy((reserva) => reserva.creadoEn.desc())
      .all();

    return {
      reservas: filas.map(aReserva),
      origen: "real",
    };
  } catch {
    return { reservas: reservasEnMemoria, origen: "ejemplo" };
  }
}

export async function obtenerReserva(id: string): Promise<Reserva | null> {
  if (!hayConexionConfigurada()) {
    return reservasEnMemoria.find((reserva) => reserva.id === id) ?? null;
  }

  await io();

  try {
    const fila = await db.orm.public.Reserva
      .select(
        "id",
        "clienteNombre",
        "clienteTelefono",
        "clienteCorreo",
        "fechaReserva",
        "estado",
        "modalidad",
        "metodoPago",
        "depositoMonto",
        "depositoConfirmado",
        "confirmacionCorreoEn",
        "avisoEnviadoEn",
        "correoEnviadoEn",
        "fechaPrueba",
        "horaPrueba",
        "fechaEntrega",
        "fechaDevolucion",
        "notas",
        "polleraId",
      )
      .include("pollera", (pollera) => pollera.select("nombre"))
      .where({ id })
      .first();

    return fila ? aReserva(fila) : null;
  } catch {
    return reservasEnMemoria.find((reserva) => reserva.id === id) ?? null;
  }
}

// Tope de cobro: el depósito nunca puede superar el precio vigente del catálogo.
// Devuelve null si no se encuentra la pollera (p. ej. fue desactivada).
async function topeDeposito(
  polleraId: string,
  modalidad: Modalidad,
): Promise<number | null> {
  const { polleras } = await obtenerPolleras();
  const pollera = polleras.find((item) => item.id === polleraId);
  if (!pollera) return null;
  return modalidad === "POLLERA_CON_PRENDAS" ? pollera.precioCombo : pollera.precioSola;
}

export async function confirmarDeposito(
  id: string,
  metodo: MetodoPago,
  monto: number,
): Promise<Resultado> {
  if (!Number.isFinite(monto) || monto <= 0) {
    return { ok: false, mensaje: "Revisa el monto del depósito." };
  }

  // Se revisa antes de abrir la transacción para no retener bloqueos de fila.
  const previa = await obtenerReserva(id);
  if (previa !== null) {
    const tope = await topeDeposito(previa.polleraId, previa.modalidad);
    if (tope !== null && monto > tope) {
      return {
        ok: false,
        mensaje: `El depósito no puede superar el precio de la pollera (${tope.toFixed(2)}).`,
      };
    }
  }

  if (!hayConexionConfigurada()) {
    const indice = reservasEnMemoria.findIndex((reserva) => reserva.id === id);
    if (indice === -1) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }

    const reserva = reservasEnMemoria[indice];
    // Una reserva confirmada por correo aún no tiene depósito: el equipo debe
    // poder registrar el cobro sin que el sistema la rechace como "ya revisada".
    const faltaDeposito = reserva.estado === "CONFIRMADA" && reserva.confirmadaEn === null;
    if (reserva.estado !== "PENDIENTE" && !faltaDeposito) {
      return { ok: false, mensaje: "Esa solicitud ya fue revisada." };
    }

    if (faltaDeposito) {
      reservasEnMemoria[indice] = {
        ...reserva,
        metodoPago: metodo,
        monto,
        confirmadaEn: new Date().toISOString(),
      };
      return { ok: true, mensaje: mensajeConfirmada };
    }

    const yaHayOtra = reservasEnMemoria.some(
      (item, posicion) =>
        posicion !== indice &&
        item.polleraId === reserva.polleraId &&
        item.fecha === reserva.fecha &&
        item.estado === "CONFIRMADA",
    );

    reservasEnMemoria[indice] = {
      ...reserva,
      estado: yaHayOtra ? "CANCELADA" : "CONFIRMADA",
      metodoPago: metodo,
      monto,
      confirmadaEn: yaHayOtra ? null : new Date().toISOString(),
    };

    return yaHayOtra
      ? {
          ok: false,
          mensaje: "Otra persona confirmó primero. Esta solicitud se cerró para avisar a la clienta.",
        }
      : { ok: true, mensaje: mensajeConfirmada };
  }

  try {
    return await db.transaction(async (tx) => {
      const reserva = await tx.orm.public.Reserva.where({ id }).forUpdate().first();
      if (!reserva) {
        return { ok: false, mensaje: "No encontramos esa solicitud." };
      }

      // Si la clienta ya confirmó por correo, la fecha está bloqueada pero el
      // depósito sigue pendiente. Solo se completa el cobro, sin duplicar bloqueo.
      const faltaDeposito =
        reserva.estado === "CONFIRMADA" && reserva.depositoConfirmado === null;
      if (reserva.estado !== "PENDIENTE" && !faltaDeposito) {
        return { ok: false, mensaje: "Esa solicitud ya fue revisada." };
      }
      if (faltaDeposito) {
        await tx.orm.public.Reserva.where({ id }).update({
          metodoPago: metodo,
          depositoMonto: monto.toFixed(2),
          depositoConfirmado: new Date(),
        });
        return { ok: true, mensaje: mensajeConfirmada };
      }

      const fecha = fechaIso(reserva.fechaReserva);
      const bloqueo = await tx.orm.public.BloqueoPollera.where({
        polleraId: reserva.polleraId,
        fecha,
      })
        .forUpdate()
        .first();

      if (bloqueo) {
        await tx.orm.public.Reserva.where({ id }).update({ estado: "CANCELADA" });
        return {
          ok: false,
          mensaje: "Otra persona confirmó primero. Esta solicitud se cerró para avisar a la clienta.",
        };
      }

      await tx.orm.public.Reserva.where({ id }).update({
        estado: "CONFIRMADA",
        metodoPago: metodo,
        depositoMonto: monto.toFixed(2),
        depositoConfirmado: new Date(),
      });
      await tx.orm.public.BloqueoPollera.create({
        id: randomUUID(),
        polleraId: reserva.polleraId,
        reservaId: reserva.id,
        fecha,
      });

      return { ok: true, mensaje: mensajeConfirmada };
    });
  } catch (error) {
    // Se registra el detalle técnico para diagnóstico; a la clienta se le da un mensaje claro.
    console.error("No se pudo confirmar el depósito.", error);
    return { ok: false, mensaje: "No se pudo confirmar. Revisa el depósito e intenta de nuevo." };
  }
}

export type ResultadoConfirmacionCorreo = Resultado & {
  reserva?: Reserva;
  yaConfirmada?: boolean;
};

// El botón del correo ya no se limita a avisar: confirma la reserva, aparta la
// fecha con un bloqueo y deja una notificación para que el equipo la vea.
export async function confirmarReservaPorCorreo(
  id: string,
): Promise<ResultadoConfirmacionCorreo> {
  const previa = await obtenerReserva(id);
  if (previa === null) {
    return { ok: false, mensaje: "No encontramos esa reserva." };
  }
  if (previa.estado === "CANCELADA" || previa.estado === "DEVUELTA") {
    return {
      ok: false,
      mensaje: "Esta reserva ya fue cerrada. Escríbenos para ayudarte con una nueva fecha.",
    };
  }
  if (previa.estado === "CONFIRMADA") {
    return {
      ok: true,
      mensaje: "Esta reserva ya estaba confirmada.",
      reserva: previa,
      yaConfirmada: true,
    };
  }

  if (!hayConexionConfigurada()) {
    const indice = reservasEnMemoria.findIndex((reserva) => reserva.id === id);
    if (indice === -1) {
      return { ok: false, mensaje: "No encontramos esa reserva." };
    }

    const reserva = reservasEnMemoria[indice];
    if (reserva.estado === "CONFIRMADA") {
      return {
        ok: true,
        mensaje: "Esta reserva ya estaba confirmada.",
        reserva,
        yaConfirmada: true,
      };
    }
    if (reserva.estado !== "PENDIENTE") {
      return {
        ok: false,
        mensaje: "Esta reserva ya fue cerrada. Escríbenos para ayudarte con una nueva fecha.",
      };
    }

    const ocupada = reservasEnMemoria.some(
      (item, posicion) =>
        posicion !== indice &&
        item.polleraId === reserva.polleraId &&
        item.fecha === reserva.fecha &&
        item.estado === "CONFIRMADA",
    );
    if (ocupada) {
      return {
        ok: false,
        mensaje: "Esa fecha ya no está disponible. El equipo se pondrá en contacto contigo.",
      };
    }

    const actualizada: Reserva = {
      ...reserva,
      estado: "CONFIRMADA",
      confirmacionCorreoEn: new Date().toISOString(),
    };
    reservasEnMemoria[indice] = actualizada;

    await crearNotificacionConfirmacion({
      reservaId: actualizada.id,
      clienteNombre: actualizada.clienteNombre,
      clienteCorreo: actualizada.clienteCorreo,
      polleraNombre: actualizada.polleraNombre,
      fechaReserva: actualizada.fecha,
    });

    return {
      ok: true,
      mensaje: "Reserva confirmada. El equipo ya recibió el aviso.",
      reserva: actualizada,
    };
  }

  try {
    const resultado = await db.transaction(async (tx) => {
      const reserva = await tx.orm.public.Reserva.where({ id }).forUpdate().first();
      if (!reserva) return "no-existe" as const;
      if (reserva.estado === "CONFIRMADA") return "ya-confirmada" as const;
      if (reserva.estado !== "PENDIENTE") return "cerrada" as const;

      const fecha = fechaIso(reserva.fechaReserva);
      const bloqueo = await tx.orm.public.BloqueoPollera.where({
        polleraId: reserva.polleraId,
        fecha,
      })
        .forUpdate()
        .first();
      if (bloqueo) return "fecha-ocupada" as const;

      await tx.orm.public.Reserva.where({ id }).update({
        estado: "CONFIRMADA",
        confirmacionCorreoEn: new Date(),
      });
      await tx.orm.public.BloqueoPollera.create({
        id: randomUUID(),
        polleraId: reserva.polleraId,
        reservaId: reserva.id,
        fecha,
      });
      return "confirmada" as const;
    });

    if (resultado === "no-existe") {
      return { ok: false, mensaje: "No encontramos esa reserva." };
    }
    if (resultado === "cerrada") {
      return {
        ok: false,
        mensaje: "Esta reserva ya fue cerrada. Escríbenos para ayudarte con una nueva fecha.",
      };
    }
    if (resultado === "fecha-ocupada") {
      return {
        ok: false,
        mensaje: "Esa fecha ya no está disponible. El equipo se pondrá en contacto contigo.",
      };
    }

    const actualizada = (await obtenerReserva(id)) ?? previa;
    if (resultado === "ya-confirmada") {
      return {
        ok: true,
        mensaje: "Esta reserva ya estaba confirmada.",
        reserva: actualizada,
        yaConfirmada: true,
      };
    }

    await crearNotificacionConfirmacion({
      reservaId: actualizada.id,
      clienteNombre: actualizada.clienteNombre,
      clienteCorreo: actualizada.clienteCorreo,
      polleraNombre: actualizada.polleraNombre,
      fechaReserva: actualizada.fecha,
    });

    return {
      ok: true,
      mensaje: "Reserva confirmada. El equipo ya recibió el aviso.",
      reserva: actualizada,
    };
  } catch (error) {
    console.error("No se pudo confirmar la reserva desde el correo.", error);
    return {
      ok: false,
      mensaje: "No se pudo confirmar la reserva. Intenta de nuevo en unos minutos.",
    };
  }
}

function textoAgenda(valor: string): string | null {
  return valor.trim() === "" ? null : valor.trim();
}

function registrarCorreccion(notas: string | null, resumen: string): string {
  const sello = new Date().toLocaleString("es-PA", {
    timeZone: "America/Panama",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const previas = notas === null || notas.trim() === "" ? "" : `${notas.trim()}\n`;
  return `${previas}Corrección ${sello}: ${resumen}`;
}

function resumenCorreccion(
  anterior: Reserva,
  datos: DatosEdicionReserva,
  polleraNombre: string,
): string {
  const partes: string[] = [];
  if (anterior.clienteNombre !== datos.clienteNombre) {
    partes.push(`nombre: "${anterior.clienteNombre}" → "${datos.clienteNombre}"`);
  }
  if (anterior.clienteTelefono !== datos.clienteTelefono) {
    partes.push(`teléfono: "${anterior.clienteTelefono}" → "${datos.clienteTelefono}"`);
  }
  if ((anterior.clienteCorreo ?? "") !== datos.clienteCorreo) {
    partes.push(`correo: "${anterior.clienteCorreo ?? ""}" → "${datos.clienteCorreo}"`);
  }
  if (anterior.estado === "PENDIENTE") {
    if (anterior.fecha !== datos.fecha) {
      partes.push(`fecha: ${anterior.fecha} → ${datos.fecha}`);
    }
    if (anterior.polleraId !== datos.polleraId) {
      partes.push(`pollera: ${anterior.polleraNombre} → ${polleraNombre}`);
    }
    if (anterior.modalidad !== datos.modalidad) {
      partes.push(`modalidad: ${anterior.modalidad} → ${datos.modalidad}`);
    }
  }
  return partes.join("; ");
}

export async function actualizarAgenda(datos: DatosAgenda): Promise<Resultado> {
  const cambios = {
    fechaPrueba: textoAgenda(datos.fechaPrueba),
    horaPrueba: textoAgenda(datos.horaPrueba),
    fechaEntrega: textoAgenda(datos.fechaEntrega),
    fechaDevolucion: textoAgenda(datos.fechaDevolucion),
    notas: textoAgenda(datos.notas),
  };

  const dias = [cambios.fechaPrueba, cambios.fechaEntrega, cambios.fechaDevolucion];
  if (dias.some((fecha) => fecha !== null && !/^\d{4}-\d{2}-\d{2}$/.test(fecha))) {
    return { ok: false, mensaje: "Revisa las fechas de la agenda." };
  }
  if (
    cambios.horaPrueba !== null &&
    !/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(cambios.horaPrueba)
  ) {
    return { ok: false, mensaje: "Revisa la hora de la prueba." };
  }

  if (!hayConexionConfigurada()) {
    const indice = reservasEnMemoria.findIndex((reserva) => reserva.id === datos.id);
    if (indice === -1) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }
    reservasEnMemoria[indice] = { ...reservasEnMemoria[indice], ...cambios };
    return { ok: true, mensaje: "Agenda guardada." };
  }

  try {
    await db.transaction(async (tx) => {
      await tx.orm.public.Reserva.where({ id: datos.id }).update(cambios);
    });
    return { ok: true, mensaje: "Agenda guardada." };
  } catch {
    return { ok: false, mensaje: "No se pudo guardar la agenda. Intenta de nuevo." };
  }
}

export async function actualizarSolicitud(datos: DatosEdicionReserva): Promise<Resultado> {
  const { polleras } = await obtenerPolleras();
  const pollera = polleras.find((item) => item.id === datos.polleraId);
  if (!pollera) {
    return { ok: false, mensaje: "No encontramos esa pollera." };
  }

  const anterior = await obtenerReserva(datos.id);
  if (!anterior) {
    return { ok: false, mensaje: "No encontramos esa solicitud." };
  }
  if (anterior.estado === "PENDIENTE" && datos.fecha < fechaMinimaReserva()) {
    return {
      ok: false,
      mensaje: "La fecha debe tener al menos 3 días de anticipación.",
    };
  }

  const resumen = resumenCorreccion(anterior, datos, pollera.nombre);
  const datosContacto = {
    clienteNombre: datos.clienteNombre,
    clienteTelefono: datos.clienteTelefono,
    clienteCorreo: textoAgenda(datos.clienteCorreo),
  };
  const datosLibres =
    anterior.estado === "PENDIENTE"
      ? {
          fecha: datos.fecha,
          polleraId: datos.polleraId,
          polleraNombre: pollera.nombre,
          modalidad: datos.modalidad,
        }
      : {};
  const nota = resumen === "" ? {} : { notas: registrarCorreccion(anterior.notas, resumen) };
  const mensaje =
    resumen === ""
      ? "No había cambios que guardar."
      : "Datos corregidos y anotados en el historial de la solicitud.";

  if (!hayConexionConfigurada()) {
    const indice = reservasEnMemoria.findIndex((item) => item.id === datos.id);
    if (indice === -1) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }
    reservasEnMemoria[indice] = {
      ...reservasEnMemoria[indice],
      ...datosContacto,
      ...datosLibres,
      ...nota,
    };
    return { ok: true, mensaje };
  }

  try {
    await db.transaction(async (tx) => {
      const fila = await tx.orm.public.Reserva.where({ id: datos.id }).forUpdate().first();
      if (!fila) {
        throw new Error("No encontramos esa solicitud.");
      }
      await tx.orm.public.Reserva.where({ id: datos.id }).update({
        ...datosContacto,
        ...(anterior.estado === "PENDIENTE"
          ? {
              fechaReserva: datos.fecha,
              polleraId: datos.polleraId,
              modalidad: datos.modalidad,
            }
          : {}),
        ...nota,
      });
    });
    return { ok: true, mensaje };
  } catch {
    return { ok: false, mensaje: "No se pudo guardar la corrección. Intenta de nuevo." };
  }
}

export async function marcarAvisoEnviado(id: string): Promise<Resultado> {
  if (!hayConexionConfigurada()) {
    const reserva = reservasEnMemoria.find((item) => item.id === id);
    if (!reserva) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }
    reserva.avisoEnviadoEn = new Date().toISOString();
    return { ok: true, mensaje: "Aviso registrado." };
  }

  try {
    await db.transaction(async (tx) => {
      await tx.orm.public.Reserva.where({ id }).update({ avisoEnviadoEn: new Date() });
    });
    return { ok: true, mensaje: "Aviso registrado." };
  } catch {
    return { ok: false, mensaje: "No se pudo registrar el aviso." };
  }
}

export async function marcarCorreoEnviado(id: string): Promise<Resultado> {
  if (!hayConexionConfigurada()) {
    const reserva = reservasEnMemoria.find((item) => item.id === id);
    if (!reserva) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }
    reserva.correoEnviadoEn = new Date().toISOString();
    return { ok: true, mensaje: "Correo registrado." };
  }

  try {
    await db.transaction(async (tx) => {
      await tx.orm.public.Reserva.where({ id }).update({ correoEnviadoEn: new Date() });
    });
    return { ok: true, mensaje: "Correo registrado." };
  } catch {
    return { ok: false, mensaje: "No se pudo registrar el correo." };
  }
}

export async function cancelarReserva(id: string): Promise<Resultado> {
  if (!hayConexionConfigurada()) {
    const reserva = reservasEnMemoria.find((item) => item.id === id);
    if (!reserva) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }
    if (reserva.estado === "CANCELADA") {
      return { ok: false, mensaje: "Esa solicitud ya estaba cerrada." };
    }
    reserva.estado = "CANCELADA";
    return { ok: true, mensaje: "Solicitud cerrada. La fecha volvió a quedar libre." };
  }

  try {
    return await db.transaction(async (tx) => {
      const reserva = await tx.orm.public.Reserva.where({ id }).forUpdate().first();
      if (!reserva) {
        return { ok: false, mensaje: "No encontramos esa solicitud." };
      }
      if (reserva.estado === "CANCELADA") {
        return { ok: false, mensaje: "Esa solicitud ya estaba cerrada." };
      }
      await tx.orm.public.BloqueoPollera.where({ reservaId: id }).delete();
      await tx.orm.public.Reserva.where({ id }).update({ estado: "CANCELADA" });
      return { ok: true, mensaje: "Solicitud cerrada. La fecha volvió a quedar libre." };
    });
  } catch {
    return { ok: false, mensaje: "No se pudo cerrar la solicitud. Intenta de nuevo." };
  }
}

export async function marcarDevuelta(id: string): Promise<Resultado> {
  const hoy = hoyPanama();

  if (!hayConexionConfigurada()) {
    const reserva = reservasEnMemoria.find((item) => item.id === id);
    if (!reserva) {
      return { ok: false, mensaje: "No encontramos esa solicitud." };
    }
    if (reserva.estado === "DEVUELTA") {
      return { ok: false, mensaje: "Esa pollera ya estaba marcada como devuelta." };
    }
    reserva.estado = "DEVUELTA";
    reserva.fechaDevolucion = reserva.fechaDevolucion ?? hoy;
    return { ok: true, mensaje: "Devolución registrada." };
  }

  try {
    return await db.transaction(async (tx) => {
      const reserva = await tx.orm.public.Reserva.where({ id }).forUpdate().first();
      if (!reserva) {
        return { ok: false, mensaje: "No encontramos esa solicitud." };
      }
      if (reserva.estado === "DEVUELTA") {
        return { ok: false, mensaje: "Esa pollera ya estaba marcada como devuelta." };
      }
      await tx.orm.public.Reserva.where({ id }).update({
        estado: "DEVUELTA",
        ...(reserva.fechaDevolucion === null ? { fechaDevolucion: hoy } : {}),
      });
      return { ok: true, mensaje: "Devolución registrada." };
    });
  } catch {
    return { ok: false, mensaje: "No se pudo registrar la devolución. Intenta de nuevo." };
  }
}

export async function crearReservaManual(datos: DatosReservaManual): Promise<ResultadoConReserva> {
  if (datos.confirmada && (!Number.isFinite(datos.monto) || datos.monto <= 0)) {
    return { ok: false, mensaje: "Revisa el monto del depósito." };
  }

  try {
    const reserva = await crearReserva(datos);
    if (!datos.confirmada) {
      return {
        ok: true,
        mensaje: "Reserva anotada. Queda pendiente hasta que confirmes el depósito.",
        reservaId: reserva.id,
      };
    }

    const confirmacion = await confirmarDeposito(reserva.id, datos.metodo, datos.monto);
    return confirmacion.ok
      ? {
          ok: true,
          mensaje: "Reserva anotada y confirmada. La fecha quedó apartada.",
          reservaId: reserva.id,
        }
      : { ...confirmacion, reservaId: reserva.id };
  } catch {
    return { ok: false, mensaje: "No se pudo anotar la reserva. Intenta de nuevo." };
  }
}
