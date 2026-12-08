import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("resend", () => ({ Resend: class Resend {} }));
vi.mock("@/src/prisma/db", () => ({ db: {} }));
vi.mock("@/lib/catalogo-db", () => ({ hayConexionConfigurada: () => false }));
vi.mock("@/lib/reservas", () => ({
  marcarCorreoEnviado: async () => ({ ok: true, mensaje: "" }),
  obtenerReserva: async () => null,
}));

import {
  tokenConfirmacionCorreo,
  tokenConfirmacionValido,
} from "@/lib/correos";

const original = process.env["SECRETO_CONFIRMACION"];

beforeEach(() => {
  process.env["SECRETO_CONFIRMACION"] = "secreto-de-prueba";
});

afterEach(() => {
  if (original === undefined) {
    delete process.env["SECRETO_CONFIRMACION"];
  } else {
    process.env["SECRETO_CONFIRMACION"] = original;
  }
});

describe("tokenConfirmacionCorreo", () => {
  it("genera un token hexadecimal de 32 caracteres", () => {
    const token = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    expect(token).toMatch(/^[0-9a-f]{32}$/);
  });

  it("es determinista para la misma reserva y tipo", () => {
    expect(tokenConfirmacionCorreo("reserva-1", "RESERVA")).toBe(
      tokenConfirmacionCorreo("reserva-1", "RESERVA"),
    );
  });

  it("cambia según la reserva y según el tipo", () => {
    const base = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    expect(tokenConfirmacionCorreo("reserva-2", "RESERVA")).not.toBe(base);
    expect(tokenConfirmacionCorreo("reserva-1", "CITA")).not.toBe(base);
    expect(tokenConfirmacionCorreo("reserva-1", "DEVOLUCION")).not.toBe(base);
  });

  it("cambia si cambia el secreto configurado", () => {
    const original = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    process.env["SECRETO_CONFIRMACION"] = "otro-secreto";
    expect(tokenConfirmacionCorreo("reserva-1", "RESERVA")).not.toBe(original);
  });

  it("no emite token si falta el secreto dedicado", () => {
    delete process.env["SECRETO_CONFIRMACION"];
    const token = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    expect(token).toBe("");
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", token)).toBe(false);
  });
});

describe("tokenConfirmacionValido", () => {
  it("acepta el token correcto", () => {
    const token = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", token)).toBe(true);
  });

  it("rechaza un token alterado", () => {
    const token = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    const alterado = (token[0] === "0" ? "1" : "0") + token.slice(1);
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", alterado)).toBe(false);
  });

  it("rechaza el token de otra reserva o de otro tipo", () => {
    const token = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    expect(tokenConfirmacionValido("reserva-2", "RESERVA", token)).toBe(false);
    expect(tokenConfirmacionValido("reserva-1", "CITA", token)).toBe(false);
  });

  it("rechaza tokens con formato inválido sin lanzar errores", () => {
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", "")).toBe(false);
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", "abc")).toBe(false);
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", "Z".repeat(32))).toBe(
      false,
    );
  });

  it("deja de aceptar el token si cambia el secreto", () => {
    const token = tokenConfirmacionCorreo("reserva-1", "RESERVA");
    process.env["SECRETO_CONFIRMACION"] = "otro-secreto";
    expect(tokenConfirmacionValido("reserva-1", "RESERVA", token)).toBe(false);
  });
});
