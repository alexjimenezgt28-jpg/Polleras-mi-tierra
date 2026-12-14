import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ io: async () => {} }));
vi.mock("@/src/prisma/db", () => ({ db: {} }));
vi.mock("@/lib/catalogo-db", async () => {
  const { polleras } = await import("@/lib/catalogo");
  return {
    hayConexionConfigurada: () => false,
    obtenerPolleras: async () => ({ polleras, origen: "ejemplo" }),
    fechaIso: (valor: unknown) =>
      valor instanceof Date
        ? valor.toISOString().slice(0, 10)
        : String(valor).slice(0, 10),
    horaIso: (valor: unknown) =>
      valor === null || valor === undefined || valor === ""
        ? null
        : String(valor).slice(0, 5),
    fechaHoraIso: (valor: unknown) => {
      if (valor === null || valor === undefined || valor === "") return null;
      const fecha = valor instanceof Date ? valor : new Date(String(valor));
      return Number.isNaN(fecha.getTime()) ? null : fecha.toISOString();
    },
  };
});

import {
  actualizarAgenda,
  actualizarSolicitud,
  cancelarReserva,
  confirmarDeposito,
  confirmarReservaPorCorreo,
  crearReserva,
  crearReservaManual,
  listarReservas,
  marcarAvisoEnviado,
  marcarCorreoEnviado,
  marcarDevuelta,
  obtenerReserva,
  type DatosReserva,
} from "@/lib/reservas";
import { polleras } from "@/lib/catalogo";
import { hoyPanama, sumarDias } from "@/lib/fechas";
import { notificacionesEnMemoria, reservasEnMemoria } from "@/lib/memoria";

const pollera = polleras[0];
const fechaValida = () => sumarDias(hoyPanama(), 5);

function datos(overrides: Partial<DatosReserva> = {}): DatosReserva {
  return {
    polleraId: pollera.id,
    clienteNombre: "Ana Pérez",
    clienteTelefono: "6000-1111",
    fecha: fechaValida(),
    modalidad: "POLLERA_SOLA",
    ...overrides,
  };
}

beforeEach(() => {
  reservasEnMemoria.length = 0;
  notificacionesEnMemoria.length = 0;
});

describe("crearReserva", () => {
  it("crea una solicitud pendiente en memoria", async () => {
    const reserva = await crearReserva(datos());

    expect(reserva.estado).toBe("PENDIENTE");
    expect(reserva.polleraId).toBe(pollera.id);
    expect(reserva.polleraNombre).toBe(pollera.nombre);
    expect(reserva.clienteCorreo).toBeNull();
    expect(reservasEnMemoria).toHaveLength(1);
    expect(reservasEnMemoria[0].id).toBe(reserva.id);
  });

  it("guarda el correo cuando se envía", async () => {
    const reserva = await crearReserva(datos({ clienteCorreo: "ana@correo.com" }));
    expect(reserva.clienteCorreo).toBe("ana@correo.com");
  });

  it("guarda el resumen del look en las notas", async () => {
    const reserva = await crearReserva(
      datos({ notas: "Look: Pollera de gala roja (sola) · Joyero completo (+30.00)" }),
    );

    expect((await obtenerReserva(reserva.id))?.notas).toContain("Look:");
  });

  it("rechaza una pollera inexistente", async () => {
    await expect(
      crearReserva(datos({ polleraId: "no-existe" })),
    ).rejects.toThrow();
  });

  it("rechaza una fecha con menos de tres días de anticipación", async () => {
    await expect(
      crearReserva(datos({ fecha: sumarDias(hoyPanama(), 1) })),
    ).rejects.toThrow();
  });
});

describe("listarReservas y obtenerReserva", () => {
  it("lista las reservas en memoria", async () => {
    await crearReserva(datos());
    const resultado = await listarReservas();

    expect(resultado.origen).toBe("ejemplo");
    expect(resultado.reservas).toHaveLength(1);
  });

  it("encuentra una reserva por id y devuelve null si no existe", async () => {
    const reserva = await crearReserva(datos());

    expect((await obtenerReserva(reserva.id))?.id).toBe(reserva.id);
    expect(await obtenerReserva("no-existe")).toBeNull();
  });
});

