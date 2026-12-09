import { describe, expect, it } from "vitest";
import {
  estadoReserva,
  estaEnUso,
  estaOcupadaEnFecha,
  puedeReservar,
} from "@/lib/disponibilidad";

const pollera = { fechasOcupadas: ["2026-12-10"] };
const fechaMinima = "2026-12-01";

describe("disponibilidad", () => {
  it("detecta si la pollera se está usando hoy", () => {
    expect(estaEnUso(pollera, "2026-12-10")).toBe(true);
    expect(estaEnUso(pollera, "2026-12-11")).toBe(false);
  });

  it("detecta una fecha ocupada sin confundirla con una fecha vacía", () => {
    expect(estaOcupadaEnFecha(pollera, "2026-12-10")).toBe(true);
    expect(estaOcupadaEnFecha(pollera, "2026-12-11")).toBe(false);
    expect(estaOcupadaEnFecha(pollera, "")).toBe(false);
  });

  it("resume el estado de la reserva para la fecha elegida", () => {
    expect(estadoReserva(pollera, "", fechaMinima)).toBe("sin-fecha");
    expect(estadoReserva(pollera, "2026-11-30", fechaMinima)).toBe("muy-pronto");
    expect(estadoReserva(pollera, "2026-12-10", fechaMinima)).toBe("ocupada");
    expect(estadoReserva(pollera, "2026-12-11", fechaMinima)).toBe("libre");
  });

  it("solo permite reservar cuando el estado es libre", () => {
    expect(puedeReservar(pollera, "2026-12-11", fechaMinima)).toBe(true);
    expect(puedeReservar(pollera, "2026-12-10", fechaMinima)).toBe(false);
    expect(puedeReservar(pollera, "", fechaMinima)).toBe(false);
  });
});
