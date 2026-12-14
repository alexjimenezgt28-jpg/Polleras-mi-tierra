import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ io: async () => {} }));
vi.mock("@/src/prisma/db", () => ({ db: {} }));

import {
  fechaHoraIso,
  fechaIso,
  hayConexionConfigurada,
  horaIso,
  obtenerPolleras,
} from "@/lib/catalogo-db";
import { polleras } from "@/lib/catalogo";
import { reservasEnMemoria, type Reserva } from "@/lib/memoria";

const originalUrl = process.env["DATABASE_URL"];

afterEach(() => {
  if (originalUrl === undefined) {
    delete process.env["DATABASE_URL"];
  } else {
    process.env["DATABASE_URL"] = originalUrl;
  }
});

describe("hayConexionConfigurada", () => {
  it("es falsa sin cadena de conexión", () => {
    delete process.env["DATABASE_URL"];
    expect(hayConexionConfigurada()).toBe(false);
  });

  it("es falsa con los valores de ejemplo", () => {
    process.env["DATABASE_URL"] = "postgresql://user:password@localhost:5432/mydb";
    expect(hayConexionConfigurada()).toBe(false);

    process.env["DATABASE_URL"] = "postgres://algo@host:5432/mydb";
    expect(hayConexionConfigurada()).toBe(false);
  });

  it("es verdadera con una conexión real", () => {
    process.env["DATABASE_URL"] = "postgresql://polleras:clave@db.host:5432/polleras";
    expect(hayConexionConfigurada()).toBe(true);
  });
});

describe("fechaIso", () => {
  it("convierte una fecha a formato YYYY-MM-DD", () => {
    expect(fechaIso(new Date("2026-12-05T15:30:00.000Z"))).toBe("2026-12-05");
    expect(fechaIso("2026-12-05T15:30:00.000Z")).toBe("2026-12-05");
  });
});

describe("horaIso", () => {
  it("devuelve la hora en formato HH:MM", () => {
    expect(horaIso("15:30:00")).toBe("15:30");
    expect(horaIso("09:05")).toBe("09:05");
  });

  it("devuelve null para valores vacíos", () => {
    expect(horaIso(null)).toBeNull();
    expect(horaIso(undefined)).toBeNull();
    expect(horaIso("")).toBeNull();
  });
});

describe("fechaHoraIso", () => {
  it("devuelve un ISO completo para fechas válidas", () => {
    expect(fechaHoraIso("2026-12-05T15:30:00.000Z")).toBe(
      "2026-12-05T15:30:00.000Z",
    );
    expect(fechaHoraIso(new Date("2026-12-05T15:30:00.000Z"))).toBe(
      "2026-12-05T15:30:00.000Z",
    );
  });

  it("devuelve null para valores vacíos o inválidos", () => {
    expect(fechaHoraIso(null)).toBeNull();
    expect(fechaHoraIso(undefined)).toBeNull();
    expect(fechaHoraIso("")).toBeNull();
    expect(fechaHoraIso("no-es-fecha")).toBeNull();
  });
});

describe("obtenerPolleras en modo ejemplo", () => {
  const base: Reserva = {
    id: "reserva-test",
    polleraId: polleras[0].id,
    polleraNombre: polleras[0].nombre,
    clienteNombre: "Ana",
    clienteTelefono: "6000-1111",
    clienteCorreo: null,
    fecha: "2026-12-15",
    modalidad: "POLLERA_SOLA",
    estado: "CONFIRMADA",
    metodoPago: "YAPPY",
    monto: 50,
    confirmadaEn: null,
    confirmacionCorreoEn: null,
    fechaPrueba: null,
    horaPrueba: null,
    fechaEntrega: null,
    fechaDevolucion: null,
    notas: null,
    avisoEnviadoEn: null,
    correoEnviadoEn: null,
  };

  beforeEach(() => {
    process.env["DATABASE_URL"] = "";
    reservasEnMemoria.length = 0;
  });

  it("devuelve el catálogo de ejemplo", async () => {
    const resultado = await obtenerPolleras();
    expect(resultado.origen).toBe("ejemplo");
    expect(resultado.polleras.length).toBe(polleras.length);
  });

  it("agrega a las fechas ocupadas las reservas confirmadas", async () => {
    reservasEnMemoria.push(base);

    const resultado = await obtenerPolleras();
    const encontrada = resultado.polleras.find(
      (pollera) => pollera.id === polleras[0].id,
    );

    expect(encontrada?.fechasOcupadas).toContain("2026-12-15");
  });

  it("no agrega fechas de reservas pendientes", async () => {
    reservasEnMemoria.push({ ...base, estado: "PENDIENTE" });

    const resultado = await obtenerPolleras();
    const encontrada = resultado.polleras.find(
      (pollera) => pollera.id === polleras[0].id,
    );

    expect(encontrada?.fechasOcupadas).not.toContain("2026-12-15");
  });
});