describe("confirmarDeposito", () => {
  it("rechaza montos inválidos", async () => {
    const reserva = await crearReserva(datos());

    expect((await confirmarDeposito(reserva.id, "YAPPY", 0)).ok).toBe(false);
    expect((await confirmarDeposito(reserva.id, "YAPPY", -5)).ok).toBe(false);
    expect((await obtenerReserva(reserva.id))?.estado).toBe("PENDIENTE");
  });

  it("rechaza un depósito mayor que el precio del catálogo", async () => {
    const reserva = await crearReserva(datos());

    const resultado = await confirmarDeposito(reserva.id, "YAPPY", pollera.precioSola + 1);

    expect(resultado.ok).toBe(false);
    expect((await obtenerReserva(reserva.id))?.estado).toBe("PENDIENTE");
  });

  it("confirma la reserva y aparta la fecha", async () => {
    const reserva = await crearReserva(datos());
    const resultado = await confirmarDeposito(reserva.id, "TRANSFERENCIA", 40);

    const guardada = await obtenerReserva(reserva.id);
    expect(resultado.ok).toBe(true);
    expect(guardada?.estado).toBe("CONFIRMADA");
    expect(guardada?.metodoPago).toBe("TRANSFERENCIA");
    expect(guardada?.monto).toBe(40);
    expect(guardada?.confirmadaEn).not.toBeNull();
  });

  it("no permite confirmar dos veces la misma solicitud", async () => {
    const reserva = await crearReserva(datos());
    await confirmarDeposito(reserva.id, "YAPPY", 40);

    expect((await confirmarDeposito(reserva.id, "YAPPY", 40)).ok).toBe(false);
  });

  it("cierra la segunda solicitud cuando otra persona confirma primero", async () => {
    const fecha = fechaValida();
    const primera = await crearReserva(datos({ fecha }));
    const segunda = await crearReserva(datos({ fecha, clienteNombre: "Bea" }));

    await confirmarDeposito(primera.id, "YAPPY", 40);
    const resultado = await confirmarDeposito(segunda.id, "YAPPY", 40);

    expect(resultado.ok).toBe(false);
    expect((await obtenerReserva(segunda.id))?.estado).toBe("CANCELADA");
  });

  it("rechaza una solicitud inexistente", async () => {
    expect((await confirmarDeposito("no-existe", "YAPPY", 40)).ok).toBe(false);
  });
});

describe("confirmarReservaPorCorreo", () => {
  it("confirma la reserva, aparta la fecha y crea la notificación", async () => {
    const reserva = await crearReserva(datos({ clienteCorreo: "ana@correo.com" }));

    const resultado = await confirmarReservaPorCorreo(reserva.id);
    const guardada = await obtenerReserva(reserva.id);

    expect(resultado.ok).toBe(true);
    expect(guardada?.estado).toBe("CONFIRMADA");
    expect(guardada?.confirmacionCorreoEn).not.toBeNull();
    expect(guardada?.confirmadaEn).toBeNull();
    expect(notificacionesEnMemoria).toHaveLength(1);
    expect(notificacionesEnMemoria[0].correo).toBe("ana@correo.com");
    expect(notificacionesEnMemoria[0].polleraNombre).toBe(pollera.nombre);
  });

  it("no duplica la notificación si se toca dos veces el enlace", async () => {
    const reserva = await crearReserva(datos());

    await confirmarReservaPorCorreo(reserva.id);
    const segundo = await confirmarReservaPorCorreo(reserva.id);

    expect(segundo.ok).toBe(true);
    expect(segundo.yaConfirmada).toBe(true);
    expect(notificacionesEnMemoria).toHaveLength(1);
  });

  it("permite registrar el depósito después de confirmar por correo", async () => {
    const reserva = await crearReserva(datos());
    await confirmarReservaPorCorreo(reserva.id);

    const deposito = await confirmarDeposito(reserva.id, "YAPPY", 40);
    const guardada = await obtenerReserva(reserva.id);

    expect(deposito.ok).toBe(true);
    expect(guardada?.estado).toBe("CONFIRMADA");
    expect(guardada?.monto).toBe(40);
    expect(guardada?.confirmadaEn).not.toBeNull();
  });

  it("rechaza la confirmación si otra reserva ya ocupa la fecha", async () => {
    const fecha = fechaValida();
    const primera = await crearReserva(datos({ fecha }));
    const segunda = await crearReserva(datos({ fecha, clienteNombre: "Bea" }));

    await confirmarReservaPorCorreo(primera.id);
    const resultado = await confirmarReservaPorCorreo(segunda.id);

    expect(resultado.ok).toBe(false);
    expect((await obtenerReserva(segunda.id))?.estado).toBe("PENDIENTE");
  });

  it("rechaza una reserva cerrada", async () => {
    const reserva = await crearReserva(datos());
    await cancelarReserva(reserva.id);

    expect((await confirmarReservaPorCorreo(reserva.id)).ok).toBe(false);
  });
});

