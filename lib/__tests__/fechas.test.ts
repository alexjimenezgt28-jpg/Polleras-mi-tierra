import { describe, expect, it } from "vitest";
import {
  fechaEnPasado,
  fechaMinimaReserva,
  hoyPanama,
  sumarDias,
} from "@/lib/fechas";

describe("hoyPanama", () => {
  it("devuelve una fecha en formato ISO YYYY-MM-DD", () => {
    expect(hoyPanama()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("sumarDias", () => {
  it("suma días dentro del mismo mes", () => {
    expect(sumarDias("2026-12-10", 5)).toBe("2026-12-15");
  });

  it("cruza el cambio de mes", () => {
    expect(sumarDias("2026-01-30", 3)).toBe("2026-02-02");
  });

  it("cruza el cambio de año", () => {
    expect(sumarDias("2026-12-30", 2)).toBe("2027-01-01");
  });

  it("resta días con valores negativos", () => {
    expect(sumarDias("2026-03-01", -1)).toBe("2026-02-28");
  });
});

describe("fechaMinimaReserva", () => {
  it("es tres días después de hoy en Panamá", () => {
    expect(fechaMinimaReserva()).toBe(sumarDias(hoyPanama(), 3));
  });
});

describe("fechaEnPasado", () => {
  it("marca ayer como pasado", () => {
    expect(fechaEnPasado(sumarDias(hoyPanama(), -1))).toBe(true);
  });

  it("no marca hoy como pasado", () => {
    expect(fechaEnPasado(hoyPanama())).toBe(false);
  });

  it("no marca mañana como pasado", () => {
    expect(fechaEnPasado(sumarDias(hoyPanama(), 1))).toBe(false);
  });
});