describe("marcas de aviso y correo", () => {
  it("registra el aviso enviado", async () => {
    const reserva = await crearReserva(datos());
    expect((await marcarAvisoEnviado(reserva.id)).ok).toBe(true);
    expect((await obtenerReserva(reserva.id))?.avisoEnviadoEn).not.toBeNull();
  });

  it("registra el correo enviado", async () => {
    const reserva = await crearReserva(datos());
    expect((await marcarCorreoEnviado(reserva.id)).ok).toBe(true);
    expect((await obtenerReserva(reserva.id))?.correoEnviadoEn).not.toBeNull();
  });

  it("falla con una reserva inexistente", async () => {
    expect((await marcarAvisoEnviado("no-existe")).ok).toBe(false);
    expect((await marcarCorreoEnviado("no-existe")).ok).toBe(false);
  });
});

describe("cancelarReserva", () => {
  it("cierra la solicitud y no permite cerrarla dos veces", async () => {
    const reserva = await crearReserva(datos());

    expect((await cancelarReserva(reserva.id)).ok).toBe(true);
    expect((await obtenerReserva(reserva.id))?.estado).toBe("CANCELADA");
    expect((await cancelarReserva(reserva.id)).ok).toBe(false);
  });

  it("rechaza una solicitud inexistente", async () => {
    expect((await cancelarReserva("no-existe")).ok).toBe(false);
  });
});

describe("marcarDevuelta", () => {
  it("registra la devolución con la fecha de hoy", async () => {
    const reserva = await crearReserva(datos());

    expect((await marcarDevuelta(reserva.id)).ok).toBe(true);
    const guardada = await obtenerReserva(reserva.id);
    expect(guardada?.estado).toBe("DEVUELTA");
    expect(guardada?.fechaDevolucion).toBe(hoyPanama());
  });

  it("no permite marcar dos veces la devolución", async () => {
    const reserva = await crearReserva(datos());
    await marcarDevuelta(reserva.id);

    expect((await marcarDevuelta(reserva.id)).ok).toBe(false);
  });
});

describe("actualizarAgenda", () => {
  it("guarda fechas, hora y notas de la agenda", async () => {
    const reserva = await crearReserva(datos());
    const resultado = await actualizarAgenda({
      id: reserva.id,
      fechaPrueba: "2026-12-10",
      horaPrueba: "10:30",
      fechaEntrega: "2026-12-15",
      fechaDevolucion: "2026-12-20",
      notas: "  Llamar antes  ",
    });

    const guardada = await obtenerReserva(reserva.id);
    expect(resultado.ok).toBe(true);
    expect(guardada?.fechaPrueba).toBe("2026-12-10");
    expect(guardada?.horaPrueba).toBe("10:30");
    expect(guardada?.notas).toBe("Llamar antes");
  });

  it("rechaza fechas con formato inválido", async () => {
    const reserva = await crearReserva(datos());

    const resultado = await actualizarAgenda({
      id: reserva.id,
      fechaPrueba: "10/12/2026",
      horaPrueba: "",
      fechaEntrega: "",
      fechaDevolucion: "",
      notas: "",
    });

    expect(resultado.ok).toBe(false);
  });

  it("rechaza una solicitud inexistente", async () => {
    const resultado = await actualizarAgenda({
      id: "no-existe",
      fechaPrueba: "2026-12-10",
      horaPrueba: "",
      fechaEntrega: "",
      fechaDevolucion: "",
      notas: "",
    });

    expect(resultado.ok).toBe(false);
  });
});

describe("actualizarSolicitud", () => {
  it("corrige los datos y anota el cambio en las notas", async () => {
    const reserva = await crearReserva(datos());
    const resultado = await actualizarSolicitud({
      id: reserva.id,
      polleraId: pollera.id,
      clienteNombre: "Ana Corregida",
      clienteTelefono: "6000-2222",
      clienteCorreo: "ana@correo.com",
      fecha: fechaValida(),
      modalidad: "POLLERA_SOLA",
    });

    const guardada = await obtenerReserva(reserva.id);
    expect(resultado.ok).toBe(true);
    expect(guardada?.clienteNombre).toBe("Ana Corregida");
    expect(guardada?.clienteCorreo).toBe("ana@correo.com");
    expect(guardada?.notas).toContain("Correcci");
  });

  it("no anota nada cuando no hay cambios", async () => {
    const reserva = await crearReserva(datos());
    const resultado = await actualizarSolicitud({
      id: reserva.id,
      polleraId: reserva.polleraId,
      clienteNombre: reserva.clienteNombre,
      clienteTelefono: reserva.clienteTelefono,
      clienteCorreo: "",
      fecha: reserva.fecha,
      modalidad: reserva.modalidad,
    });

    expect(resultado.ok).toBe(true);
    expect((await obtenerReserva(reserva.id))?.notas).toBeNull();
  });

  it("rechaza una pollera inexistente", async () => {
    const reserva = await crearReserva(datos());
    const resultado = await actualizarSolicitud({
      id: reserva.id,
      polleraId: "no-existe",
      clienteNombre: "Ana",
      clienteTelefono: "6000-1111",
      clienteCorreo: "",
      fecha: fechaValida(),
      modalidad: "POLLERA_SOLA",
    });

    expect(resultado.ok).toBe(false);
  });

  it("rechaza una fecha muy próxima si sigue pendiente", async () => {
    const reserva = await crearReserva(datos());
    const resultado = await actualizarSolicitud({
      id: reserva.id,
      polleraId: reserva.polleraId,
      clienteNombre: reserva.clienteNombre,
      clienteTelefono: reserva.clienteTelefono,
      clienteCorreo: "",
      fecha: sumarDias(hoyPanama(), 1),
      modalidad: reserva.modalidad,
    });

    expect(resultado.ok).toBe(false);
  });
});

describe("crearReservaManual", () => {
  it("rechaza confirmar con monto inválido", async () => {
    const resultado = await crearReservaManual({
      ...datos(),
      confirmada: true,
      metodo: "YAPPY",
      monto: 0,
    });

    expect(resultado.ok).toBe(false);
  });

  it("crea una reserva pendiente si no se confirma", async () => {
    const resultado = await crearReservaManual({
      ...datos(),
      confirmada: false,
      metodo: "YAPPY",
      monto: 0,
    });

    expect(resultado.ok).toBe(true);
    expect(resultado.reservaId).toBeDefined();
    expect((await obtenerReserva(resultado.reservaId!))?.estado).toBe("PENDIENTE");
  });

  it("crea y confirma la reserva cuando se pide", async () => {
    const resultado = await crearReservaManual({
      ...datos(),
      confirmada: true,
      metodo: "TRANSFERENCIA",
      monto: 40,
    });

    expect(resultado.ok).toBe(true);
    expect((await obtenerReserva(resultado.reservaId!))?.estado).toBe("CONFIRMADA");
  });
});
